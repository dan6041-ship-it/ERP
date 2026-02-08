from typing import Optional
from pydantic import BaseModel


class SettingBase(BaseModel):
    business_name: Optional[str] = None
    currency: str = "USD"
    preferences: Optional[str] = None


class SettingCreate(SettingBase):
    pass


class SettingUpdate(BaseModel):
    business_name: Optional[str] = None
    currency: Optional[str] = None
    preferences: Optional[str] = None


class SettingRead(SettingBase):
    id: int

    class Config:
        orm_mode = True
