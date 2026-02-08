from typing import Optional
from datetime import date
from pydantic import BaseModel


class TaskBase(BaseModel):
    title: str
    status: str = "pending"
    due_date: Optional[date] = None
    notes: Optional[str] = None


class TaskCreate(TaskBase):
    pass


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[date] = None
    notes: Optional[str] = None


class TaskRead(TaskBase):
    id: int

    class Config:
        orm_mode = True
