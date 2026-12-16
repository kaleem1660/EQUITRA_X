
from functools import lru_cache
from supabase import create_client, Client

from app.core.config import settings


@lru_cache
def get_supabase_client() -> Client | None:
    """
    Create and cache the Supabase client.
    Returns None if credentials are not configured.
    """

    if not settings.SUPABASE_URL or not settings.SUPABASE_PUBLISHABLE_KEY:
        return None

    try:
        return create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_PUBLISHABLE_KEY
        )
    except Exception as error:
        print(f"Supabase connection error: {error}")
        return None
