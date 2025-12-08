# Quick Start Guide - PilatesCoach

## ⚡ 5-Minute Setup

### Step 1: Navigate to Project
```bash
cd /Users/khalillyons/Downloads/ClaudeProject/MYNEWPROJECT/pilates-coaching
```

### Step 2: Install Dependencies (if not done)
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
Visit: **http://localhost:3000**

You should see the beautiful pilates coaching website with:
- ✅ Home page with hero section
- ✅ Classes catalog with filtering
- ✅ Coaches directory
- ✅ Fully responsive design
- ✅ Navigation and footer

## 📁 Project Location
```
/Users/khalillyons/Downloads/ClaudeProject/MYNEWPROJECT/pilates-coaching/
```

## 🔍 What's Included

### ✅ Frontend Pages
- **/** - Home page with features and testimonials
- **/classes** - Browse and filter pilates classes
- **/coaches** - View instructor profiles

### ✅ Components Library
- Header with navigation
- Footer with links
- Reusable Button component
- Class Card with booking
- Section components (Hero, Features, Testimonials, CTA)

### ✅ Professional Architecture
- TypeScript for type safety
- React Context for authentication
- Service layer for data management
- Utility functions for validation and formatting
- Comprehensive type definitions
- Mock data for development

## 📚 Documentation

Start here:
1. **README.md** - Project overview
2. **DevDocs/00-Project-Overview.md** - Detailed guide
3. **DevPlanDocs/01-Architecture-Overview.md** - System design
4. **DevPlanDocs/02-Components-Overview.md** - Component usage
5. **DevPlanDocs/03-Development-Plan.md** - Roadmap

## 🛠️ Common Commands

```bash
# Development
npm run dev          # Start dev server

# Building
npm run build        # Create production build
npm start            # Start production server

# Linting
npm run lint         # Check code quality

# TypeScript
tsc --noEmit         # Check types without emitting
```

## 🎯 Key Files to Explore

### Components
- `src/components/layout/Header.tsx` - Navigation
- `src/components/common/Button.tsx` - Button component
- `src/components/sections/HeroSection.tsx` - Hero section

### Pages
- `app/page.tsx` - Home page
- `app/classes/page.tsx` - Classes listing
- `app/coaches/page.tsx` - Coaches directory

### Services & Context
- `src/context/AuthContext.tsx` - Authentication
- `src/services/pilatesService.ts` - Data service
- `src/constants/index.ts` - App configuration

## 🔗 Next Steps

### To Add Features:
1. Create components in `src/components/`
2. Add types to `src/types/index.ts`
3. Update services if needed
4. Create pages in `app/` directory

### To Connect Backend:
1. Update `src/services/pilatesService.ts`
2. Replace mock data with API calls
3. Update `API_BASE_URL` in constants
4. Add authentication headers

## 💡 Current Status

✅ **Frontend Complete**
- Professional React structure
- Component library
- Mock data for testing
- Authentication system
- Service layer

📋 **Next Phase (Phase 2)**
- Login page
- Registration page
- User profile page
- Booking confirmation

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change the primary color from pink to your brand color.

### Content
Update text and images in component files:
- `src/components/sections/` - Page sections
- `src/constants/index.ts` - App text and features

### Logo & Branding
Replace "💪 PilatesCoach" in `src/components/layout/Header.tsx` with your brand name and logo.

## 📱 Responsive Testing

Test on different screen sizes:
- **Mobile**: 375px
- **Tablet**: 768px
- **Desktop**: 1024px+

The site is fully responsive using Tailwind's breakpoints.

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### TypeScript Errors
```bash
# Clear build cache
rm -rf .next
npm run dev
```

### Missing Dependencies
```bash
npm install
npm run dev
```

## 📞 Support

All code is documented with:
- TypeScript types for everything
- JSDoc comments where helpful
- Clear file organization
- Comprehensive type definitions

## 🎉 You're Ready!

Your professional pilates coaching website is live and ready to:
1. Attract new clients
2. Showcase your classes
3. Display your coaches
4. Enable bookings (ready for phase 2)

**Start the dev server and explore!** 🚀

---

Built with Next.js 15, React 19, TypeScript, and Tailwind CSS
