# Static Site Deployment to EC2

This project contains a static website (HTML, CSS, JavaScript) and a deployment script to transfer files to an AWS EC2 instance running Nginx.

## 📁 Project Structure

```
serverStaticSiteDeploy/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── deploy.ssh          # Deployment script
└── README.md           # This file
```

## 🚀 Deployment Process

### Prerequisites

1. **AWS EC2 Instance** running with Nginx installed
2. **SSH Key** (`nginx.pem`) stored in `~/.ssh/` directory
3. **Proper permissions** on the SSH key (400)
4. **rsync** installed on your local machine

### Using the Deployment Script

The `deploy.ssh` script automates the file transfer process using `rsync` over SSH.

#### Configuration Variables

Edit these variables in `deploy.ssh` to match your setup:

```bash
KEY_PATH="$HOME/.ssh/nginx.pem"    # Path to your SSH private key
REMOTE_USER="ec2-user"              # EC2 username (ec2-user for Amazon Linux)
REMOTE_HOST="54.92.212.13"          # Your EC2 public IP address
REMOTE_DEST="/var/www/html/"        # Nginx web root directory
LOCAL_DIST="./*"                    # Local files to deploy (all files in current dir)
```

#### Running the Deployment

1. Make the script executable (first time only):

   ```bash
   chmod +x deploy.ssh
   ```

2. Run the deployment:
   ```bash
   ./deploy.ssh
   ```

#### What the Script Does

1. **Sets permissions** on the SSH key to 400 (required by SSH)
2. **Uses rsync** to transfer files efficiently:
   - `-a`: Archive mode (preserves permissions, timestamps)
   - `-v`: Verbose output
   - `-z`: Compress data during transfer
   - `--delete`: Remove files on remote that don't exist locally
3. **Checks deployment status** and reports success or failure

### Manual Deployment (Alternative)

If you prefer to deploy manually:

```bash
# Set key permissions
chmod 400 ~/.ssh/nginx.pem

# Transfer files
rsync -avz --delete -e "ssh -i ~/.ssh/nginx.pem" ./* ec2-user@54.92.212.13:/var/www/html/
```

## ⚙️ Nginx Configuration

### Changing the Server Root Directory

If you want to serve files from a different directory than `/var/www/html/`, follow these steps:

#### 1. SSH into Your EC2 Instance

```bash
ssh -i ~/.ssh/nginx.pem ec2-user@54.92.212.13
```

#### 2. Locate the Nginx Configuration File

The main configuration file is typically located at:

```bash
/etc/nginx/nginx.conf
```

For site-specific configurations:

```bash
/etc/nginx/conf.d/default.conf
```

#### 3. Edit the Configuration

```bash
sudo nano /etc/nginx/nginx.conf
```

Or for the default site:

```bash
sudo nano /etc/nginx/conf.d/default.conf
```

#### 4. Update the Root Directory

Find the `server` block and modify the `root` directive:

```nginx
server {
    listen       80;
    listen       [::]:80;
    server_name  _;

    # Change this line to your desired directory
    root         /var/www/html;

    # Or use a custom path like:
    # root         /home/ec2-user/mywebsite;

    location / {
        index index.html index.htm;
        try_files $uri $uri/ =404;
    }
}
```

#### 5. Create the New Directory (if needed)

```bash
sudo mkdir -p /your/new/path
sudo chown -R nginx:nginx /your/new/path
sudo chmod -R 755 /your/new/path
```

#### 6. Test the Configuration

Before restarting Nginx, test the configuration for syntax errors:

```bash
sudo nginx -t
```

You should see:

```
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

#### 7. Restart Nginx

```bash
sudo systemctl restart nginx
```

Or reload without downtime:

```bash
sudo systemctl reload nginx
```

#### 8. Update the Deployment Script

Don't forget to update `REMOTE_DEST` in `deploy.ssh` to match your new root directory:

```bash
REMOTE_DEST="/your/new/path/"
```

### Verify Nginx Status

Check if Nginx is running:

```bash
sudo systemctl status nginx
```

View Nginx error logs:

```bash
sudo tail -f /var/log/nginx/error.log
```

View Nginx access logs:

```bash
sudo tail -f /var/log/nginx/access.log
```

## 🔒 Security Best Practices

1. **SSH Key Permissions**: Always keep your `.pem` file with 400 permissions

   ```bash
   chmod 400 ~/.ssh/nginx.pem
   ```

2. **Security Groups**: Ensure your EC2 security group allows:
   - Port 22 (SSH) from your IP
   - Port 80 (HTTP) from anywhere (0.0.0.0/0)
   - Port 443 (HTTPS) if using SSL

3. **File Permissions**: Web files should be readable by Nginx:
   ```bash
   sudo chown -R nginx:nginx /var/www/html
   sudo chmod -R 755 /var/www/html
   ```

## 🛠️ Troubleshooting

### Deployment Fails

- **Check SSH key path**: Ensure `~/.ssh/nginx.pem` exists
- **Verify EC2 IP**: Confirm the IP address is correct
- **Test SSH connection**:
  ```bash
  ssh -i ~/.ssh/nginx.pem ec2-user@54.92.212.13
  ```

### Website Not Loading

- **Check Nginx status**: `sudo systemctl status nginx`
- **Verify file permissions**: Files should be readable (644 for files, 755 for directories)
- **Check Nginx logs**: `sudo tail -f /var/log/nginx/error.log`
- **Verify root directory**: Ensure files are in the correct directory

### Permission Denied Errors

```bash
# On EC2 instance
sudo chown -R nginx:nginx /var/www/html
sudo chmod -R 755 /var/www/html
```

## 📝 Quick Reference Commands

```bash
# Deploy website
./deploy.ssh

# SSH into EC2
ssh -i ~/.ssh/nginx.pem ec2-user@54.92.212.13

# Restart Nginx
sudo systemctl restart nginx

# Check Nginx status
sudo systemctl status nginx

# View error logs
sudo tail -f /var/log/nginx/error.log

# Test Nginx config
sudo nginx -t
```

## 📄 License

This project is open source and available for personal and commercial use.
