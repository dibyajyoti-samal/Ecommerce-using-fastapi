from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from .database import creat_db_and_table
from app.routers import Users

@asynccontextmanager
async def lifespan(app:lifespan):
    print("Start")
    await creat_db_and_table()
    yield
    print("Stop")

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # tighten for production
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(Users.router,prefix="/User",tags=["UsersAPI"])

    

