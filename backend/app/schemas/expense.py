from typing import Optional
from datetime import date
from pydantic import BaseModel


class ExpenseBase(BaseModel):
    category: str
    amount: float
    date: date
    description: Optional[str] = None
    is_fixed: bool = False


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseUpdate(BaseModel):
    category: Optional[str] = None
    amount: Optional[float] = None
    date: Optional[date] = None
    description: Optional[str] = None
    is_fixed: Optional[bool] = None


class ExpenseRead(ExpenseBase):
    id: int

    class Config:
        orm_mode = True
