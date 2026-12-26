# 3D Sudoku server (MySQL)

A small Node.js API between the 3D Sudoku embed (`sudoku.js`) and a MySQL or MariaDB database. It keeps player names, bcrypt-hashed PINs, one saved game per player and finishing times. It replaces the old Supabase setup for Sudoku only.

Files:

- `server.js` — the API (Node 18+). Creates the tables on start if they are missing.
- `sudoku-mysql.sql` — the same tables, if you prefer to create them yourself in phpMyAdmin.
- `.env.example` — the settings to fill in. Never commit a real `.env`: the repos are public.
- `package.json` — dependencies `mysql2` and `bcryptjs` (pure JavaScript, nothing to compile).

## Set up on Hostinger

1. **Make the database.** hPanel → Websites → your site → Databases → MySQL Databases. Create a database and a user, and note the database name, user name and password (Hostinger adds a prefix such as `u123456789_`).
2. **Zip this folder.** Zip `server.js`, `package.json`, `package-lock.json` and `sudoku-mysql.sql` (not `node_modules`, not `.env`).
3. **Add a Node.js app.** hPanel → Websites → Add Website → Node.js Apps → upload the zip. Node.js apps need a Business or Cloud plan.
   - Domain: pick a subdomain such as `api.yoursite.com`, or the temporary domain Hostinger offers. Don't pick your main site's domain: the Node.js flow wants a fresh slot for it.
   - Entry file: `server.js`. Start command: `npm start` if it asks.
4. **Add the environment variables** in the build settings (or later under Deployments → Settings). Hostinger may list them for you from the code:

   | Name | Value |
   |---|---|
   | `DB_HOST` | `127.0.0.1` (not `localhost`, which gives "Access denied" on Node 17+) |
   | `DB_PORT` | `3306` |
   | `DB_NAME` | your database name, with its prefix |
   | `DB_USER` | your database user, with its prefix |
   | `DB_PASSWORD` | the user's password |
   | `ALLOWED_ORIGINS` | your site(s), e.g. `https://yoursite.com,https://www.yoursite.com`, or `*` |

   Hostinger sets `PORT` itself; leave it out.
5. **Deploy, then check it.** Open the app's address in a browser. It should show `{"ok":true,"service":"spiderclimbs sudoku"}`. The app's log should say `Sudoku tables are ready`.
6. **Point the embed at it** with `data-api`:

   ```html
   <div data-spiderclimbs-sudoku data-api="https://api.yoursite.com/"></div>
   <script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/sudoku.js"></script>
   ```

   Without `data-api` the game still works, but only "Play without saving".

## Run anywhere else

```sh
npm install
cp .env.example .env    # fill it in
npm start               # or: npm run setup-db to only create the tables
```

## What the API does

`POST` JSON `{"fn": "...", "args": {...}}` to the server address; errors come back as status 400 with `{"message": "..."}`.

- `sudoku_login {p_name, p_pin}` → `{name, is_new, save, best}`. Unknown names are registered.
- `sudoku_save {p_name, p_pin, p_state}` → `null`. One save per player, at most 4,000 bytes.
- `sudoku_finish {p_name, p_pin, p_diff, p_seconds}` → best time for that level. Clears the save.

Names are 3–20 letters, numbers or `_`, compared without case. PINs are 4–6 digits and checked on every call; 5 wrong PINs lock the name for 10 minutes.

Players and times saved in the old Supabase tables are not copied over.
