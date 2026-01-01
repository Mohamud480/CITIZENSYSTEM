# Fix CORS "Access-Control-Allow-Origin" Missing Header

## Problem
CORS headers are not being sent in the response, even though the preflight returns 200.

## Solution Steps

### Step 1: Check if mod_headers is Enabled

1. Open: `C:\xampp\apache\conf\httpd.conf`
2. Search for: `LoadModule headers_module`
3. Make sure the line is **NOT** commented (no `#` at the start)
4. If it's commented, remove the `#`:
   ```
   LoadModule headers_module modules/mod_headers.so
   ```
5. **Restart Apache**

### Step 2: Test CORS Endpoint

Open in browser:
```
http://localhost/citizenapp/api/test_cors.php
```

**Expected:** Should show JSON with `{"success":true,"message":"CORS is working!"}`

### Step 3: Check Apache Modules

Open in browser:
```
http://localhost/citizenapp/api/check_modules.php
```

**Check if mod_headers shows as ENABLED**

### Step 4: Verify .htaccess is Working

The `.htaccess` file should be at:
`C:\xampp\htdocs\citizenapp\api\.htaccess`

Make sure it contains:
```apache
<IfModule mod_headers.c>
    Header always set Access-Control-Allow-Origin "http://localhost:5173"
    Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
    Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Requested-With"
    Header always set Access-Control-Allow-Credentials "true"
    Header always set Access-Control-Max-Age "3600"
</IfModule>
```

### Step 5: Restart Apache

**CRITICAL:** After any changes, restart Apache:
1. XAMPP Control Panel
2. Stop Apache
3. Start Apache

---

## Alternative: Disable .htaccess and Use PHP Only

If mod_headers isn't working, we can rely on PHP headers only. The login.php file already has CORS headers set at the top.

---

## Test After Fix

1. **Test CORS:**
   ```
   http://localhost/citizenapp/api/test_cors.php
   ```

2. **Test Login:**
   - Go to: `http://localhost:5173/login`
   - Username: `admin`
   - Password: `admin123`
   - Should work!

---

## Quick Fix if mod_headers Not Available

If you can't enable mod_headers, the PHP headers in login.php should work. Make sure:
1. No output before `header()` calls
2. Headers are set before any `require_once` or `include`
3. OPTIONS request exits immediately

The updated login.php file already does this!

