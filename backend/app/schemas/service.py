from typing import Optional
from pydantic import BaseModel


class ServiceBase(BaseModel):
    name: str
    price: float
    description: Optional[str] = None
    duration_minutes: Optional[int] = None
    is_recurring: bool = False


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    duration_minutes: Optional[int] = None
    is_recurring: Optional[bool] = None


class ServiceRead(ServiceBase):
    id: int

    class Config:
        orm_mode = True
