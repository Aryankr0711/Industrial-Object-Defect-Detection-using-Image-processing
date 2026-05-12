# Frontend Setup Guide

## Step-by-Step Installation

### 1. Install Node.js

**Windows/macOS:**
- Download from https://nodejs.org/ (LTS version recommended)
- Install and verify:
  ```bash
  node --version
  npm --version
  ```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install nodejs npm
```

### 2. Navigate to Frontend Directory

```bash
cd frontend
```

### 3. Install Dependencies

```bash
npm install
```

This will install all packages from `package.json`:
- react (UI library)
- react-dom (DOM rendering)
- axios (HTTP requests)
- framer-motion (Animations)
- react-icons (Icons)

### 4. Start Development Server

```bash
npm start
```

This will:
- Compile React components
- Start dev server on http://localhost:3000
- Automatically open in browser
- Enable hot reload (changes update instantly)

### 5. Access the Application

Open browser and navigate to:
```
http://localhost:3000
```

You should see:
- Header with rotating 3D cube logo
- "About" tab active by default
- Professional dark theme with cyan accents

## Available Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended)
npm run eject
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, specify a different port:

**Windows (PowerShell):**
```powershell
$env:PORT=3001
npm start
```

**macOS/Linux:**
```bash
PORT=3001 npm start
```

Or kill process on port 3000:

**Windows:**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

**macOS/Linux:**
```bash
lsof -i :3000
kill -9 <PID>
```

### Dependencies Installation Issues

Clear cache and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Hot Module Replacement Issues

If changes don't reflect:

1. Stop dev server (Ctrl+C)
2. Clear browser cache (Ctrl+Shift+Del)
3. Run `npm start` again

### Backend Connection Issues

Ensure Flask backend is running:

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# If not running, start it in another terminal
cd ../backend
python app.py
```

Check backend URL in components (default: `http://localhost:5000`).

### CORS Errors

If you see CORS errors in browser console:
1. Verify backend has `flask-cors` installed
2. Check Flask backend is running
3. Verify URL in `axios.post()` calls matches backend URL

## Development Tips

### React Developer Tools

1. Install "React Developer Tools" browser extension
2. Open DevTools (F12)
3. Go to "Components" tab to inspect React component tree

### Network Debugging

1. Open Browser DevTools (F12)
2. Go to "Network" tab
3. Monitor API calls to `http://localhost:5000/api/*`

### Console Debugging

```javascript
// In components, use console for debugging
console.log('Current result:', result);
console.error('Error:', error);
```

## Environment Variables

Create `.env` file in frontend folder:

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

Access in React:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Production Build

### 1. Create Optimized Build

```bash
npm run build
```

This creates `build/` folder with optimized files.

### 2. Serve Locally (Testing)

```bash
npm install -g serve
serve -s build
```

### 3. Deploy to Web Server

Options:
- **Netlify**: Drag & drop `build/` folder
- **Vercel**: Connect GitHub repo
- **AWS S3 + CloudFront**: Upload `build/` files
- **Traditional Server**: Copy `build/` to web root

## Performance Optimization

### Code Splitting

Already implemented with React.lazy() for tabs (if needed):

```javascript
const AboutTab = React.lazy(() => import('./components/AboutTab'));
const TestTab = React.lazy(() => import('./components/TestTab'));
```

### Asset Optimization

Images in `public/` are automatically optimized by Create React App.

### Build Size Analysis

```bash
npm install -g source-map-explorer
npm run build
source-map-explorer 'build/static/js/*.js'
```

## Styling Guide

### CSS Architecture

- `App.css`: Global styles and theme variables
- `components/*.css`: Component-specific styles
- CSS Variables for consistency:
  ```css
  --primary-color: #1e3c72
  --accent-color: #00d4ff
  --success-color: #2ecc71
  ```

### Adding New Styles

1. Create `components/ComponentName.css`
2. Import in component: `import './ComponentName.css'`
3. Use BEM naming: `.button--primary`, `.card__header`

## Browser Support

Supports:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting Checklist

- [ ] Node.js and npm installed correctly
- [ ] All dependencies installed (`npm install` ran successfully)
- [ ] Backend server running on localhost:5000
- [ ] No port conflicts (3000 and 5000 available)
- [ ] CORS enabled on backend
- [ ] API endpoints responding to requests
- [ ] Browser console shows no errors
- [ ] Sample images available in Public folder

---

**Frontend Ready!** Make sure backend is also running before using the app.
