# Deployment Guide - Shott Marketing Campaign

Complete deployment guide for deploying the Shott Marketing Campaign application to DigitalOcean.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Server Setup](#server-setup)
3. [Environment Variables](#environment-variables)
4. [Code Deployment](#code-deployment)
5. [Application Setup](#application-setup)
6. [PM2 Process Management](#pm2-process-management)
7. [Nginx Configuration](#nginx-configuration)
8. [SSL Certificate Setup](#ssl-certificate-setup)
9. [DigitalOcean Environment Variables](#digitalocean-environment-variables)
10. [Maintenance Commands](#maintenance-commands)
11. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Software Requirements
- **Node.js**: Version 18 or higher
- **npm**: Version 8 or higher (comes with Node.js)
- **PM2**: Process manager for Node.js applications
- **Nginx**: Web server and reverse proxy
- **Git**: Version control system
- **SSH Access**: To your DigitalOcean droplet

### Server Requirements
- **DigitalOcean Droplet**: Ubuntu 20.04/22.04 LTS recommended
- **Minimum Specifications**:
  - 1 GB RAM (2 GB recommended)
  - 1 vCPU
  - 25 GB SSD storage

---

## Server Setup

### 1. Connect to Your DigitalOcean Server

```bash
ssh root@your_server_ip
# or
ssh root@your_droplet_hostname
```

### 2. Update System Packages

```bash
sudo apt update
sudo apt upgrade -y
```

### 3. Install Node.js and npm

```bash
# Install Node.js 18.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x or higher
npm --version   # Should show 8.x.x or higher
```

### 4. Install PM2 Globally

```bash
sudo npm install -g pm2

# Verify installation
pm2 --version
```

### 5. Install Nginx

```bash
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Verify Nginx is running
sudo systemctl status nginx
```

### 6. Install Git

```bash
sudo apt install -y git

# Configure Git (optional but recommended)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 7. Create Application Directory

```bash
# Create directory for your application
sudo mkdir -p /var/www/shott-marketing
sudo chown -R $USER:$USER /var/www/shott-marketing

# Navigate to the directory
cd /var/www/shott-marketing
```

---

## Environment Variables

### Complete .env File Template

Create a `.env` file in your project root with all environment variables:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=/api

# Node Environment
NODE_ENV=production
PORT=3000

# Database Configuration (if using database)
# DATABASE_URL=postgresql://user:password@localhost:5432/shott_marketing
# DATABASE_URL=mongodb://localhost:27017/shott_marketing

# SMS Gateway Configuration (if using SMS service)
# SMS_API_KEY=your_sms_api_key
# SMS_API_SECRET=your_sms_api_secret
# SMS_SENDER_ID=SHOTT

# Admin Configuration
# ADMIN_PASSWORD=your_secure_admin_password
# ADMIN_SECRET_KEY=your_jwt_secret_key

# Google Analytics Tracking IDs (Optional - can be environment variables)
# NEXT_PUBLIC_GA_ANDHERI=G-HZW2ZH6ZG5
# NEXT_PUBLIC_GA_NESCO=G-95HCHZ73WX
# NEXT_PUBLIC_GA_PUNE=G-K0CBD8V11D
# NEXT_PUBLIC_GA_HYDERABAD=G-3ESB8PLFBE

# Facebook Pixel ID (Optional - can be environment variable)
# NEXT_PUBLIC_FB_PIXEL_ID=8607873522664455

# Application URLs
# NEXT_PUBLIC_APP_URL=https://yourdomain.com
# NEXT_PUBLIC_REDIRECT_URL=https://shott.in

# Security
# JWT_SECRET=your_jwt_secret_key
# SESSION_SECRET=your_session_secret_key
```

### Environment Variables Explained

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | No | API base URL | `/api` |
| `NODE_ENV` | Yes | Environment mode | `production` |
| `PORT` | No | Server port | `3000` |
| `DATABASE_URL` | No* | Database connection string | - |
| `SMS_API_KEY` | No* | SMS gateway API key | - |
| `ADMIN_PASSWORD` | No* | Admin panel password | - |
| `NEXT_PUBLIC_APP_URL` | No | Full application URL | - |

*Required if using those features

---

## Code Deployment

### Option 1: Deploy from Git Repository (Recommended)

#### Step 1: Clone Repository

```bash
cd /var/www/shott-marketing

# Clone your repository
git clone https://github.com/yourusername/shott_marketing.git .

# Or if using SSH
git clone git@github.com:yourusername/shott_marketing.git .
```

#### Step 2: Install Dependencies

```bash
npm install --production
```

#### Step 3: Create Environment File

```bash
# Create .env file
nano .env

# Add all environment variables (see Environment Variables section above)
# Save and exit: Ctrl+X, then Y, then Enter
```

#### Step 4: Build the Application

```bash
npm run build
```

### Option 2: Deploy via SCP/RSYNC

#### From Your Local Machine

```bash
# Navigate to your project directory
cd /path/to/shott_marketing

# Exclude node_modules and other unnecessary files
rsync -avz --exclude 'node_modules' \
           --exclude '.next' \
           --exclude '.git' \
           --exclude '.env.local' \
           --exclude '.env.development' \
           ./ root@your_server_ip:/var/www/shott-marketing/

# SSH into server and install dependencies
ssh root@your_server_ip
cd /var/www/shott-marketing
npm install --production
```

### Option 3: Deploy via FTP/SFTP

1. Use FileZilla, WinSCP, or similar FTP client
2. Connect to your DigitalOcean server
3. Upload all files except:
   - `node_modules/`
   - `.next/`
   - `.git/`
   - `.env.local`
   - `.env.development`
4. SSH into server and run:
   ```bash
   cd /var/www/shott-marketing
   npm install --production
   ```

---

## Application Setup

### 1. Build the Application

```bash
cd /var/www/shott-marketing
npm run build
```

This will create the optimized production build in the `.next` directory.

### 2. Verify Build

```bash
# Check if .next directory exists
ls -la .next

# Check build output for errors
# Build should complete without errors
```

---

## PM2 Process Management

### 1. Start Application with PM2

```bash
cd /var/www/shott-marketing

# Start the application
pm2 start npm --name "shott-marketing" -- start

# Or use ecosystem file (recommended)
pm2 start ecosystem.config.js
```

### 2. Create PM2 Ecosystem File (Recommended)

Create `ecosystem.config.js` in your project root:

```javascript
module.exports = {
  apps: [{
    name: 'shott-marketing',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/shott-marketing',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/www/shott-marketing/logs/pm2-error.log',
    out_file: '/var/www/shott-marketing/logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    time: true
  }]
};
```

Create logs directory:
```bash
mkdir -p /var/www/shott-marketing/logs
```

Then start with:
```bash
pm2 start ecosystem.config.js
```

### 3. PM2 Management Commands

```bash
# Start application
pm2 start shott-marketing

# Stop application
pm2 stop shott-marketing

# Restart application
pm2 restart shott-marketing

# Reload application (zero-downtime)
pm2 reload shott-marketing

# Delete application from PM2
pm2 delete shott-marketing

# View application status
pm2 status

# View logs
pm2 logs shott-marketing

# View real-time logs
pm2 logs shott-marketing --lines 100

# Monitor application
pm2 monit

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
# Follow the instructions provided by the command
```

### 4. Configure PM2 to Start on Boot

```bash
# Generate startup script
pm2 startup

# Follow the command output, it will show something like:
# sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u your_username --hp /home/your_username

# Save current PM2 process list
pm2 save
```

---

## Nginx Configuration

### 1. Create Nginx Configuration File

```bash
sudo nano /etc/nginx/sites-available/shott-marketing
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Logging
    access_log /var/log/nginx/shott-marketing-access.log;
    error_log /var/log/nginx/shott-marketing-error.log;

    # Increase body size limit if needed
    client_max_body_size 10M;

    # Proxy settings
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static files caching (optional optimization)
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 200 60m;
        add_header Cache-Control "public, immutable";
    }
}
```

### 2. Enable the Site

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/shott-marketing /etc/nginx/sites-enabled/

# Remove default site (optional)
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx
```

### 3. Update Firewall Rules

```bash
# Allow HTTP and HTTPS
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable

# Check firewall status
sudo ufw status
```

---

## SSL Certificate Setup

### Using Let's Encrypt (Free SSL)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Certbot will automatically:
# 1. Obtain the certificate
# 2. Configure Nginx
# 3. Set up auto-renewal

# Test auto-renewal
sudo certbot renew --dry-run
```

### Manual SSL Configuration (If Needed)

After obtaining certificate, Nginx config should look like:

```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # ... rest of configuration ...
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## DigitalOcean Environment Variables

### Setting Environment Variables via DigitalOcean App Platform

If using DigitalOcean App Platform:

1. Go to DigitalOcean Dashboard
2. Navigate to your App
3. Go to **Settings** → **App-Level Environment Variables**
4. Add each variable:
   - Click **Edit**
   - Add variable name and value
   - Click **Save**

### Setting Environment Variables via Droplet

#### Method 1: Using .env File (Recommended for Single Server)

```bash
cd /var/www/shott-marketing
nano .env
# Add all environment variables
```

#### Method 2: Using System Environment Variables

```bash
# Edit profile
nano ~/.bashrc

# Add at the end:
export NODE_ENV=production
export PORT=3000
export DATABASE_URL=your_database_url
# ... other variables

# Reload profile
source ~/.bashrc
```

#### Method 3: Using PM2 Ecosystem File

Already covered in PM2 section above - environment variables can be set in `ecosystem.config.js`.

---

## Maintenance Commands

### Common Commands Reference

```bash
# Navigate to application directory
cd /var/www/shott-marketing

# Development commands
npm run dev          # Start development server (localhost only)
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint

# PM2 commands
pm2 start shott-marketing    # Start application
pm2 stop shott-marketing     # Stop application
pm2 restart shott-marketing  # Restart application
pm2 reload shott-marketing   # Reload (zero-downtime)
pm2 delete shott-marketing   # Remove from PM2
pm2 status                   # View status
pm2 logs shott-marketing     # View logs
pm2 logs shott-marketing --lines 100  # Last 100 lines
pm2 monit                    # Monitor resources
pm2 save                     # Save PM2 configuration
pm2 startup                  # Setup auto-start on boot

# Nginx commands
sudo systemctl start nginx      # Start Nginx
sudo systemctl stop nginx       # Stop Nginx
sudo systemctl restart nginx    # Restart Nginx
sudo systemctl reload nginx     # Reload configuration
sudo systemctl status nginx     # Check status
sudo nginx -t                   # Test configuration

# System commands
sudo systemctl status shott-marketing  # Check if service is running
sudo journalctl -u nginx -f     # Follow Nginx logs
sudo tail -f /var/log/nginx/shott-marketing-error.log  # Follow error logs

# Git commands (for updates)
git pull origin main            # Pull latest code
npm install --production        # Install new dependencies
npm run build                   # Rebuild application
pm2 restart shott-marketing     # Restart application
```

### Deployment Workflow

```bash
# 1. SSH into server
ssh root@your_server_ip

# 2. Navigate to application directory
cd /var/www/shott-marketing

# 3. Pull latest code
git pull origin main

# 4. Install/update dependencies
npm install --production

# 5. Build application
npm run build

# 6. Restart application
pm2 restart shott-marketing

# 7. Check logs
pm2 logs shott-marketing --lines 50
```

### Update Deployment Script

Create a deployment script `deploy.sh`:

```bash
#!/bin/bash

cd /var/www/shott-marketing

echo "Pulling latest code..."
git pull origin main

echo "Installing dependencies..."
npm install --production

echo "Building application..."
npm run build

echo "Restarting application..."
pm2 restart shott-marketing

echo "Deployment complete!"
pm2 status
```

Make it executable:
```bash
chmod +x deploy.sh
```

Run it:
```bash
./deploy.sh
```

---

## Troubleshooting

### Application Won't Start

```bash
# Check PM2 logs
pm2 logs shott-marketing

# Check if port 3000 is in use
sudo lsof -i :3000

# Check Node.js version
node --version

# Verify build exists
ls -la .next

# Try rebuilding
npm run build
```

### Nginx 502 Bad Gateway

```bash
# Check if application is running
pm2 status

# Check application logs
pm2 logs shott-marketing

# Test if application responds locally
curl http://localhost:3000

# Check Nginx error logs
sudo tail -f /var/log/nginx/shott-marketing-error.log

# Verify Nginx configuration
sudo nginx -t
```

### Port Already in Use

```bash
# Find process using port 3000
sudo lsof -i :3000

# Kill the process (replace PID with actual process ID)
sudo kill -9 PID

# Or change port in .env file
# PORT=3001
```

### Environment Variables Not Loading

```bash
# Check .env file exists
ls -la .env

# Verify .env file has correct format (no spaces around =)
cat .env

# Restart PM2 to reload environment
pm2 restart shott-marketing --update-env
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Memory Issues

```bash
# Check memory usage
free -h

# Check PM2 memory usage
pm2 monit

# Restart PM2 with memory limit
pm2 restart shott-marketing --max-memory-restart 500M
```

### Database Connection Issues

```bash
# Verify DATABASE_URL in .env
echo $DATABASE_URL

# Test database connection (if using PostgreSQL)
psql $DATABASE_URL

# Check database is running
sudo systemctl status postgresql
```

---

## Security Best Practices

### 1. Firewall Configuration

```bash
# Only allow necessary ports
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

### 2. Keep System Updated

```bash
# Update system regularly
sudo apt update
sudo apt upgrade -y
```

### 3. Secure SSH

```bash
# Disable root login (create new user)
# Edit SSH config
sudo nano /etc/ssh/sshd_config

# Set:
# PermitRootLogin no
# PasswordAuthentication no  # Use SSH keys only

# Restart SSH
sudo systemctl restart sshd
```

### 4. Regular Backups

```bash
# Backup application files
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/shott-marketing

# Backup database (if applicable)
# pg_dump $DATABASE_URL > backup-db-$(date +%Y%m%d).sql
```

---

## Monitoring

### PM2 Monitoring

```bash
# Real-time monitoring
pm2 monit

# Status overview
pm2 status

# Detailed info
pm2 info shott-marketing
```

### System Resources

```bash
# CPU and Memory usage
htop
# or
top

# Disk usage
df -h

# Log file sizes
du -sh /var/log/nginx/*
du -sh /var/www/shott-marketing/logs/*
```

---

## Additional Notes

### Next.js Production Optimizations

- The application automatically optimizes in production mode
- Static assets are served from `/_next/static`
- API routes run on the server
- Images are unoptimized (configured in `next.config.ts`)

### Performance Tips

1. Enable Nginx caching for static assets
2. Use CDN for static files (optional)
3. Monitor PM2 memory usage
4. Set up log rotation
5. Use database connection pooling (if applicable)

### Log Rotation

Create logrotate configuration:

```bash
sudo nano /etc/logrotate.d/shott-marketing
```

Add:
```
/var/www/shott-marketing/logs/*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

---

## Quick Reference

### Complete Deployment from Scratch

```bash
# 1. Server setup
ssh root@your_server_ip
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs nginx git
sudo npm install -g pm2

# 2. Application setup
sudo mkdir -p /var/www/shott-marketing
sudo chown -R $USER:$USER /var/www/shott-marketing
cd /var/www/shott-marketing
git clone your_repo_url .
npm install --production

# 3. Environment setup
nano .env  # Add all environment variables
npm run build

# 4. PM2 setup
pm2 start npm --name "shott-marketing" -- start
pm2 startup
pm2 save

# 5. Nginx setup
sudo nano /etc/nginx/sites-available/shott-marketing  # Add config
sudo ln -s /etc/nginx/sites-available/shott-marketing /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# 6. SSL setup
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### Update Existing Deployment

```bash
cd /var/www/shott-marketing
git pull origin main
npm install --production
npm run build
pm2 restart shott-marketing
pm2 logs shott-marketing --lines 50
```

---

## Support

For issues or questions:
1. Check PM2 logs: `pm2 logs shott-marketing`
2. Check Nginx logs: `sudo tail -f /var/log/nginx/shott-marketing-error.log`
3. Verify environment variables: `cat .env`
4. Check application status: `pm2 status`

---

**Last Updated**: $(date)
**Application Version**: Check `package.json`
**Node.js Version**: `node --version`
**PM2 Version**: `pm2 --version`

