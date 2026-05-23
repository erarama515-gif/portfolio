from fastapi import APIRouter
from app.api.v1.endpoints import portfolio, auth, projects, skills, services, media

api_router = APIRouter()

api_router.include_router(portfolio.router, prefix="/portfolio", tags=["portfolio"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(skills.router, prefix="/skills", tags=["skills"])
api_router.include_router(services.router, prefix="/services", tags=["services"])
api_router.include_router(media.router, prefix="/media", tags=["media"])
