# ShopBazzar - Professional eCommerce Platform

A modern, scalable eCommerce website inspired by industry best practices, built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### 🏠 Homepage
- **Hero Slider**: Dynamic banners with offers and seasonal sales
- **Category Grid**: Easy navigation through product categories
- **Flash Sale**: Limited-time offers with countdown timer
- **Product Sections**: Trending, bestsellers, and personalized recommendations
- **Trust Badges**: Security, delivery, and return assurances

### 📦 Product Management
- **Product Listings**: Advanced filtering and sorting options
- **Product Details**: High-quality images, specifications, and reviews
- **Search & Discovery**: AI-powered product recommendations
- **Inventory Management**: Real-time stock tracking

### 🛒 Shopping Experience
- **Shopping Cart**: Persistent cart with quantity management
- **Checkout Flow**: Multi-step secure checkout process
- **Payment Integration**: Multiple payment methods (Cards, UPI, COD)
- **Order Management**: Complete order lifecycle tracking

### 👤 User Features
- **Authentication**: Secure login and registration
- **User Dashboard**: Order history, wishlist, profile management
- **Address Book**: Multiple shipping and billing addresses
- **Wishlist**: Save favorite products for later

### 🎯 Marketing & SEO
- **SEM Optimized**: Search engine marketing ready structure
- **SEO Friendly**: Optimized URLs, meta tags, and schema markup
- **Performance**: Fast loading times and Core Web Vitals optimization
- **Responsive**: Mobile-first responsive design

## 🛠 Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **Zustand**: Lightweight state management

### Backend (Ready for Integration)
- **Node.js**: Server-side runtime
- **MySQL/PostgreSQL**: Database options
- **REST API**: Standardized API endpoints
- **JWT Authentication**: Secure user sessions

### Development Tools
- **ESLint**: Code quality and consistency
- **PostCSS**: CSS processing
- **Hot Reload**: Fast development experience

## 📁 Project Structure

```
Shopbazzar/
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Homepage
├── components/             # React components
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── home/             # Homepage components
│       ├── HeroSection.tsx
│       ├── CategoryGrid.tsx
│       ├── FlashSale.tsx
│       ├── ProductSection.tsx
│       └── TrustBadges.tsx
├── store/                 # State management
│   ├── cartStore.ts
│   └── authStore.ts
├── types/                 # TypeScript definitions
│   └── index.ts
├── database/              # Database schema
│   └── schema.sql
├── docs/                  # Documentation
│   └── SEM-Strategy.md
├── public/                # Static assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MySQL/PostgreSQL (for production)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Shopbazzar
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env.local` file:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret
```

4. **Set up the database**
```bash
# Import the schema from database/schema.sql
mysql -u username -p database_name < database/schema.sql
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:3000`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Teal (#14b8a6)
- **Accent**: Red (#ef4444)
- **Neutral**: Gray scale

### Typography
- **Font Family**: Inter
- **Headings**: Bold weight (700)
- **Body**: Regular weight (400)
- **UI Elements**: Medium weight (500)

### Components
- **Buttons**: Primary, secondary, and accent variants
- **Cards**: Product cards, info cards
- **Forms**: Consistent input styling
- **Navigation**: Responsive header with mega menu

## 📊 Database Schema

The platform includes a comprehensive database schema with tables for:
- Users and authentication
- Products and categories
- Orders and payments
- Shopping cart and wishlist
- Reviews and ratings
- Coupons and discounts

View the complete schema in `database/schema.sql`.

## 🎯 SEM Strategy

A comprehensive Search Engine Marketing strategy is included in `docs/SEM-Strategy.md`, covering:
- Campaign structure and bidding strategies
- Keyword targeting and ad copy optimization
- Remarketing and audience segmentation
- Performance metrics and KPIs

## 🔧 Configuration

### Environment Variables
- `NEXT_PUBLIC_APP_URL`: Application URL
- `DATABASE_URL`: Database connection string
- `JWT_SECRET`: JWT signing secret
- `STRIPE_SECRET_KEY`: Payment processor (optional)
- `RAZORPAY_KEY_ID`: Payment processor (optional)

### Tailwind CSS Configuration
Custom theme with:
- Extended color palette
- Custom animations
- Responsive breakpoints
- Component utilities

## 📱 Responsive Design

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

## 🚀 Performance Optimization

- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: Components and images
- **Caching**: Static asset optimization
- **Core Web Vitals**: Optimized for LCP, FID, CLS

## 🔒 Security Features

- **Input Validation**: Form sanitization
- **CSRF Protection**: Built-in Next.js security
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Content Security Policy
- **Authentication**: JWT-based secure sessions

## 📈 Analytics & Monitoring

- **Google Analytics**: Page views and user behavior
- **Search Console**: SEO performance
- **Performance Monitoring**: Core Web Vitals
- **Error Tracking**: Comprehensive error logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the SEM strategy guide

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Basic eCommerce functionality
- ✅ Responsive design
- ✅ Product catalog
- ✅ Shopping cart

### Phase 2 (Next)
- 🔄 User authentication
- 🔄 Order management
- 🔄 Payment integration
- 🔄 Admin dashboard

### Phase 3 (Future)
- 📱 Mobile app
- 🤖 AI recommendations
- 🌐 Multi-language support
- 📊 Advanced analytics

---

Built with ❤️ for the modern eCommerce experience
