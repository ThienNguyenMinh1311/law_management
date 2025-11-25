from fastapi import APIRouter, Depends, HTTPException
from auth import get_current_user

dashboard_router = APIRouter()

# Route cho admin
@dashboard_router.get("/admin/dashboard")
async def admin_dashboard(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Access denied: Admin only.")
    # Trả JSON thay vì HTML
    return {
        "message": "Welcome to admin dashboard",
        "username": current_user["username"],
        "role": current_user["role"],
        "data": {}  # bạn có thể thêm dữ liệu admin cần
    }

# Route cho lawyer
@dashboard_router.get("/lawyer/dashboard")
async def lawyer_dashboard(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "lawyer":
        raise HTTPException(status_code=403, detail="Access denied: Lawyer only.")
    # Trả JSON
    return {
        "message": "Welcome to lawyer dashboard",
        "username": current_user["username"],
        "role": current_user["role"],
        "data": {}  # dữ liệu cho lawyer
    }
