# 🎯 Cursor Setup Guide

Complete step-by-step instructions to get the Clayr prototype running in Cursor.

## ⚡ Quick Start (3 Steps)

### Step 1: Open in Cursor
```bash
# Navigate to the project folder
cd clayr-cursor-project

# Open in Cursor
cursor .
```

Or use Cursor's UI:
- File → Open Folder
- Select the `clayr-cursor-project` folder

### Step 2: Install Dependencies
Open Cursor's integrated terminal (`Ctrl/Cmd + ~`) and run:
```bash
npm install
```

Wait for installation to complete (~30-60 seconds).

### Step 3: Start Development Server
```bash
npm run dev
```

You should see:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

Open http://localhost:3000 in your browser. You're done! 🎉

## 🔍 Verify Everything Works

### ✅ Checklist
- [ ] No errors in Cursor's terminal
- [ ] No TypeScript errors in editor (bottom status bar)
- [ ] Browser shows Clayr sign-in page
- [ ] Can sign in with any email/password (e.g., test@test.com / password)
- [ ] After sign-in, see the home page with files
- [ ] Can click on files to open workbook view
- [ ] Can navigate using sidebar
- [ ] All dropdowns work (Credits, User menu, New button)

## 🎨 Cursor AI Features to Try

### 1. Ask Questions About the Code
Select any component and press `Cmd/Ctrl + L`, then ask:
- "How does this authentication work?"
- "Explain the routing in this app"
- "What does this useState hook do?"

### 2. Generate New Features
Press `Cmd/Ctrl + K` and describe what you want:
- "Add a delete button to each file in the table"
- "Create a modal component for adding new files"
- "Add dark mode toggle to the settings page"

### 3. Refactor Code
Select a function, press `Cmd/Ctrl + I`, and request:
- "Add TypeScript types to all parameters"
- "Split this component into smaller pieces"
- "Add error handling"

### 4. Debug with AI
If you see an error:
1. Select the error message
2. Press `Cmd/Ctrl + L`
3. Ask "Why is this failing?"

## 🛠️ Cursor Configuration Tips

### Recommended Settings

1. **Enable Auto-import**
   - Settings → TypeScript → Enable auto imports ✓

2. **Format on Save**
   - Settings → Editor → Format on Save ✓

3. **AI Model Selection**
   - Use GPT-4 for complex refactoring
   - Use Claude for code explanations
   - Use Cursor-Small for quick autocomplete

### Keyboard Shortcuts to Remember

```
Cmd/Ctrl + K        - AI inline generation
Cmd/Ctrl + L        - Chat about selected code
Cmd/Ctrl + I        - Inline edit with AI
Cmd/Ctrl + ~        - Toggle terminal
Cmd/Ctrl + P        - Quick file open
Cmd/Ctrl + Shift + P - Command palette
Cmd/Ctrl + B        - Toggle sidebar
```

## 🔧 Common Issues & Fixes

### Issue: "Cannot find module 'lucide-react'"
**Solution:**
```bash
npm install lucide-react
```

### Issue: Port 3000 already in use
**Solution:**
```bash
# Option 1: Kill the process
npx kill-port 3000

# Option 2: Use different port
npm run dev -- -p 3001
```

### Issue: TypeScript errors everywhere
**Solution:**
1. Press `Cmd/Ctrl + Shift + P`
2. Type "TypeScript: Restart TS Server"
3. Press Enter

### Issue: Styles not applying
**Solution:**
1. Verify `app/globals.css` has `@tailwind` directives at top
2. Restart dev server (Ctrl+C then `npm run dev`)
3. Hard refresh browser (Cmd/Ctrl + Shift + R)

### Issue: Hot reload not working
**Solution:**
1. Stop the dev server (Ctrl+C)
2. Delete `.next` folder: `rm -rf .next`
3. Restart: `npm run dev`

## 📂 File Structure Guide

```
clayr-cursor-project/
│
├── app/                      # Next.js App Router
│   ├── components/
│   │   └── ClayrApp.tsx     # 👈 Main component (start here!)
│   ├── globals.css          # 👈 Tailwind styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
│
├── public/                   # Static files
│
├── Configuration Files:
├── next.config.js           # Next.js settings
├── tailwind.config.js       # Tailwind settings
├── tsconfig.json            # TypeScript settings
├── package.json             # Dependencies
└── README.md                # Documentation
```

## 🎯 What to Do Next

### Beginner: Explore the Code
1. Open `app/components/ClayrApp.tsx`
2. Read through the comments
3. Try modifying text or colors
4. Save and see changes instantly

### Intermediate: Add Features
Use Cursor AI to help you:
1. "Add a filter dropdown to the files table"
2. "Create a confirmation modal for sign out"
3. "Add a footer component"

### Advanced: Build Real Features
1. Set up Prisma for database
2. Add NextAuth.js for real authentication
3. Create API routes for data
4. Deploy to Vercel

## 💡 Cursor AI Pro Tips

### Getting Better Responses

**❌ Vague:**
"Make this better"

**✅ Specific:**
"Add TypeScript types to all props and add error handling for the form submission"

### Multi-step Requests

**❌ All at once:**
"Add authentication, database, and deployment"

**✅ One step at a time:**
1. First: "Add NextAuth.js configuration"
2. Then: "Create a protected route wrapper"
3. Finally: "Add sign-in callback handling"

### Using Context

Select relevant code before asking:
1. Select the `HomePage` component
2. Ask: "How can I add a search filter to this table?"
3. Cursor will give context-aware suggestions

## 🚀 Deployment from Cursor

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow prompts**
   - Set up and deploy: Yes
   - Which scope: Your account
   - Link to existing project: No
   - Project name: clayr-prototype
   - Directory: ./
   - Settings okay: Yes

Your app will be live in ~60 seconds! 🎉

### Or Use GitHub + Vercel

1. Initialize git: `git init`
2. Create repo on GitHub
3. Push code: 
   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```
4. Connect to Vercel dashboard
5. Auto-deploy on every push

## 📚 Learning Resources

### Next.js
- Docs: https://nextjs.org/docs
- Learn: https://nextjs.org/learn

### Tailwind CSS
- Docs: https://tailwindcss.com/docs
- Playground: https://play.tailwindcss.com

### TypeScript
- Handbook: https://www.typescriptlang.org/docs

### Cursor
- Docs: https://cursor.sh/docs
- Community: https://discord.gg/cursor

## ✨ Project Highlights

This prototype includes:
- ✅ **Modern Stack**: Next.js 14 + React 18 + TypeScript
- ✅ **Beautiful UI**: Tailwind CSS with custom animations
- ✅ **Complete Features**: Auth, navigation, file management
- ✅ **Production Ready**: ESLint, TypeScript, proper structure
- ✅ **AI-Friendly**: Well-commented, modular components

## 🎊 You're Ready!

Everything is set up and ready to go. Just:
1. `npm install`
2. `npm run dev`
3. Start building!

Use Cursor's AI to help you extend and customize the prototype.

Happy coding! 🚀
