
from pydantic import BaseModel, Field


class RegisterRequest(BaseModel):
    email: str = Field(
        min_length=5,
        max_length=255,
        description="User email address"
    )
    password: str = Field(
        min_length=8,
        max_length=128,
        description="Account password"
    )


class LoginRequest(BaseModel):
    email: str = Field(
        min_length=5,
        max_length=255
    )
    password: str = Field(
        min_length=8,
        max_length=128
    )


class AuthResponse(BaseModel):
    message: str
    user_id: str | None = None
    email: str | None = None
