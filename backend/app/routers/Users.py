from fastapi import APIRouter,Depends
from typing import Annotated
from app.models import UserCreate
from app.database import DB_Session,user_collection
router = APIRouter()


@router.post("/register")
async def register(data: UserCreate, session:DB_Session):
   user_data = data.model_dump()
   result = await user_collection.insert_one(user_data)
   return {
       "Message":"User created",
       "User_id": str(result.inserted_id)
   }

