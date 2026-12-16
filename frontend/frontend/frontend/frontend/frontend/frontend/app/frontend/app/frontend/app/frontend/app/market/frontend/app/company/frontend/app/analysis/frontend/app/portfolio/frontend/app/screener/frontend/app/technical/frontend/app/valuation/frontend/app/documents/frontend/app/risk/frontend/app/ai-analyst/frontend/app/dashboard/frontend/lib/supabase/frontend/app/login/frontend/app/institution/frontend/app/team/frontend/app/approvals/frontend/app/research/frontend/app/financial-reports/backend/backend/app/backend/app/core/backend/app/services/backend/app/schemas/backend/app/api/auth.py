
from fastapi import APIRouter, HTTPException
from app.schemas.auth import RegisterRequest, LoginRequest
from app.services.supabase_client import get_supabase_client

router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


@router.post("/register")
def register(data: RegisterRequest):
    supabase = get_supabase_client()

    if supabase is None:
        raise HTTPException(
            status_code=503,
            detail="Authentication service is not configured."
        )

    try:
        response = supabase.auth.sign_up({
            "email": data.email,
            "password": data.password
        })

        user = response.user

        if user is None:
            raise HTTPException(
                status_code=400,
                detail="Registration could not be completed."
            )

        return {
            "message": "Registration successful. Check your email if verification is required.",
            "user_id": user.id,
            "email": user.email
        }

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Registration failed. Check your details and try again."
        )


@router.post("/login")
def login(data: LoginRequest):
    supabase = get_supabase_client()

    if supabase is None:
        raise HTTPException(
            status_code=503,
            detail="Authentication service is not configured."
        )

    try:
        response = supabase.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password
        })

        if response.session is None:
            raise HTTPException(
                status_code=401,
                detail="Login failed. Verify your email if required."
            )

        return {
            "message": "Login successful",
            "user_id": response.user.id,
            "email": response.user.email,
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
            "token_type": "bearer"
        }

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )
