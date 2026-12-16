
from fastapi import APIRouter, HTTPException

from app.core.config import settings
from app.schemas.password_reset import PasswordResetRequest
from app.services.supabase_client import get_supabase_client

router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Password Recovery"]
)


@router.post("/forgot-password")
def forgot_password(data: PasswordResetRequest):
    supabase = get_supabase_client()

    if supabase is None:
        raise HTTPException(
            status_code=503,
            detail="Password recovery service is not configured."
        )

    try:
        supabase.auth.reset_password_for_email(
            data.email,
            {
                "redirect_to": (
                    settings.FRONTEND_URL.rstrip("/")
                    + "/reset-password"
                )
            }
        )

        return {
            "message": (
                "If an account exists with this email, "
                "a password reset link will be sent."
            )
        }

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to process password reset request."
        )
