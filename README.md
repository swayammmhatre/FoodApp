# GoodBites — Simple Food Ordering Demo

This is a tiny demo of a humanized food ordering system using HTML, CSS, JavaScript (frontend) and Node.js + Express + MongoDB (backend).

## Quick start (Windows PowerShell)

1. Install Node.js (>=16) and MongoDB, or use Atlas.
2. In PowerShell, run:

```powershell
cd "c:\Users\swaya\OneDrive\Desktop\foodApp"
npm install
# copy .env.example to .env and edit MONGODB_URI if needed
copy .env.example .env
# then start the server
npm run dev
# or for production
npm start
```

3. Open your browser at `http://localhost:3000`.

## Notes
- The menu is currently static in `server.js`. Orders are stored in MongoDB in the `orders` collection.
- This project is intentionally small and meant for learning or prototyping. Feel free to extend it (authentication, order tracking, admin panel).

