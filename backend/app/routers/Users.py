from fastapi import APIRouter,Depends
from app.models import UserRegister,UserCreate
from app.database import SessionDep

router = APIRouter()


@router.post("/register")
async def register(data: UserCreate, session: SessionDep):
    new_user = UserRegister(**data.model_dump())
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    return new_user

@router.get("/getUser/{user_id}")
async def get_user_detail(user_id: int, session: SessionDep):
    return session.get(UserRegister, user_id)
