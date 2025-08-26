# Smart Cons Website - Local Installation Guide

This guide will help you install and run the Smart Cons website on your local machine from a zip file.

## 📋 Prerequisites

Before starting, make sure you have the following installed on your computer:

### Required Software:
1. **Node.js** (version 20 or higher recommended, v18 minimum)
   - Download from: https://nodejs.org/
   - To check if installed: `node --version`
   - **Important**: If using Node.js v18, see `NODEJS_FIX.md` for compatibility fix

2. **npm** (comes with Node.js)
   - To check if installed: `npm --version`

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

### Optional (for database features):
4. **PostgreSQL** (if you want full database functionality)
   - Download from: https://postgresql.org/

## 🚀 Installation Steps

### Step 1: Extract the Zip File
1. Download the website zip file
2. Extract it to a folder on your computer (e.g., `C:\SmartConsWebsite` or `~/SmartConsWebsite`)
3. Open a terminal/command prompt and navigate to the extracted folder:
   ```bash
   cd path/to/extracted/folder
   ```

### Step 2: Install Dependencies
Run this command to install all required packages:
```bash
npm install
```

This will download all necessary dependencies (~500MB).

### Step 3: Environment Configuration
1. Create a file named `.env` in the root folder
2. Add the following content (replace with your actual values):

```env
# Database (optional - uses in-memory storage if not provided)
DATABASE_URL=postgresql://username:password@localhost:5432/smartcons

# EmailJS Configuration (for contact forms)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Development
NODE_ENV=development
```

**Note**: The website will work without these environment variables, but:
- Contact forms won't send emails without EmailJS configuration
- Database features will use in-memory storage without PostgreSQL

### Step 4: Start the Development Server
Run this command to start the website:
```bash
npm run dev
```

You should see output like:
```
[express] serving on port 5000
```

### Step 5: Open in Browser
Open your web browser and go to:
```
http://localhost:5000
```

You should see the Smart Cons website running locally!

## 🔧 Configuration Options

### EmailJS Setup (for Contact Forms)
1. Go to https://emailjs.com and create a free account
2. Create a service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Service ID, Template ID, and Public Key
5. Add them to your `.env` file

### Database Setup (Optional)
If you want full database functionality:

1. **Install PostgreSQL**
2. **Create a database**:
   ```sql
   CREATE DATABASE smartcons;
   ```
3. **Update your `.env` file** with the connection string
4. **Run database migrations**:
   ```bash
   npm run db:migrate
   ```

## 📁 Project Structure

```
smartcons-website/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Website pages
│   │   └── lib/            # Utilities
│   └── index.html
├── server/                 # Express backend
│   ├── routes.ts           # API routes
│   └── index.ts            # Server entry
├── shared/                 # Shared code
├── package.json            # Dependencies
├── .env                    # Environment variables (create this)
└── README.md               # Documentation
```

## 🛠️ Available Commands

```bash
# Start development server (frontend + backend)
npm run dev

# Build for production
npm run build

# Run only the frontend
npm run client

# Run only the backend
npm run server

# Database migrations (if using PostgreSQL)
npm run db:migrate

# Install new packages
npm install package-name
```

## 🌐 Features Available Locally

- ✅ **Tax Calculator** - Fully functional
- ✅ **CAEN Code Database** - Complete database
- ✅ **Blog System** - Working with in-memory storage
- ✅ **Contact Forms** - Works with EmailJS setup
- ✅ **All Pages** - Home, Services, Pricing, About, etc.
- ✅ **Responsive Design** - Mobile and desktop

## 🐛 Troubleshooting

### Common Issues:

**1. "npm: command not found"**
- Install Node.js from https://nodejs.org/

**2. "TypeError [ERR_INVALID_ARG_TYPE]: The 'paths[0]' argument must be of type string"**
- This happens with Node.js v18
- See `NODEJS_FIX.md` for the solution
- Or upgrade to Node.js v20+

**3. "Port 5000 already in use"**
- Close other applications using port 5000
- Or change the port in `server/index.ts`

**4. "Module not found" errors**
- Run `npm install` again
- Delete `node_modules` folder and run `npm install`

**4. Contact forms not working**
- Add EmailJS configuration to `.env` file
- Check EmailJS console for errors

**5. Database errors**
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Try without database (uses in-memory storage)

### Getting Help:

1. **Check the console** for error messages
2. **Open browser dev tools** (F12) to see client-side errors
3. **Verify all prerequisites** are installed
4. **Check the `.env` file** configuration

## 🔄 Updates and Development

### Making Changes:
- Edit files in `client/src/` for frontend changes
- Edit files in `server/` for backend changes
- The development server automatically reloads when you save files

### Building for Production:
```bash
npm run build
```
This creates optimized files in the `dist/` folder.

## 📞 Support

If you encounter issues:

1. **Check this guide** for common solutions
2. **Verify prerequisites** are correctly installed
3. **Check error messages** in the terminal and browser console

**Contact Information:**
- **Company**: Smart Cons SRL
- **Address**: Str. Ploiești Nr. 9, Cluj-Napoca, Cluj
- **Phone**: +40 743 548 080
- **Email**: office@smart-cons.ro

---

## 🎉 Success!

If everything is working, you should see:
- The Smart Cons homepage at http://localhost:5000
- Navigation working between pages
- Tax calculator functioning
- CAEN code search working
- Contact forms ready (with EmailJS setup)

Welcome to your local Smart Cons website development environment!