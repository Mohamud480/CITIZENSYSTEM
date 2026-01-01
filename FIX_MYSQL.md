# Fix MySQL Startup Error in XAMPP

## Problem
MySQL is shutting down unexpectedly with error: "MySQL shutdown unexpectedly"

## Common Causes & Solutions

### Solution 1: Port 3306 is Already in Use (Most Common)

**Check if port is in use:**
1. Open Command Prompt as Administrator
2. Run: `netstat -ano | findstr :3306`
3. If you see output, port 3306 is already in use

**Fix:**
1. Open XAMPP Control Panel
2. Click "Config" next to MySQL
3. Select "my.ini"
4. Find: `port=3306`
5. Change to: `port=3307` (or another free port)
6. Save and restart MySQL

**OR** Stop the service using port 3306:
1. Open Services (Win+R → `services.msc`)
2. Find "MySQL" or "MySQL80" service
3. Right-click → Stop
4. Set to "Manual" startup
5. Try starting MySQL in XAMPP again

### Solution 2: Check MySQL Error Log

1. In XAMPP Control Panel, click "Logs" button next to MySQL
2. Check the error log for specific error messages
3. Common errors:
   - Port already in use
   - Data directory locked
   - Permission issues

### Solution 3: Reset MySQL Data Directory

**WARNING:** This will delete all databases!

1. Stop MySQL in XAMPP
2. Backup `C:\xampp\mysql\data\` folder (if you have important data)
3. Delete contents of `C:\xampp\mysql\data\` (keep the folder, delete files inside)
4. Copy `C:\xampp\mysql\backup\*` to `C:\xampp\mysql\data\`
5. Start MySQL

### Solution 4: Run as Administrator

1. Right-click XAMPP Control Panel
2. Select "Run as administrator"
3. Try starting MySQL

### Solution 5: Check Windows Services

1. Open Services (Win+R → `services.msc`)
2. Look for MySQL services
3. If any MySQL service is running, stop it
4. Set startup type to "Manual"
5. Try starting MySQL in XAMPP

### Solution 6: Reinstall MySQL in XAMPP

1. Stop MySQL
2. Delete `C:\xampp\mysql\data\` folder contents
3. Re-run XAMPP installer (repair option)
4. Or manually reinstall MySQL component

---

## Quick Test After Fix

1. **Start MySQL** in XAMPP Control Panel
2. **Open phpMyAdmin:** `http://localhost/phpmyadmin`
3. **Should see:** phpMyAdmin interface (not error)

---

## If MySQL Still Won't Start

1. **Check error log:**
   - XAMPP Control Panel → Logs button
   - Look for specific error messages

2. **Check Windows Event Viewer:**
   - Win+R → `eventvwr.msc`
   - Windows Logs → Application
   - Look for MySQL errors

3. **Common fixes:**
   - Change MySQL port (3306 → 3307)
   - Stop conflicting MySQL services
   - Run XAMPP as Administrator
   - Check disk space (MySQL needs free space)

---

## After MySQL is Running

1. **Create database** in phpMyAdmin (if not already created)
2. **Import schema:** `C:\xampp\htdocs\citizenapp\api\database\schema.sql`
3. **Test login** again

