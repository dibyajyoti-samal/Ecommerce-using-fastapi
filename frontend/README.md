# Haat – React frontend for Ecommerce-using-fastapi

Put this folder next to `backend/`:

```
Ecommerce-using-fastapi/
├── backend/
├── frontend/      <- this project
└── requirements.txt
```

## Run
```bash
# 1. backend (from the backend/ folder)
uvicorn app.main:app --reload        # http://127.0.0.1:8000

# 2. frontend (from the frontend/ folder)
npm install
npm run dev                          # http://localhost:5173
```
Vite proxies `/User` and `/Product` to FastAPI, so no CORS setup is needed in dev.

## Screens -> API
| Screen    | Route       | Backend call                    |
|-----------|-------------|---------------------------------|
| Shop      | `/`         | `GET /Product/` (sample data until it exists) |
| Register  | `/register` | `POST /User/register`           |
| Profile   | `/profile`  | `GET /User/getUser/{id}`        |
| Cart      | `/cart`     | local only (no orders API yet)  |

All API calls are in `src/api.js`.

## Backend fixes needed first
1. `main.py`: `async def lifespan(app: FastAPI)` (currently `app:lifespan` crashes on startup).
2. `models.py`: `/User/register` takes `User`, which has no password, but `UserRegister` requires one.
   Add a request model with `password` + `conpassword`, check they match, **hash the password**
   (passlib/bcrypt) and don't store `conpassword`.
3. `Users.py`: `session.get(User, id)` -> `session.get(UserRegister, id)`, and return a response model
   without the password.
4. For production (not dev), add `CORSMiddleware` in `main.py` and set `VITE_API_BASE`.
5. When you build `GET /Product/`, return `id, name, category, price` (+ optional `image_url`);
   the shop picks it up automatically.
