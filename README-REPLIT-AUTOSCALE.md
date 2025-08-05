# Replit Autoscale Deployment Configuration

## Auto-Scale Deployment Setup

This Kings & Queens Exquisite Cuts website is configured for Replit Autoscale deployment with the following configuration:

### Build Configuration

**Run Command:** `npm start`
**Build Command:** `npm run build`
**Development Command:** `npm run dev`
**Deployment Target:** `autoscale`

### Required .replit Configuration

To deploy with Replit Autoscale, your `.replit` file should include:

```toml
run = "npm run dev"
modules = ["nodejs-20", "web"]
hidden = [".config", "package-lock.json"]

[deployment]
build = ["sh", "-c", "npm run build"]
run = ["sh", "-c", "npm start"]
deploymentTarget = "autoscale"
ignorePorts = false

[env]
NODE_ENV = "production"
```

### Deployment Steps

1. **Prepare for Deployment:**
   - Ensure your project is working in development mode
   - All dependencies are properly installed
   - Environment variables are set

2. **Deploy via Replit:**
   - Click the "Deploy" button in your Replit workspace
   - Select "Autoscale" as deployment type
   - Configure environment variables if needed
   - Deploy your application

3. **Environment Variables:**
   Set these in your Replit deployment:
   ```
   NODE_ENV=production
   DATABASE_URL=your_production_database_url
   SESSION_SECRET=your_session_secret
   ```

### Build Commands

**For Production:**
- Build Command: `npm run build`
- Start Command: `npm start`

**For Development:**
- Dev Command: `npm run dev`

### Auto-Scaling Features

- **Automatic scaling:** Replit automatically scales based on traffic
- **Zero-downtime deployments:** Seamless updates without service interruption
- **Global CDN:** Static assets served from edge locations
- **Database integration:** Native support for Replit Database
- **Custom domains:** Support for your own domain names

### Performance Optimizations

1. **Static assets** are automatically optimized
2. **Code splitting** with Vite for minimal bundle sizes
3. **Server-side rendering** capabilities
4. **Automatic HTTPS** on all deployments
5. **Edge caching** for improved global performance

### Monitoring & Analytics

- **Real-time logs** in Replit dashboard
- **Performance metrics** and analytics
- **Error tracking** and debugging
- **Traffic monitoring** with auto-scaling insights

### Cost Structure

- **Cycles-based pricing:** Pay for actual usage
- **Auto-scaling efficiency:** Only use resources when needed
- **Predictable costs:** Clear pricing model based on usage

### Commands for Manual Operations

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run check

# Database operations
npm run db:push
```

### Project Structure

```
├── client/              # React frontend (Vite)
├── server/              # Express.js backend
├── shared/              # Shared types and schemas
├── dist/                # Build output
└── package.json         # Dependencies and scripts
```

The project is optimized for Replit's infrastructure with full auto-scaling capabilities and seamless deployment workflow.