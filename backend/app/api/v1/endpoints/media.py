from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import shutil
import os
from app.db.base import get_db
from app.crud import crud
from app.schemas import schemas
from app.deps.deps import get_current_user

router = APIRouter()
UPLOAD_DIR = "uploads"
os.makedirs(f"{UPLOAD_DIR}/avatars", exist_ok=True)
os.makedirs(f"{UPLOAD_DIR}/cvs", exist_ok=True)


@router.post("/media/avatar")
def upload_avatar(file: UploadFile = File(...), db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    file_path = f"{UPLOAD_DIR}/avatars/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    profile = crud.get_profile(db)
    if profile:
        crud.update_profile(db, profile.id, schemas.ProfileUpdate(
            name=profile.name, role=profile.role, bio=profile.bio,
            location=profile.location, email=profile.email,
            experience=profile.experience, focus=profile.focus
        ))
        # Update avatar_url manually
        profile.avatar_url = f"/uploads/avatars/{file.filename}"
        db.commit()

    return {"url": f"/uploads/avatars/{file.filename}"}


@router.post("/media/cv")
def upload_cv(file: UploadFile = File(...), db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    file_path = f"{UPLOAD_DIR}/cvs/{file.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    profile = crud.get_profile(db)
    if profile:
        profile.cv_url = f"/uploads/cvs/{file.filename}"
        db.commit()

    return {"url": f"/uploads/cvs/{file.filename}"}
