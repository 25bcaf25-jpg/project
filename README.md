# Local Marketplace Web App
This is a simple full-stack web application designed for a college mini-project. It allows users to register as buyers or sellers, and allows sellers to add their own products for buyers to browse.

## Tech Stack
- **Frontend**: React.js, HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (using Mongoose)

## How to run locally
1. Clone the project and install all dependencies:
   ```bash
   npm install
   cd client
   npm install
   cd ..
   ```
2. Create a `.env` file in the main folder (look at `.env.example`) and put your variables there.
3. Run the backend and frontend separately:
   - For backend: `npm run dev`
   - For frontend: `cd client` then `npm start`
4. Open `http://localhost:3000` in your browser.

## How to connect MongoDB
1. Create an account on MongoDB Atlas.
2. Build a new cluster and get your connection string.
3. Put the connection string in your `.env` file like this:
   `MONGO_URI=mongodb+srv://<username>:<password>@cluster0...`

## How to upload to GitHub
Run these commands in your terminal to push your project to GitHub:
```bash
git init
git add .
git commit -m "project"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL_HERE
git push -u origin main
```

## How to deploy on Vercel
1. Install vercel CLI globally if you don't have it:
   ```bash
   npm install -g vercel
   ```
2. Log into Vercel from terminal:
   ```bash
   vercel login
   ```
3. Run vercel to set up the project:
   ```bash
   vercel
   ```
   (Just press Enter for default options it asks you)
4. Add your environment variables (MONGO_URI, JWT_SECRET) in the Vercel dashboard.
5. Deploy it for real:
   ```bash
   vercel --prod
   ```
