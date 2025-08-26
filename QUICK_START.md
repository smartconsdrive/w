# 🚀 Quick Start Guide - Smart Cons Website

## Super Simple Installation (5 minutes)

### 1. Download & Extract
- Download the website zip file
- Extract it to any folder on your computer

### 2. Install Node.js (if you don't have it)
- Go to https://nodejs.org/
- Download and install Node.js v22 LTS or later
- This includes npm automatically

**macOS users:** You can also run `./upgrade-nodejs.sh` for automatic upgrade

### 3. Open Terminal/Command Prompt
**Windows:** Press `Win + R`, type `cmd`, press Enter  
**Mac:** Press `Cmd + Space`, type `terminal`, press Enter  
**Linux:** Press `Ctrl + Alt + T`

### 4. Navigate to the Website Folder
```bash
cd path/to/extracted/folder
```
Example:
```bash
cd C:\Users\YourName\Downloads\smartcons-website
```

### 5. Install & Run
```bash
npm install
npm run dev
```

### 6. Open Browser
Go to: **http://localhost:5000**

## ✅ That's It!

You should see the Smart Cons website running locally.

## 🔧 Optional Setup (for full features)

### Contact Forms (EmailJS)
Create a `.env` file in the root folder:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id  
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from https://emailjs.com (free account)

### Database (PostgreSQL) 
Add to `.env` file:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/smartcons
```

## 🆘 Need Help?

**Common Issues:**
- `npm: command not found` → Install Node.js
- `Port 5000 in use` → Close other apps or restart computer
- `Permission denied` → Run terminal as administrator

**Working Features Without Setup:**
- ✅ All pages (Home, Services, Pricing, etc.)
- ✅ Tax Calculator  
- ✅ CAEN Code Search
- ✅ Responsive design
- ✅ Blog system (in-memory)

**Requires Setup:**
- 📧 Contact form emails (needs EmailJS)
- 💾 Database persistence (needs PostgreSQL)

---

**Need more details?** See `INSTALLATION_GUIDE.md` for complete instructions.