// Bulk upload script for inventory items and images
// This script reads the inventory-data-template.txt file and uploads everything to Supabase

import { createClient } from '@supabase/supabase-js'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join, resolve } from 'path'
import { config } from 'dotenv'

// Load environment variables from .env file
config()

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
  console.error('Make sure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

interface ItemData {
  name: string
  category: string
  manufacturer: string
  model: string
  caliber: string
  condition: string
  sku: string
  upc: string
  price: number
  msrp: number
  action: string
  capacity: string
  description: string
  tags: string[]
  imageFolder: string
  primaryImage: number
}

function parseInventoryData(filePath: string): ItemData[] {
  console.log('Reading inventory data from:', filePath)
  
  const content = readFileSync(filePath, 'utf-8')
  const items: ItemData[] = []
  
  // Find all ITEM sections by looking for "ITEM X" followed by content until the next "ITEM X" or end
  const itemMatches = content.match(/ITEM\s+\d+[\s\S]*?(?=ITEM\s+\d+|$)/g)
  
  console.log(`Found ${itemMatches ? itemMatches.length : 0} item sections`)
  
  if (!itemMatches) {
    console.log('No item sections found')
    return items
  }
  
  for (let i = 0; i < itemMatches.length; i++) {
    const section = itemMatches[i]
    console.log(`Processing item section ${i + 1}: ${section.substring(0, 100)}...`)
    
    const lines = section.split('\n').map(line => line.trim()).filter(line => line && !line.startsWith('#'))
    
    const item: Partial<ItemData> = {}
    
    for (const line of lines) {
      if (line.includes(':')) {
        const [key, ...valueParts] = line.split(':')
        const value = valueParts.join(':').trim()
        
        switch (key.trim()) {
          case 'NAME':
            item.name = value
            break
          case 'CATEGORY':
            item.category = value
            break
          case 'MANUFACTURER':
            item.manufacturer = value
            break
          case 'MODEL':
            item.model = value
            break
          case 'CALIBER':
            item.caliber = value
            break
          case 'CONDITION':
            item.condition = value
            break
          case 'SKU':
            item.sku = value
            break
          case 'UPC':
            item.upc = value || ''
            break
          case 'PRICE':
            item.price = parseFloat(value)
            break
          case 'MSRP':
            item.msrp = value ? parseFloat(value) : undefined
            break
          case 'ACTION':
            item.action = value
            break
          case 'CAPACITY':
            item.capacity = value
            break
          case 'DESCRIPTION':
            item.description = value
            break
          case 'TAGS':
            item.tags = value ? value.split(',').map(tag => tag.trim()) : []
            break
          case 'IMAGE_FOLDER':
            item.imageFolder = value
            break
          case 'PRIMARY_IMAGE':
            item.primaryImage = parseInt(value)
            break
        }
      }
    }
    
    // Only add if we have a name (valid item)
    if (item.name) {
      console.log(`✓ Parsed item: ${item.name}`)
      items.push(item as ItemData)
    } else {
      console.log(`⚠ Skipped section - no name found`)
    }
  }
  
  console.log(`Parsed ${items.length} items from template`)
  return items
}

async function uploadImageToStorage(filePath: string, bucketPath: string): Promise<string> {
  console.log(`Uploading image: ${filePath} -> ${bucketPath}`)
  
  try {
    const fileBuffer = readFileSync(filePath)
    const fileExtension = filePath.split('.').pop() || 'png'
    const fileName = `${bucketPath}/${Date.now()}.${fileExtension}`
    
    const { data, error } = await supabase.storage
      .from('items')
      .upload(fileName, fileBuffer, {
        contentType: `image/${fileExtension}`,
        upsert: false
      })
    
    if (error) {
      console.error(`Error uploading ${filePath}:`, error)
      throw error
    }
    
    // Return the public URL
    const { data: { publicUrl } } = supabase.storage
      .from('items')
      .getPublicUrl(fileName)
    
    console.log(`✓ Uploaded: ${fileName}`)
    return publicUrl
  } catch (error) {
    console.error(`Failed to upload ${filePath}:`, error)
    throw error
  }
}

async function uploadItemImages(itemData: ItemData): Promise<string[]> {
  const imagesPath = resolve(process.cwd(), 'images', 'guns', itemData.imageFolder)
  const imageUrls: string[] = []
  
  console.log(`\nProcessing images for ${itemData.name} from folder: ${imagesPath}`)
  
  try {
    // Check if folder exists
    if (!statSync(imagesPath).isDirectory()) {
      console.warn(`⚠ Image folder not found: ${imagesPath}`)
      return []
    }
    
    // Upload images 1-4
    for (let i = 1; i <= 4; i++) {
      const imagePath = join(imagesPath, `${i}.png`)
      
      try {
        if (statSync(imagePath).isFile()) {
          const imageUrl = await uploadImageToStorage(imagePath, itemData.imageFolder.toLowerCase())
          imageUrls.push(imageUrl)
          
          // Add small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100))
        } else {
          console.warn(`⚠ Image ${i}.png not found in ${itemData.imageFolder}`)
        }
      } catch (error) {
        console.error(`Failed to process image ${i}.png:`, error)
      }
    }
    
    console.log(`✓ Uploaded ${imageUrls.length} images for ${itemData.name}`)
    return imageUrls
    
  } catch (error) {
    console.error(`Error processing images for ${itemData.name}:`, error)
    return []
  }
}

async function createItemInDatabase(itemData: ItemData, imageUrls: string[]): Promise<void> {
  console.log(`\nCreating item in database: ${itemData.name}`)
  
  try {
    // Prepare item data for database
    const itemRecord = {
      name: itemData.name,
      price: itemData.price,
      description: itemData.description,
      category: itemData.category,
      manufacturer: itemData.manufacturer,
      model: itemData.model,
      caliber: itemData.caliber,
      condition: itemData.condition,
      sku: itemData.sku,
      upc: itemData.upc || null,
      action: itemData.action,
      capacity: itemData.capacity,
      msrp: itemData.msrp,
      tags: itemData.tags,
      primary_image_url: imageUrls[itemData.primaryImage - 1] || null
    }
    
    // Insert item
    const { data: item, error: itemError } = await supabase
      .from('items')
      .insert(itemRecord)
      .select()
      .single()
    
    if (itemError) {
      console.error(`Error creating item ${itemData.name}:`, itemError)
      throw itemError
    }
    
    console.log(`✓ Created item: ${item.name} (ID: ${item.id})`)
    
    // Insert images
    if (imageUrls.length > 0) {
      const imageRecords = imageUrls.map((url, index) => ({
        item_id: item.id,
        image_url: url,
        alt_text: `${itemData.name} - Image ${index + 1}`,
        sort_order: index,
        is_primary: index === (itemData.primaryImage - 1)
      }))
      
      const { error: imagesError } = await supabase
        .from('item_images')
        .insert(imageRecords)
      
      if (imagesError) {
        console.error(`Error inserting images for ${itemData.name}:`, imagesError)
        throw imagesError
      }
      
      console.log(`✓ Added ${imageRecords.length} images for ${itemData.name}`)
    }
    
  } catch (error) {
    console.error(`Failed to create item ${itemData.name}:`, error)
    throw error
  }
}

async function bulkUpload(): Promise<void> {
  console.log('🚀 Starting bulk upload process...\n')
  
  try {
    // Parse inventory data
    const templatePath = resolve(process.cwd(), 'inventory-data-template.txt')
    const items = parseInventoryData(templatePath)
    
    if (items.length === 0) {
      console.error('No items found in template file!')
      return
    }
    
    console.log(`\nFound ${items.length} items to upload:\n`)
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (${item.imageFolder})`)
    })
    
    console.log('\n' + '='.repeat(50))
    
    // Process each item
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      console.log(`\n📦 Processing item ${i + 1}/${items.length}: ${item.name}`)
      
      try {
        // Upload images
        const imageUrls = await uploadItemImages(item)
        
        // Create item in database
        await createItemInDatabase(item, imageUrls)
        
        console.log(`✅ Successfully processed: ${item.name}`)
        
        // Add delay between items to avoid rate limiting
        if (i < items.length - 1) {
          console.log('⏳ Waiting 2 seconds before next item...')
          await new Promise(resolve => setTimeout(resolve, 2000))
        }
        
      } catch (error) {
        console.error(`❌ Failed to process ${item.name}:`, error)
        console.log('Continuing with next item...')
      }
    }
    
    console.log('\n🎉 Bulk upload completed!')
    console.log(`\nProcessed ${items.length} items`)
    
  } catch (error) {
    console.error('❌ Bulk upload failed:', error)
    process.exit(1)
  }
}

// Only run in development
if (process.env.NODE_ENV !== 'production') {
  bulkUpload()
} else {
  console.log('Bulk upload script only runs in development mode')
}
