# ระบบจัดการจดหน่วยมิเตอร์ (Meter Inspection App)

Web App สำหรับตรวจสอบและสับเปลี่ยนมิเตอร์ไฟฟ้า พัฒนาด้วย React + Vite

## 🚀 ติดตั้งและรัน

### ข้อกำหนด
- Node.js >= 16.0.0
- npm หรือ yarn

### ขั้นตอนการติดตั้ง

```bash
# 1. Clone repo หรือ download project
git clone <your-repo-url>
cd meter-app

# 2. Install dependencies
npm install

# 3. รันในโหมด development
npm run dev

# ไปที่ http://localhost:3000
```

## 📦 Build สำหรับ Production

```bash
npm run build

# Output ไปที่ folder dist/
```

## 🌐 Deploy ไปยัง Vercel (แนะนำ)

### Option 1: ผ่าน Vercel Web Interface

1. Push code ไปยัง GitHub (หรือ GitLab/Bitbucket)
2. ไปที่ https://vercel.com
3. Click "New Project"
4. Import repository
5. Vercel จะตั้งค่า build command โดยอัตโนมัติ
6. Click Deploy

### Option 2: ใช้ Vercel CLI

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# ทำตามคำถามใน terminal
```

### vercel.json Configuration (Optional)

```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "dist" }
    }
  ],
  "routes": [
    {
      "src": "/static/(.*)",
      "headers": { "cache-control": "public, max-age=31536000, immutable" }
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## 🌐 Deploy ไปยัง Netlify

### Option 1: Netlify Web Interface

1. Connect repository บน GitHub
2. ไปที่ https://netlify.com
3. Click "New site from Git"
4. ตั้งค่า:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy

### Option 2: ใช้ Netlify CLI

```bash
# 1. Install Netlify CLI
npm i -g netlify-cli

# 2. Deploy
netlify deploy --prod

# ทำตามขั้นตอน
```

### netlify.toml Configuration

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🚀 Deploy ไปยัง GitHub Pages

```bash
# 1. Update vite.config.js
# เพิ่ม base: '/meter-app/' (ถ้า repo ชื่อ meter-app)

# 2. Build
npm run build

# 3. Deploy using gh-pages
npm install --save-dev gh-pages

# 4. เพิ่ม script ใน package.json
# "deploy": "gh-pages -d dist"

npm run deploy
```

## 🌐 Deploy ไปยัง Cloud Server (เช่น DigitalOcean, Linode)

```bash
# 1. SSH เข้า server
ssh user@your-server-ip

# 2. Clone repo
git clone <your-repo-url>
cd meter-app

# 3. Install Node.js (ถ้ายังไม่มี)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install dependencies
npm install

# 5. Build
npm run build

# 6. Install web server (Nginx)
sudo apt-get install nginx

# 7. Copy dist folder ไป /var/www/
sudo cp -r dist/* /var/www/html/

# 8. Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

## 📁 Project Structure

```
meter-app/
├── src/
│   ├── App.jsx          # Main app component
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   ├── main.jsx         # React entry point
│   ├── components/      # Reusable components
│   ├── screens/         # Screen pages
│   ├── hooks/           # Custom React hooks
│   └── utils/           # Helper functions
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── vercel.json          # Vercel config
├── netlify.toml         # Netlify config
├── .gitignore           # Git ignore
└── README.md            # This file
```

## 🛠️ Available Scripts

```bash
npm run dev       # Start dev server (hot reload)
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

## 🔑 Environment Variables

สร้างไฟล์ `.env.local` (ไม่ต้องจับให้ git):

```env
VITE_API_URL=https://api.example.com
VITE_APP_ENV=development
```

Access ใน code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## 💡 Features

- ✅ React 18.3.1 + Vite (super fast)
- ✅ Thai language support
- ✅ Dark mode + 4 color themes
- ✅ Responsive design (Phone, Tablet, Desktop)
- ✅ Device frame previews
- ✅ Role-based UI (Tech, Accountant, Operator, Admin)
- ✅ Multiple deployment options

## 📚 Documentation

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)

## 📄 License

MIT License - Feel free to use this project

## 👨‍💻 Author

Created for PEA meter inspection system

---

**ต้องการความช่วยเหลือ?** ติดต่อ support หรือ open issue บน GitHub
