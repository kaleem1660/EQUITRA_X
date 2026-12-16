

from pydantic import BaseModel, EmailStr, Field


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordUpdateRequest(BaseModel):
    new_password: str = Field(
        min_length=8,
        max_length=128,
        description="New password must contain at least 8 characters"
    )
