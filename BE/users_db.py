# users_db.py
from passlib.context import CryptContext
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, DuplicateKeyError
from config import MONGODB_URI
import certifi

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_hashed(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def connect_to_mongodb():
    try:
        client = MongoClient(
            MONGODB_URI,
            serverSelectionTimeoutMS=5000,
            tls=True,
            tlsCAFile=certifi.where()
        )
        client.admin.command("ping")
        return client["mydatabase"]
    except Exception as e:
        raise Exception(f"MongoDB error: {e}")
