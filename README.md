# Bách Hóa Xanh POS

The GitHub Pages site is a static frontend. The Node.js API and MySQL database run separately on Railway; GitHub Pages cannot host a Node server or MySQL database.

## Deploy the API on Railway

1. Create a Railway project with a MySQL service and deploy this repository as a Node.js service. The service uses `npm start` and exposes `/health` for its health check.
2. In the Node service variables, add MySQL variables referencing the MySQL service:
   - `MYSQLHOST`
   - `MYSQLPORT`
   - `MYSQLDATABASE`
   - `MYSQLUSER`
   - `MYSQLPASSWORD`
3. Generate a random secret locally with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` and set the result as `JWT_SECRET` in Railway. Do not put this secret in GitHub or `api-config.js`.
4. Set `FRONTEND_ORIGINS` to the exact GitHub Pages origin, for example `https://YOUR-GITHUB-USERNAME.github.io`. Do not include the repository path or a trailing slash.
5. Generate a public domain for the Node service. After deployment, open `https://YOUR-RAILWAY-DOMAIN/health`; a healthy API returns `{"success":true,"status":"ok"}`.

## Initialize MySQL

The setup command is for a new, empty Railway database only. Run these commands in the Node service shell or another Railway-connected terminal:

```text
npm run db:schema
npm run db:create-admin
```

The schema command checks that the selected database has no tables and asks for confirmation before creating the tables and lookup data. The admin command prompts for a username, name, phone, and a password that is hidden while typing. It only creates an administrator when `TAI_KHOAN` is empty.

These commands create a fresh database; they do not copy any existing WAMP employees, products, customers, or invoices. Do not transfer real customer or employee data to a cloud database unless you have permission to do so. Never paste database passwords or the JWT secret into chat or commit them to the repository.

If you already imported the data and accounts, skip both initialization commands and use an existing active administrator account.

## Connect GitHub Pages to Railway

After Railway gives the API a public domain, edit `assets/js/api-config.js` and set the base URL without `/api`, for example:

```js
window.BHX_API_BASE_URL = 'https://your-service.up.railway.app';
```

Commit and push that public URL change to GitHub. It is an endpoint, not a secret. GitHub Pages will then send login, employee, inventory, customer, promotion, invoice, and report requests to the Railway API and MySQL database.

When the URL is empty, the Pages site remains in static demo mode. That mode cannot create or authenticate MySQL employee accounts.

## Local API development

1. Copy `.env.example` to `.env` and set the connection variables for a development database and a private random `JWT_SECRET`.
2. Set `window.BHX_API_BASE_URL` in `assets/js/api-config.js` to `http://localhost:3001`.
3. Install dependencies with `npm install`.
4. Run `npm start` to start the API on port 3001.
5. Serve the repository root over HTTP on port 3000 (for example, `python -m http.server 3000`) and open `http://localhost:3000/index.html`.
6. Run `npm test` for the authentication token tests.
