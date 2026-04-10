from pydantic import BaseModel
from datetime import date

class AssetCreate(BaseModel):
    name: str
    category: str
    purchase_date: date
    value: float
    warranty: int   # ✅ FIXED
    status: str
    is_assigned: bool = False  # ✅ default added

class AssetResponse(AssetCreate):
    id: int

    class Config:
        orm_mode = True