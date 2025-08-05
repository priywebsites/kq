# Vercel Deployment Configuration

## Auto-Scale Deployment Setup

This project is configured for auto-scale deployment on Vercel with the following configuration:

### Build Configuration

**Build Command:** `vite build`
**Output Directory:** `dist`
**Install Command:** `npm install`
**Development Command:** `npm run dev`

### Project Structure for Vercel

```
├── vercel.json          # Vercel configuration
├── api/
│   └── index.js         # Serverless function entry point
├── client/              # React frontend
├── server/              # Original server (for development)
└── dist/                # Build output (auto-generated)
```

### Deployment Steps

1. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect the framework as Vite

2. **Environment Variables:**
   Set these in your Vercel dashboard:
   ```
   NODE_ENV=production
   DATABASE_URL=your_production_database_url
   SESSION_SECRET=your_session_secret
   ```

3. **Build Settings:**
   - Framework Preset: `Vite`
   - Build Command: `vite build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Auto-Scaling Features

- **Automatic scaling:** Vercel automatically scales based on traffic
- **Edge deployment:** Static assets served from global CDN
- **Serverless functions:** API routes scale independently
- **Zero configuration:** No server management required

### Commands for Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod

# Deploy preview
vercel
```

### Performance Optimizations

1. **Static assets** are automatically optimized and served from CDN
2. **Code splitting** with Vite ensures minimal bundle sizes
3. **Image optimization** available through Vercel Image API
4. **Automatic HTTPS** and custom domain support

### Monitoring

- View deployment logs in Vercel dashboard
- Real-time analytics and performance metrics
- Error tracking and alerts
- Function invocation monitoring

### Cost Considerations

- **Hobby plan:** Free for personal projects
- **Pro plan:** $20/month for teams
- **Enterprise:** Custom pricing for large scale

Auto-scaling means you only pay for what you use, making it cost-effective for varying traffic patterns.