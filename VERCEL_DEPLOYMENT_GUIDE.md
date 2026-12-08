# Vercel Deployment Guide for Kirtan Editing Portfolio

## 🚀 Step-by-Step Deployment Instructions

### 1. Prepare Your Project for Vercel

#### 1.1 Create Vercel Config File
Create `vercel.json` in the root directory:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ],
  "installCommand": "cd frontend && npm install",
  "buildCommand": "cd frontend && npm run build",
  "outputDirectory": "frontend/dist"
}
```

#### 1.2 Update Frontend Package.json
Make sure your `frontend/package.json` has these scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

#### 1.3 Create .vercelignore File
Create `.vercelignore` in root directory:

```
backend/
node_modules/
.git/
*.md
test_reports/
memory/
```

### 2. Deploy to Vercel

#### 2.1 Install Vercel CLI (if not installed)
```bash
npm i -g vercel
```

#### 2.2 Login to Vercel
```bash
vercel login
```

#### 2.3 Deploy from Project Root
Navigate to your project root directory and run:

```bash
vercel --prod
```

### 3. Fix Common Issues

#### 3.1 If you get NOT_FOUND error:

**Problem**: Vercel can't find your frontend files  
**Solution**: The `vercel.json` configuration above fixes this

#### 3.2 If build fails:

**Problem**: Missing dependencies  
**Solution**: Ensure all dependencies are in `frontend/package.json`

#### 3.3 If routes don't work:

**Problem**: React Router needs proper routing  
**Solution**: The routes configuration in `vercel.json` handles this

### 4. Alternative: Deploy Frontend Only

If the above doesn't work, deploy just the frontend:

#### 4.1 Move Frontend to Root
```bash
# Create a new directory for frontend-only deployment
mkdir kirtan-editing-frontend
cp -r frontend/* kirtan-editing-frontend/
cd kirtan-editing-frontend
```

#### 4.2 Deploy Frontend Only
```bash
vercel --prod
```

### 5. Environment Variables (if needed)

If you need environment variables, set them in Vercel dashboard:

1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add any needed variables

### 6. Verify Deployment

After deployment, check:
- [ ] Homepage loads correctly
- [ ] Navigation works (Home, About, Work, Contact)
- [ ] Videos play correctly
- [ ] Contact form works
- [ ] Mobile responsive design

### 7. Troubleshooting

#### If you still get NOT_FOUND:

1. **Check file structure**: Ensure `frontend/index.html` exists
2. **Check build output**: Verify `frontend/dist` is created
3. **Check routes**: Ensure React Router is configured correctly
4. **Clear cache**: Delete `.vercel` folder and redeploy

#### Debug Commands:
```bash
# Clean build
rm -rf frontend/dist frontend/node_modules .vercel
npm install
vercel --prod
```

### 8. Quick Fix Script

If you want a quick solution, run this in your project root:

```bash
# Create vercel.json
cat > vercel.json << 'EOF'
{
  "version": 2,
  "builds": [
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ],
  "installCommand": "cd frontend && npm install",
  "buildCommand": "cd frontend && npm run build",
  "outputDirectory": "frontend/dist"
}
EOF

# Create .vercelignore
cat > .vercelignore << 'EOF'
backend/
node_modules/
.git/
*.md
test_reports/
memory/
EOF

# Deploy
vercel --prod
```

## 🎯 Expected Result

After successful deployment, your site should be available at:
`https://your-project-name.vercel.app`

The NOT_FOUND error should be resolved and all pages should work correctly!
