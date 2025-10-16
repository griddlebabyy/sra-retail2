# SRA Solutions LLC - Retail Website

A modern, responsive retail website for SRA Solutions LLC, specializing in government and agency supply with firearms inventory management.

## Features

- **Modern Design**: Clean, professional interface inspired by leading retail sites
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Inventory Management**: Complete firearms and accessories catalog with multiple images per item
- **Search Functionality**: Advanced search by manufacturer, model, or SKU
- **Category Filtering**: Dedicated pages for Guns, Ammo, and Accessories
- **Image Gallery**: Multiple product images with primary image selection
- **Bulk Upload System**: Efficient inventory data and image management
- **Legal Compliance**: Dedicated legal pages for firearms retail requirements

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: CSS3 with responsive design
- **Backend**: Supabase (PostgreSQL + Storage)
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Package Manager**: npm

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Main navigation header
│   ├── Footer.tsx      # Site footer
│   ├── ItemCard.tsx    # Product display card
│   └── ScrollToTop.tsx # Route change scroll handler
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Inventory.tsx   # Full inventory listing
│   ├── Ammo.tsx        # Ammunition filtering
│   ├── Accessories.tsx # Accessories filtering
│   ├── Search.tsx      # Search results
│   ├── ItemDetail.tsx  # Product detail view
│   ├── HowToBuy.tsx    # Purchase information
│   ├── Contact.tsx     # Contact information
│   └── Legal.tsx       # Legal policies
├── lib/                # Utility libraries
│   └── supabase.ts     # Database client
├── types/              # TypeScript definitions
│   └── index.ts        # Data models
└── styles/             # Global styles
    ├── globals.css     # Base styles
    └── typography.css  # Font definitions
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Supabase account and project
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/griddlebabyy/sra-retail.git
   cd sra-retail
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**
   ```bash
   # Run the schema file in your Supabase SQL editor
   cat supabase/schema.sql
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

## Database Schema

### Items Table
- Product information (name, price, description, etc.)
- Firearms-specific fields (caliber, action, capacity)
- Category-based filtering
- Primary image URL

### Item Images Table
- Multiple images per item
- Primary image designation
- Sort order for gallery display

### Storage
- Public bucket for product images
- Organized by item folders
- Automatic URL generation

## Bulk Upload System

The project includes a comprehensive bulk upload system for managing inventory:

### Setup
```bash
# Install bulk upload dependencies
npm install tsx dotenv

# Prepare your data using the template
cp inventory-data-template.txt my-inventory.txt
# Edit my-inventory.txt with your product data

# Run bulk upload
npm run bulk-upload
```

### Data Format
See `inventory-data-template.txt` for the required format. Each item includes:
- Basic product information
- Firearms specifications
- Image folder reference
- Primary image selection

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Connect repository and add build settings
- **Railway**: Connect repository with automatic deployments
- **Manual**: Build with `npm run build` and serve `dist/` folder

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software for SRA Solutions LLC.

## Support

For technical support or questions:
- Email: [Contact Information]
- Website: [Website URL]

## Legal Notice

This website handles firearms-related content and must comply with all applicable federal, state, and local laws. Ensure all legal requirements are met before deployment.