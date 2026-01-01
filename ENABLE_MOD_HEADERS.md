# Enable mod_headers in Apache

## Problem
CORS headers are not being sent because `mod_headers` might not be enabled.

## Solution

### Step 1: Enable mod_headers Module

1. **Open Apache config file:**
   - Path: `C:\xampp\apache\conf\httpd.conf`
   - Or: `C:\xampp\apache\conf\extra\httpd-xampp.conf`

2. **Search for:**
   ```
   LoadModule headers_module
   ```

3. **If you find it with a `#` (commented), remove the `#`:**
   ```apache
   # Change this:
   #LoadModule headers_module modules/mod_headers.so
   
   # To this:
   LoadModule headers_module modules/mod_headers.so
   ```

4. **If you don't find it, add this line:**
   ```apache
   LoadModule headers_module modules/mod_headers.so
   ```
   (Add it near other LoadModule lines)

5. **Save the file**

6. **Restart Apache:**
   - XAMPP Control Panel
   - Stop Apache
   - Start Apache

### Step 2: Verify Module is Enabled

Open in browser:
```
http://localhost/citizenapp/api/check_modules.php
```

Should show: `mod_headers: ENABLED`

### Step 3: Test CORS

Open in browser:
```
http://localhost/citizenapp/api/test_cors.php
```

Should show JSON response.

### Step 4: Try Login Again

After enabling mod_headers and restarting Apache, try logging in:
- Go to: `http://localhost:5173/login`
- Username: `admin`
- Password: `admin123`

---

## Alternative: If mod_headers Can't Be Enabled

The PHP headers in `login.php` should still work. The issue might be that headers are being sent after output starts.

**Make sure:**
1. No whitespace before `<?php` in login.php
2. No echo/print before header() calls
3. Headers are set before any includes

The current login.php file already does this correctly!

