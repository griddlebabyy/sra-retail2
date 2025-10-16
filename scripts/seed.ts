// Sample seed data for development
// Run this script to populate your Supabase database with sample items

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const sampleItems = [
  {
    name: 'Glock 19 Gen 5',
    price: 599.99,
    category: 'Pistol',
    manufacturer: 'Glock',
    model: 'G19 Gen 5',
    caliber: '9mm',
    condition: 'New',
    action: 'Striker',
    capacity: '15+1',
    sku: 'GLK-G19-G5',
    description: 'Compact 9mm striker-fired pistol with improved ergonomics and enhanced accuracy.',
    tags: ['LE', 'MIL'],
    msrp: 649.99,
    primary_image_url: 'guns/g17l.png',
    images: [
      {
        image_url: 'guns/g17l.png',
        alt_text: 'Glock 19 Gen 5 - Front View',
        sort_order: 0,
        is_primary: true
      },
      {
        image_url: 'guns/g43x.png',
        alt_text: 'Glock 19 Gen 5 - Side View',
        sort_order: 1,
        is_primary: false
      }
    ]
  },
  {
    name: 'AR-15 A4 Rifle',
    price: 1299.99,
    category: 'Rifle',
    manufacturer: 'Colt',
    model: 'M4A1',
    caliber: '5.56 NATO',
    condition: 'Like New',
    action: 'Semi-Auto',
    capacity: '30+1',
    sku: 'CLT-M4A1',
    description: 'Military-grade AR-15 platform rifle with A4 configuration and mil-spec components.',
    tags: ['LE', 'MIL', 'GOV'],
    msrp: 1499.99,
    primary_image_url: 'guns/g17l.png',
    images: [
      {
        image_url: 'guns/g17l.png',
        alt_text: 'AR-15 A4 Rifle - Full View',
        sort_order: 0,
        is_primary: true
      }
    ]
  },
  {
    name: 'Remington 870 Tactical',
    price: 449.99,
    category: 'Shotgun',
    manufacturer: 'Remington',
    model: '870 Tactical',
    caliber: '12 Gauge',
    condition: 'New',
    action: 'Pump',
    capacity: '7+1',
    sku: 'REM-870-TAC',
    description: 'Tactical pump-action shotgun with extended magazine tube and ghost ring sights.',
    tags: ['LE', 'MIL'],
    msrp: 499.99
  },
  {
    name: 'Aimpoint PRO Red Dot',
    price: 399.99,
    category: 'Optics',
    manufacturer: 'Aimpoint',
    model: 'PRO',
    condition: 'New',
    sku: 'AIM-PRO',
    description: 'Professional red dot sight with 2 MOA dot and 3-year battery life.',
    tags: ['LE', 'MIL', 'GOV'],
    msrp: 449.99
  },
  {
    name: 'SIG Sauer P320',
    price: 699.99,
    category: 'Pistol',
    manufacturer: 'SIG Sauer',
    model: 'P320',
    caliber: '9mm',
    condition: 'New',
    action: 'Striker',
    capacity: '17+1',
    sku: 'SIG-P320',
    description: 'Modular striker-fired pistol with interchangeable grip modules and superior accuracy.',
    tags: ['LE', 'MIL', 'GOV'],
    msrp: 749.99
  },
  {
    name: 'HK MP5 A3',
    price: 2499.99,
    category: 'NFA',
    manufacturer: 'Heckler & Koch',
    model: 'MP5 A3',
    caliber: '9mm',
    condition: 'Like New',
    action: 'Selective Fire',
    capacity: '30+1',
    sku: 'HK-MP5-A3',
    description: 'Legendary submachine gun with collapsible stock and selective fire capability.',
    tags: ['LE', 'MIL', 'GOV'],
    msrp: 2999.99
  }
]

async function seedDatabase() {
  console.log('Starting database seed...')
  
  try {
    // Prepare items for insertion (remove images array)
    const itemsToInsert = sampleItems.map(item => {
      const { images, ...itemData } = item
      return itemData
    })

    // Insert sample items
    const { data: items, error: itemsError } = await supabase
      .from('items')
      .insert(itemsToInsert)
      .select()

    if (itemsError) {
      console.error('Error seeding items:', itemsError)
      return
    }

    console.log(`Successfully seeded ${items.length} items`)

    // Insert images for each item
    let totalImages = 0
    for (const item of items) {
      const sampleItem = sampleItems.find(si => si.name === item.name)
      if (sampleItem?.images) {
        const imagesToInsert = sampleItem.images.map(img => ({
          item_id: item.id,
          image_url: img.image_url,
          alt_text: img.alt_text,
          sort_order: img.sort_order,
          is_primary: img.is_primary
        }))

        const { error: imagesError } = await supabase
          .from('item_images')
          .insert(imagesToInsert)

        if (imagesError) {
          console.error(`Error seeding images for ${item.name}:`, imagesError)
        } else {
          totalImages += imagesToInsert.length
          console.log(`- Added ${imagesToInsert.length} images for ${item.name}`)
        }
      }
    }

    console.log(`Successfully seeded ${totalImages} images`)
    console.log('Sample items added:')
    items.forEach(item => {
      console.log(`- ${item.name} (${item.slug})`)
    })
    
  } catch (error) {
    console.error('Error seeding database:', error)
  }
}

// Only run in development
if (import.meta.env.DEV) {
  seedDatabase()
} else {
  console.log('Seed script only runs in development mode')
}

