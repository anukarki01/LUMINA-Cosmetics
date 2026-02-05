---
description: Steps to run the cosmetic website locally
---

# How to Run the Project

Since you are using **Windows PowerShell**, here are the exact steps to get both the frontend and backend running.

## 1. Prerequisites
- **Node.js**: (Installed)
- **Python**: (Installed)

## 2. Running the Backend (Flask)
The backend manages the products, users, and database.

1. Open a terminal.
2. Navigate to the server directory:
   ```powershell
   cd c:\Users\Dell\Downloads\web\server
   ```
3. Activate the virtual environment:
   ```powershell
   .\venv\Scripts\activate
   ```
4. Start the Flask server:
   ```powershell
   python app.py
   ```
   > [!NOTE]
   > The backend will run on `http://127.0.0.1:5000`

## 3. Running the Frontend (Next.js)
The frontend is the visual "LUMINA" website.

1. Open a **second** terminal.
2. Navigate to the client directory:
   ```powershell
   cd c:\Users\Dell\Downloads\web\client
   ```
3. (Optional) Install dependencies if not already done:
   ```powershell
   npm install
   ```
4. Start the development server:
   ```powershell
   npm run dev
   ```
   > [!NOTE]
   > The website will be available at `http://localhost:3000`

## Troubleshooting PowerShell "&&" Error
On Windows PowerShell, use `;` instead of `&&`.
- **Incorrect**: `cd client && npm run dev`
- **Correct**: `cd client; npm run dev`
