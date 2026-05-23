from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import Optional, List
import json
import shutil
import os
from app.db.base import get_db
from app.crud import crud
from app.schemas import schemas
from app.deps.deps import get_current_user

router = APIRouter()
UPLOAD_DIR = "uploads/projects"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.get("/projects", response_model=List[schemas.Project])
def list_projects(db: Session = Depends(get_db)):
    return crud.get_projects(db)


@router.post("/projects", response_model=schemas.Project)
def create_project(
    icon: str = Form(...),
    name: str = Form(...),
    description: str = Form(...),
    long_description: Optional[str] = Form(None),
    tags: str = Form("[]"),
    demo_url: Optional[str] = Form(None),
    github_url: Optional[str] = Form(None),
    status: str = Form("draft"),
    sort_order: int = Form(0),
    metrics: str = Form("[]"),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    project_data = {
        "icon": icon,
        "name": name,
        "description": description,
        "long_description": long_description,
        "tags": json.loads(tags),
        "demo_url": demo_url,
        "github_url": github_url,
        "status": status,
        "sort_order": sort_order,
        "metrics": json.loads(metrics),
    }

    if image:
        file_path = f"{UPLOAD_DIR}/{image.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        project_data["image_url"] = f"/uploads/projects/{image.filename}"

    return crud.create_project(db, schemas.ProjectCreate(**project_data))


@router.put("/projects/{project_id}", response_model=schemas.Project)
def update_project(
    project_id: int,
    icon: str = Form(...),
    name: str = Form(...),
    description: str = Form(...),
    long_description: Optional[str] = Form(None),
    tags: str = Form("[]"),
    demo_url: Optional[str] = Form(None),
    github_url: Optional[str] = Form(None),
    status: str = Form("draft"),
    sort_order: int = Form(0),
    metrics: str = Form("[]"),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    project_data = {
        "icon": icon,
        "name": name,
        "description": description,
        "long_description": long_description,
        "tags": json.loads(tags),
        "demo_url": demo_url,
        "github_url": github_url,
        "status": status,
        "sort_order": sort_order,
        "metrics": json.loads(metrics),
    }

    if image:
        file_path = f"{UPLOAD_DIR}/{image.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        project_data["image_url"] = f"/uploads/projects/{image.filename}"

    return crud.update_project(db, project_id, schemas.ProjectUpdate(**project_data))


@router.delete("/projects/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    if crud.delete_project(db, project_id):
        return {"message": "Project deleted"}
    raise HTTPException(status_code=404, detail="Project not found")
