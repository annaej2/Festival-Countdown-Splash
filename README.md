# Music Festival Splash Page

This is a fullstack web application consisting of a React frontend and a Node.js/Express backend. However, if you simply want to deploy the frontend as a static site to a standard web server (like Apache or Nginx running PHP), you can easily build it and upload the static files.

## Prerequisites for Local Development
- Node.js (v20 or higher)
- npm (Node Package Manager)

## Step-by-Step Local Build Instructions for Static/PHP Deployment

1. **Install Dependencies**
   Navigate to the root of the project and install all required Node.js dependencies:
   ```bash
   npm install
   ```

2. **Build the Static Assets**
   Run the Vite build command. This compiles your React code, CSS, and assets into static, optimized files suitable for any web server.
   ```bash
   npm run build
   ```
   *Note: This command will generate a `dist/public` folder containing all your production-ready static assets (HTML, CSS, JS, images).*

3. **Deploying to a PHP Web Server**
   Since the output in `dist/public` is entirely static (HTML, CSS, JS), you don't actually need Node.js on your production server.
   
   - Connect to your web server (via FTP, SFTP, SSH, or a control panel file manager).
   - Locate your web server's public document root (usually `public_html`, `www`, or `htdocs`).
   - Copy **all the contents** of the newly created `dist/public` folder (not the folder itself, but everything inside it, including `index.html`) into your web server's public document root.
   - If your server uses PHP, it will natively serve the `index.html` file as the default document. If you have custom routing, you may want to configure an `.htaccess` (for Apache) or Nginx config to fallback to `index.html` for single-page app routing.

   *Example Apache `.htaccess` for routing (place in your public document root):*
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

## Note About the Backend
If your deployment uses a basic PHP server without Node.js, the `/api/signups` email collection endpoint will not work because the backend is written in Node.js/Express. 

To handle form submissions on a purely PHP server, you would need to write a simple `signup.php` script and update the frontend React code to POST to that PHP script instead of the Node.js `/api/signups` endpoint.
