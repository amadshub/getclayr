# Clayr Prototype - Ready for Cursor

A complete AI-powered workflow platform prototype built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## 🚀 Quick Start in Cursor

### 1. Open this project in Cursor
```bash
# Option 1: From terminal
cursor .

# Option 2: In Cursor
File → Open Folder → Select this directory
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Open your browser
Navigate to [http://localhost:3000](http://localhost:3000)

You should see the Clayr sign-in page! 🎉

## ✨ Features

### Authentication
- ✅ Sign In / Sign Up flow (simulated)
- ✅ Any email/password works for demo
- ✅ Session state management

### Home Page
- ✅ AI prompt box with suggested use cases
- ✅ File management with tabs (All files, Recents, Favorites)
- ✅ Searchable file table
- ✅ Click files to open workbook view

### Workbook View
- ✅ Full-page workbook interface
- ✅ Simulated data grid
- ✅ Latest results panel
- ✅ Back navigation to home

### Navigation
- ✅ Sidebar with multiple sections
- ✅ Settings page
- ✅ Placeholder pages for future features

### UI Components
- ✅ Credits dropdown with usage tracking
- ✅ User menu with settings
- ✅ "New" button dropdown
- ✅ Responsive design
- ✅ Smooth animations and transitions

## 📁 Project Structure

```
clayr-cursor-project/
├── app/
│   ├── components/
│   │   └── ClayrApp.tsx       # Main application component
│   ├── globals.css             # Global styles + Tailwind
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Home page (renders ClayrApp)
├── public/                     # Static assets
├── .eslintrc.json             # ESLint configuration
├── .gitignore                 # Git ignore rules
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies and scripts
├── postcss.config.js          # PostCSS for Tailwind
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Development**: Hot reload, TypeScript, ESLint

## 📝 Available Scripts

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🎯 Using Cursor AI Features

### Chat with Your Code
1. Select any code → Press `Cmd/Ctrl + L`
2. Ask questions like:
   - "Explain how this component works"
   - "How can I add a search filter?"
   - "What does this function do?"

### Generate Code
1. Press `Cmd/Ctrl + K` anywhere
2. Describe what you want:
   - "Add a delete button to each file row"
   - "Create a modal for creating new workbooks"
   - "Add form validation to sign-in"

### Inline Editing
1. Select code → Press `Cmd/Ctrl + I`
2. Tell Cursor what to change:
   - "Add TypeScript types"
   - "Refactor to use hooks"
   - "Add error handling"

## 🔧 Customization Guide

### Change Colors
Edit `tailwind.config.js` or update className values in components:
```typescript
// Example: Change primary blue to purple
className="bg-blue-600" → className="bg-purple-600"
```

### Add New Pages
1. Create a new component in `app/components/`
2. Add a case in `renderContent()` switch statement
3. Add a `SidebarLink` component if needed

### Modify Authentication
Currently using simulated auth. To add real auth:
1. Install auth library (NextAuth.js, Clerk, Supabase)
2. Replace `setIsAuthenticated` logic in `SignInForm`
3. Add proper session management

### Connect to Backend
1. Create API routes in `app/api/`
2. Replace dummy data with fetch calls
3. Add loading and error states

## 🎨 Component Overview

### Main Components

**ClayrApp** (`app/components/ClayrApp.tsx`)
- Root component managing all state
- Handles routing between views
- Controls authentication state

**AuthPage**
- Sign in and sign up forms
- Simulated authentication

**HomePage**
- AI prompt box
- File management table
- Search and filters

**WorkbookPage**
- Individual workbook view
- Data grid simulation
- Results panel

**SettingsPage**
- Account information
- Subscription details
- API keys management

### Shared Components

**ClayrLogo** - Application logo
**Button** - Reusable button with variants
**SidebarLink** - Navigation links
**NewMenu** - Dropdown for creating new items

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Dependencies not installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors
```bash
# Restart TypeScript server in Cursor
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Tailwind styles not applying
1. Verify `@tailwind` directives in `app/globals.css`
2. Check `tailwind.config.js` content paths
3. Restart dev server

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Build Locally
```bash
npm run build
npm start
```

## 📚 Next Steps

### Suggested Improvements

1. **Real Authentication**
   - Integrate NextAuth.js or Clerk
   - Add protected routes
   - Implement session management

2. **Database Integration**
   - Set up Prisma with PostgreSQL
   - Create database schema
   - Add CRUD operations

3. **API Routes**
   - Create `/api/files` endpoint
   - Add `/api/workbooks` endpoint
   - Implement data fetching

4. **State Management**
   - Add Zustand or Redux for global state
   - Implement data caching
   - Add optimistic UI updates

5. **Enhanced Features**
   - Real file upload
   - Actual workflow builder
   - Live data processing
   - Export functionality

6. **Testing**
   - Add Jest + React Testing Library
   - Write unit tests
   - Add E2E tests with Playwright

## 💡 Pro Tips for Cursor

### Productivity Shortcuts
- `Cmd/Ctrl + K` - AI inline generation
- `Cmd/Ctrl + L` - Chat about selected code
- `Cmd/Ctrl + I` - Inline edit with AI
- `Cmd/Ctrl + Shift + P` - Command palette

### AI Prompts That Work Well
- "Add TypeScript types to this component"
- "Create a reusable Modal component"
- "Add loading and error states"
- "Refactor this to be more performant"
- "Add comments explaining this code"

### Code Quality
- Ask Cursor to "Review this code for issues"
- Use "Add error handling" on functions
- Request "Make this code more readable"

## 🤝 Contributing

This is a prototype/demo project. Feel free to:
- Fork and modify for your needs
- Use as a template for your projects
- Extend with additional features
- Share improvements

## 📄 License

MIT License - Use freely for personal or commercial projects

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Use Cursor's AI to debug: Select error → Ask Cursor
3. Review Next.js docs: https://nextjs.org/docs
4. Check Tailwind docs: https://tailwindcss.com/docs

---

**Happy coding with Cursor!** 🚀

Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS
