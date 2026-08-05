# FocusFlow AI - Deployment & Production Guide

## 🚀 Deployment Platforms

### Option 1: Vercel (Recommended)

Vercel is optimized for Next.js and offers:
- Automatic deployments on Git push
- Easy environment variable management
- Serverless functions (our API routes)
- Global edge network
- Generous free tier

#### Step-by-Step:

1. **Prepare Repository**
   ```bash
   git add .
   git commit -m "Ready for production"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub account
   - Click "New Project"
   - Select your repository
   - Framework preset: "Next.js"
   - Root directory: "./"

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Set Environment Variables**
   - In Vercel dashboard: Settings → Environment Variables
   - Add these variables:
     ```
     GEMINI_API_KEY=your_api_key_here
     NEXTAUTH_URL=https://your-domain.vercel.app
     NEXTAUTH_SECRET=generate_with: openssl rand -base64 32
     ```

5. **Deploy**
   - Click "Deploy"
   - Watch logs in real-time
   - Deployment takes ~3-5 minutes
   - Get your live URL

6. **Configure Custom Domain** (Optional)
   - Settings → Domains
   - Add your custom domain
   - Follow DNS configuration steps

### Option 2: Railway

Railway is straightforward for any Node.js app:

1. **Connect GitHub Repository**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose your repository

2. **Configure Environment**
   - Railway automatically detects Next.js
   - Project → Variables
   - Add `GEMINI_API_KEY`

3. **Deploy**
   - Railway deploys automatically
   - Provides free database options

### Option 3: Docker + Any Cloud Provider

#### Build Docker Image

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application
COPY . .

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Start application
CMD ["npm", "start"]
```

#### Build and Run Locally

```bash
# Build image
docker build -t focusflow-ai:latest .

# Run container
docker run -p 3000:3000 \
  -e GEMINI_API_KEY=your_key \
  -e NEXTAUTH_URL=http://localhost:3000 \
  -e NEXTAUTH_SECRET=your_secret \
  focusflow-ai:latest
```

#### Deploy to Cloud Providers

**AWS ECS:**
```bash
# Push to ECR
aws ecr get-login-password | docker login --username AWS --password-stdin $AWS_ACCOUNT.dkr.ecr.$REGION.amazonaws.com
docker tag focusflow-ai:latest $AWS_ACCOUNT.dkr.ecr.$REGION.amazonaws.com/focusflow-ai:latest
docker push $AWS_ACCOUNT.dkr.ecr.$REGION.amazonaws.com/focusflow-ai:latest

# Create ECS service with that image
```

**Google Cloud Run:**
```bash
# Build and deploy in one command
gcloud run deploy focusflow-ai \
  --source . \
  --platform managed \
  --region us-central1 \
  --set-env-vars GEMINI_API_KEY=your_key
```

**DigitalOcean App Platform:**
- Connect GitHub repository
- Select Dockerfile
- Set environment variables
- Deploy

---

## 🔐 Security Checklist

### Environment Variables
- [ ] `GEMINI_API_KEY` never in code
- [ ] `.env.local` in `.gitignore`
- [ ] `.env` file never committed
- [ ] Secrets managed in deployment platform

### API Security
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] HTTPS only (enabled by default on Vercel)
- [ ] CORS configured properly
- [ ] No console.log() for sensitive data

### Database (if using MongoDB)
- [ ] Connection string in environment variable
- [ ] Database authentication enabled
- [ ] IP whitelist configured
- [ ] Automatic backups enabled

### Code Security
- [ ] Dependency vulnerabilities checked
  ```bash
  npm audit
  npm audit fix
  ```
- [ ] No hardcoded credentials
- [ ] Password hashing if using auth
- [ ] HTTPS redirects
- [ ] Content Security Policy headers

### Deployment Security
- [ ] Run security audit
  ```bash
  npm audit --production
  ```
- [ ] Enable branch protection on GitHub
- [ ] Require code review before deploy
- [ ] Monitor deployment logs
- [ ] Set up error tracking (Sentry)

---

## 📈 Performance Optimization

### Image Optimization
```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={800}
  height={600}
  quality={80}
  priority={false} // Lazy load by default
/>
```

### Bundle Analysis
```bash
npm install --save-dev @next/bundle-analyzer

# Create next.config.js enhancement
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({})

# Run analysis
ANALYZE=true npm run build
```

