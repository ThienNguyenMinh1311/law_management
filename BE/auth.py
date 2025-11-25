# auth.py
from fastapi import APIRouter, HTTPException, Cookie, Depends, Request
from fastapi.responses import JSONResponse
from jose import jwt
from datetime import datetime, timedelta
from pydantic import BaseModel
import os
import certifi
from config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from users_db import connect_to_mongodb, verify_password

auth_router = APIRouter(prefix="/auth")

db = connect_to_mongodb()

class LoginRequest(BaseModel):
    username: str
    password: str

def authenticate_user(username: str, password: str):
    user = db["users"].find_one({"username": username})
    if not user:
        return None
    if not verify_password(password, user["hashed_password"]):
        return None
    return user

def create_access_token(data: dict, expires_delta: timedelta):
    to_encode = data.copy()
    expire = datetime.utcnow() + expires_delta
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(access_token: str = Cookie(None)):
    if not access_token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(access_token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        role = payload.get("role")
        if username is None or role is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        users_collection = db['users']
        user = users_collection.find_one({"username": username})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return {"username": username, "role": user["role"], "access": user.get("access", [])}
    except Exception:
        raise HTTPException(status_code=401, detail="Token expired or invalid")

@auth_router.post("/login")
async def login(request: LoginRequest):
    user = authenticate_user(request.username, request.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_access_token(
        {"sub": user["username"], "role": user["role"]},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )

    response = JSONResponse({
        "message": "Login successful",
        "username": user["username"],
        "role": user["role"]
    })

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )

    return response
