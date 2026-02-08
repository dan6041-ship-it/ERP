from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth.deps import get_current_user
from app.core.database import get_db
from app.models.setting import Setting
from app.models.user import User
from app.schemas.setting import SettingCreate, SettingRead, SettingUpdate

router = APIRouter(prefix="/settings", tags=["settings"])


@router.get("/me", response_model=SettingRead)
def read_settings(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    settings = db.query(Setting).filter(Setting.owner_id == current_user.id).first()
    if not settings:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Settings not found")
    return settings


@router.post("/", response_model=SettingRead, status_code=status.HTTP_201_CREATED)
def create_settings(settings_in: SettingCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    settings = Setting(owner_id=current_user.id, **settings_in.dict())
    db.add(settings)
    db.commit()
    db.refresh(settings)
    return settings


@router.put("/me", response_model=SettingRead)
def update_settings(settings_in: SettingUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    settings = db.query(Setting).filter(Setting.owner_id == current_user.id).first()
    if not settings:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Settings not found")
    for field, value in settings_in.dict(exclude_unset=True).items():
        setattr(settings, field, value)
    db.commit()
    db.refresh(settings)
    return settings


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_settings(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    settings = db.query(Setting).filter(Setting.owner_id == current_user.id).first()
    if not settings:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Settings not found")
    db.delete(settings)
    db.commit()
    return None