### Code Splitting
- Next.js does this automatically
- Keep components modular
- Use dynamic imports for heavy components:
  ```typescript
  const HeavyComponent = dynamic(() => import('./Heavy'), {
    loading: () => <Skeleton />
  })
  ```

### Caching Strategy
```typescript
// app/layout.tsx
export const revalidate = 3600; // ISR - revalidate every hour

// For static pages
export const revalidate = false; // Never revalidate
```

---

## 📊 Monitoring & Analytics

### Error Tracking

**Option 1: Sentry**
```bash
npm install @sentry/nextjs
```

```typescript
// next.config.js
const withSentryConfig = require("@sentry/nextjs/withSentryConfig");

module.exports = withSentryConfig({
  org: "your-org",
  project: "focusflow",
}, {
  silent: false,
});
```

### Application Monitoring
- Vercel Analytics (built-in on Vercel)
- Google Analytics
- Custom logging to database

### API Monitoring
```typescript
// Middleware for request logging
export function middleware(request: NextRequest) {
  console.log(`${request.method} ${request.nextUrl.pathname}`);
  return NextResponse.next();
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Type Check
        run: npm run type-check
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 📝 Database Migration (When Ready)

### Switch from localStorage to MongoDB

1. **Set up MongoDB Atlas**
   - Create free cluster at [mongodb.com](https://mongodb.com)
   - Create database user
   - Add IP whitelist
   - Get connection string

2. **Install MongoDB Driver**
   ```bash
   npm install mongodb
   ```

3. **Create Connection**
   ```typescript
   // lib/db/mongodb.ts
   import { MongoClient } from 'mongodb';

   const uri = process.env.MONGODB_URI!;
   let client: MongoClient;
   let db: any;

   export async function connectDB() {
     if (db) return db;
     
     client = new MongoClient(uri);
     await client.connect();
     db = client.db('focusflow');
     return db;
   }
   ```

4. **Create Database Models**
   ```typescript
   // Replace localStorage calls with:
   const db = await connectDB();
   
   // Create indexes
   await db.collection('users').createIndex({ email: 1 });
   await db.collection('tasks').createIndex({ userId: 1, createdAt: -1 });
   
   // Insert/Query operations
   ```

5. **Update API Routes**
   Replace localStorage operations with database calls

---

## 🚨 Production Incident Response

### Monitoring Alerts
Set up alerts for:
- High error rate
- API latency spikes
- Failed deployments
- Low disk space

### Rollback Plan
```bash
# On Vercel: Simply redeploy previous version
vercel rollback

# Or manually revert Git
git revert <commit-hash>
git push origin main
```

### Communication
- Maintain status page
- Notify users of outages
- Post-incident review
- Implement fixes

---

## 📋 Pre-Launch Checklist

### Functionality
- [ ] Landing page responsive and complete
- [ ] Authentication flow works
- [ ] Task creation and breakdown work
- [ ] Focus Mode fully functional
- [ ] I'm Stuck adaptation works
- [ ] Fallback planner works without API
- [ ] Completion flow works
- [ ] All links functional

### Performance
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 2s
- [ ] Total Blocking Time < 100ms
- [ ] Cumulative Layout Shift < 0.1

### Security
- [ ] All secrets in environment variables
- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] No vulnerable dependencies
- [ ] Input validation implemented
- [ ] Rate limiting configured

### SEO & Metadata
- [ ] Meta tags present
- [ ] Open Graph configured
- [ ] Robots.txt configured
- [ ] Sitemap.xml generated
- [ ] Favicon present

### Accessibility
- [ ] WCAG AA compliance
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] Focus states visible

### Monitoring
- [ ] Error tracking enabled
- [ ] Analytics configured
- [ ] Logging in place
- [ ] Alerts configured
- [ ] Uptime monitoring

---

## 🎯 Post-Launch

### First 24 Hours
- Monitor error logs constantly
- Watch for performance issues
- Respond to user feedback immediately
- Have rollback plan ready

### First Week
- Analyze usage patterns
- Check for bugs
- Optimize based on data
- Communicate with users

### First Month
- Gather feedback
- Plan improvements
- Scale as needed
- Document lessons learned

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Deployment:** https://nextjs.org/docs/deployment
- **MongoDB Atlas:** https://docs.atlas.mongodb.com/
- **Google Cloud Run:** https://cloud.google.com/run/docs

---

**Deployment is not the end—it's the beginning of supporting users!**
