from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from .database import client
from app.routers import Users

@asynccontextmanager
async def lifespan(app: FastAPI):

    await client.admin.command("ping")
    print("MongoDB connected!")

    yield

    await client.close()
    print("MongoDB disconnected!")

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # tighten for production
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/health",tags=["Health"])
async def get_health_check():
    return {
        "Message":"API is Running"
    }

app.include_router(Users.router,prefix="/User",tags=["UsersAPI"])

    

