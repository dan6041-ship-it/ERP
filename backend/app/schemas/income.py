from typing import Optional
from datetime import date
from pydantic import BaseModel


class IncomeBase(BaseModel):
    client_id: Optional[int] = None
    service_id: Optional[int] = None
    amount: float
    payment_method: Optional[str] = None
    date: date
    notes: Optional[str] = None


class IncomeCreate(IncomeBase):
    pass


class IncomeUpdate(BaseModel):
    client_id: Optional[int] = None
    service_id: Optional[int] = None
    amount: Optional[float] = None
    payment_method: Optional[str] = None
    date: Optional[date] = None
    notes: Optional[str] = None


class IncomeRead(IncomeBase):
    id: int

    class Config:
        orm_mode = True
