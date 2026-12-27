# Calculator (React + Flask)

## Backend (terminal 1)
    cd backend
    pip install -r requirements.txt
    python app.py

## Frontend (terminal 2, needs Node.js)
    npm create vite@latest calc-ui -- --template react

If it starts the dev server by itself, stop it with Ctrl+C.
Copy frontend/src/App.jsx and App.css into calc-ui/src/ (replace existing files).
In calc-ui/src/main.jsx, delete the line: import './index.css'

    cd calc-ui
    npm install
    npm run dev

Open the URL it prints (usually http://localhost:5173).

## Test cases
| Input  | Output                             |
|--------|------------------------------------|
| 8 / 2  | 4                                  |
| 5 / 0  | Cannot divide by zero.             |
| 3 - 7  | Negative results are not allowed.  |
| abc + 1| Enter valid numbers in both fields.|
