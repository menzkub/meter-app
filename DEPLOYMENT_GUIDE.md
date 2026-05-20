# 📖 คู่มือการ Deploy

## 🎯 ตัวเลือก Deploy ที่มี

### 1️⃣ **Vercel** (แนะนำที่สุด ⭐⭐⭐⭐⭐)
- ✅ ฟรี + Easy
- ✅ Automatic deployment เมื่อ push code
- ✅ Custom domain ได้ง่าย
- ✅ Environment variables support

**ขั้นตอน:**
```bash
# แบบ 1: ผ่าน Web
1. ไปที่ https://vercel.com/sign-up
2. Sign up ด้วย GitHub/GitLab/Bitbucket
3. Click "New Project"
4. Import repo
5. Auto-configured → Deploy

# แบบ 2: ผ่าน CLI
npm install -g vercel
vercel
# ทำตามคำถาม
```

---

### 2️⃣ **Netlify** (ง่าย ⭐⭐⭐⭐)
- ✅ ฟรี + เร็ว
- ✅ Automatic deploys
- ✅ Split testing, preview deploys

**ขั้นตอน:**
```bash
# แบบ 1: ผ่าน Web
1. ไปที่ https://app.netlify.com/signup
2. Sign up ด้วย GitHub
3. "New site from Git"
4. ตั้งค่า build command & publish dir
5. Deploy

# แบบ 2: ผ่าน CLI
npm install -g netlify-cli
netlify deploy --prod
```

---

### 3️⃣ **GitHub Pages** (ฟรี ⭐⭐⭐)
- ✅ ฟรี
- ✅ Integrated with GitHub
- ⚠️ โดเมน subdomain เท่านั้น

**ขั้นตอน:**
```bash
# 1. Update vite.config.js
export default {
  base: '/meter-app/', // ชื่อ repo
}

# 2. Install gh-pages
npm install --save-dev gh-pages

# 3. Update package.json
"scripts": {
  "deploy": "gh-pages -d dist"
}

# 4. Deploy
npm run build
npm run deploy
```

---

### 4️⃣ **DigitalOcean / Linode** (ควบคุมเต็มที่ ⭐⭐⭐⭐)
- ✅ มี control เต็ม
- ✅ สามารถ scale ได้
- ⚠️ ต้องจ่ายค่าเซิร์ฟเวอร์

**ขั้นตอน:**
```bash
# 1. Create Droplet (Ubuntu 22.04)
# 2. SSH เข้า
ssh root@your-droplet-ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install Nginx
sudo apt-get install -y nginx

# 5. Clone repo
git clone <repo-url>
cd meter-app
npm install
npm run build

# 6. Copy to Nginx
sudo cp -r dist/* /var/www/html/

# 7. Setup Nginx config
sudo nano /etc/nginx/sites-available/default
# ↓ เปลี่ยน root path เป็น /var/www/html

# 8. Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# 9. Setup SSL (Let's Encrypt)
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com

# 10. Setup auto-renewal
sudo systemctl enable certbot.timer
```

---

### 5️⃣ **Docker** (Production-ready ⭐⭐⭐⭐⭐)
- ✅ Containerized
- ✅ Reproducible environments
- ✅ Easy to scale

**ขั้นตอน:**
```bash
# 1. Build image
docker build -t meter-app:latest .

# 2. Run container
docker run -p 3000:3000 meter-app:latest

# 3. ใช้ docker-compose (easier)
docker-compose up -d

# 4. Push ไปยัง Docker Hub
docker tag meter-app:latest username/meter-app:latest
docker push username/meter-app:latest

# 5. Deploy บน AWS ECS, Google Cloud Run, etc.
```

---

### 6️⃣ **AWS** (Enterprise ⭐⭐⭐⭐⭐)
- ✅ Production-grade
- ✅ Auto scaling
- ✅ Global CDN

**ขั้นตอน (Amplify):**
```bash
# 1. Install AWS CLI
pip install awscli

# 2. Configure
aws configure

# 3. Deploy
npm install -g @aws-amplify/cli
amplify init
amplify publish
```

---

## 🔧 Environment Variables Setup

### ขั้นตอน:
1. Copy `.env.example` → `.env.local`
```bash
cp .env.example .env.local
```

2. ตั้งค่า variables:
```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_ENV=production
```

3. Add ไป deployment platform:
   - **Vercel:** Settings → Environment Variables
   - **Netlify:** Site settings → Build & deploy → Environment
   - **GitHub Pages:** Settings → Secrets and variables

---

## 📊 Comparison Table

| Platform | Cost | Setup Time | Scale | Custom Domain | Recommended |
|----------|------|-----------|-------|--------------|-------------|
| Vercel | ฟรี | < 5 นาที | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐⭐ |
| Netlify | ฟรี | < 5 นาที | ⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐ |
| GitHub Pages | ฟรี | < 10 นาที | ⭐⭐⭐ | ⚠️ | ⭐⭐⭐ |
| DigitalOcean | $4-6/เดือน | 15-30 นาที | ⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐ |
| Docker | ฟรี (image) | 20 นาที | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐ |
| AWS | $0-100+/เดือน | 30+ นาที | ⭐⭐⭐⭐⭐ | ✅ | ⭐⭐⭐⭐⭐ |

---

## 🚀 Quick Start (แนะนำ)

```bash
# 1. Clone & Install
git clone <repo-url>
cd meter-app
npm install

# 2. Run locally
npm run dev
# ไปที่ http://localhost:3000

# 3. Build
npm run build

# 4. Deploy ไปยัง Vercel
npm install -g vercel
vercel
# ทำตามขั้นตอนใน terminal
```

---

## 🔍 Monitor & Maintain

### Vercel Dashboard
- Real-time logs
- Performance analytics
- Error tracking

### Netlify Analytics
- Traffic statistics
- Deploy history
- Performance insights

### Custom Server (Self-hosted)
```bash
# Monitor logs
tail -f /var/log/nginx/access.log

# Check status
systemctl status nginx

# Update code
cd /path/to/app
git pull
npm install
npm run build
sudo systemctl reload nginx
```

---

## ❓ Troubleshooting

### Build fails
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port already in use
```bash
# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CORS errors
```javascript
// Add proxy ใน vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'https://api.example.com',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

---

## 📞 Support

- Vercel: https://vercel.com/support
- Netlify: https://support.netlify.com
- GitHub: https://github.com/support
- Stack Overflow: tag `vite`, `react`

---

**Happy Deploying! 🎉**
