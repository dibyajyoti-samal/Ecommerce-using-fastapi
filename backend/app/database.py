from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from typing import Annotated
from fastapi import Depends
MONGO_URL="mongodb://localhost:27017/"

client = AsyncMongoClient(MONGO_URL)
database: AsyncDatabase = client["Users_db"]
user_collection= database["users"]

async def get_db()-> AsyncDatabase:
    return database

DB_Session= Annotated[AsyncDatabase,Depends(get_db)]
