# Bulk Upload Instructions

This system allows you to easily upload all your inventory items and images to Supabase at once, instead of doing it manually.

## Files Created

1. **`inventory-data-template.txt`** - Template file where you input all item data
2. **`scripts/bulk-upload.ts`** - Main upload script (TypeScript)
3. **`scripts/run-bulk-upload.js`** - Simple runner script (JavaScript)
4. **`BULK-UPLOAD-INSTRUCTIONS.md`** - This instruction file

## How to Use

### Step 1: Fill Out the Template
1. Open `inventory-data-template.txt`
2. Fill out all the information for each item
3. Make sure the `IMAGE_FOLDER` name matches exactly with your folder in `images/guns/`
4. Set `PRIMARY_IMAGE` to the number (1-4) of the image you want as the main image
5. Save the file

### Step 2: Run the Upload Script

You have two options to run the upload:

#### Option A: Using the JavaScript runner (Recommended)
```bash
node scripts/run-bulk-upload.js
```

#### Option B: Using TypeScript directly
```bash
npx tsx scripts/bulk-upload.ts
```

## What the Script Does

1. **Reads the template file** and parses all item information
2. **Uploads all images** from each gun folder to Supabase Storage
3. **Creates items** in the database with all the information
4. **Links images** to each item in the `item_images` table
5. **Sets primary images** based on your selection

## Image Requirements

- Each gun folder should contain exactly 4 images: `1.png`, `2.png`, `3.png`, `4.png`
- Images should be in the `images/guns/[GUN_NAME]/` folder structure
- Supported formats: PNG, JPG, JPEG (HEIC will be converted)

## Example Folder Structure
```
images/
└── guns/
    ├── G17L/
    │   ├── 1.png
    │   ├── 2.png
    │   ├── 3.png
    │   └── 4.png
    ├── G43/
    │   ├── 1.png
    │   ├── 2.png
    │   ├── 3.png
    │   └── 4.png
    └── G43X/
        ├── 1.png
        ├── 2.png
        ├── 3.png
        └── 4.png
```

## Template Format

Each item should follow this format:
```
================================================================================
ITEM 1
================================================================================

NAME: Glock 17L
CATEGORY: Pistol
MANUFACTURER: Glock
MODEL: G17L
CALIBER: 9mm
CONDITION: New
SKU: GLK-G17L
UPC: 

PRICE: 649.99
MSRP: 699.99

ACTION: Striker
CAPACITY: 17+1

DESCRIPTION: Long slide version of the Glock 17 with extended barrel.

TAGS: LE,MIL,GOV

IMAGE_FOLDER: G17L
PRIMARY_IMAGE: 1
```

## Important Notes

- **Environment Variables**: Make sure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
- **Rate Limiting**: The script includes delays to avoid hitting Supabase rate limits
- **Error Handling**: If one item fails, the script continues with the next one
- **Backup**: Consider backing up your database before running the bulk upload
- **Development Only**: The script only runs in development mode for safety

## Troubleshooting

### Template Not Found
- Make sure `inventory-data-template.txt` is in the root directory
- Check the file name spelling

### Images Not Found
- Verify the `IMAGE_FOLDER` name matches your folder exactly
- Make sure all 4 images (1.png, 2.png, 3.png, 4.png) exist
- Check file permissions

### Upload Errors
- Check your Supabase connection
- Verify environment variables are set correctly
- Check Supabase Storage bucket permissions

### Database Errors
- Make sure the database schema is up to date
- Check that RLS policies allow inserts
- Verify table structure matches the script expectations

## After Upload

Once the upload is complete:
1. Check your Supabase dashboard to verify items were created
2. Test the frontend to make sure images display correctly
3. Verify the image gallery works on item detail pages

## Need Help?

If you encounter any issues:
1. Check the console output for error messages
2. Verify all file paths and names are correct
3. Make sure your Supabase project is properly configured
4. Check that all required environment variables are set
