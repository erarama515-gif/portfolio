from sqlalchemy.orm import Session
from app.models import models
from app.schemas import schemas
from typing import Optional, List
from app.core.security import get_password_hash


# ── User ────────────────────────────────────────────────
def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()


def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()


def create_user(db: Session, username: str, email: str, password: str):
    hashed = get_password_hash(password)
    user = models.User(username=username, email=email, hashed_password=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


# ── Profile ─────────────────────────────────────────────
def get_profile(db: Session):
    return db.query(models.Profile).first()


def create_profile(db: Session, profile: schemas.ProfileCreate):
    db_profile = models.Profile(**profile.dict())
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile


def update_profile(db: Session, profile_id: int, profile: schemas.ProfileUpdate):
    db_profile = db.query(models.Profile).filter(models.Profile.id == profile_id).first()
    if db_profile:
        for key, value in profile.dict().items():
            setattr(db_profile, key, value)
        db.commit()
        db.refresh(db_profile)
    return db_profile


# ── Hero ────────────────────────────────────────────────
def get_hero(db: Session):
    return db.query(models.HeroSection).first()


def create_hero(db: Session, hero: schemas.HeroSectionCreate):
    db_hero = models.HeroSection(**hero.dict())
    db.add(db_hero)
    db.commit()
    db.refresh(db_hero)
    return db_hero


def update_hero(db: Session, hero_id: int, hero: schemas.HeroSectionUpdate):
    db_hero = db.query(models.HeroSection).filter(models.HeroSection.id == hero_id).first()
    if db_hero:
        for key, value in hero.dict().items():
            setattr(db_hero, key, value)
        db.commit()
        db.refresh(db_hero)
    return db_hero


# ── Projects ─────────────────────────────────────────────
def get_projects(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Project).order_by(models.Project.sort_order).offset(skip).limit(limit).all()


def get_project(db: Session, project_id: int):
    return db.query(models.Project).filter(models.Project.id == project_id).first()


def create_project(db: Session, project: schemas.ProjectCreate):
    db_project = models.Project(**project.dict())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project


def update_project(db: Session, project_id: int, project: schemas.ProjectUpdate):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if db_project:
        for key, value in project.dict().items():
            setattr(db_project, key, value)
        db.commit()
        db.refresh(db_project)
    return db_project


def delete_project(db: Session, project_id: int):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if db_project:
        db.delete(db_project)
        db.commit()
        return True
    return False


# ── Skills ───────────────────────────────────────────────
def get_skills(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Skill).order_by(models.Skill.sort_order).offset(skip).limit(limit).all()


def get_skill(db: Session, skill_id: int):
    return db.query(models.Skill).filter(models.Skill.id == skill_id).first()


def create_skill(db: Session, skill: schemas.SkillCreate):
    db_skill = models.Skill(**skill.dict())
    db.add(db_skill)
    db.commit()
    db.refresh(db_skill)
    return db_skill


def update_skill(db: Session, skill_id: int, skill: schemas.SkillUpdate):
    db_skill = db.query(models.Skill).filter(models.Skill.id == skill_id).first()
    if db_skill:
        for key, value in skill.dict().items():
            setattr(db_skill, key, value)
        db.commit()
        db.refresh(db_skill)
    return db_skill


def delete_skill(db: Session, skill_id: int):
    db_skill = db.query(models.Skill).filter(models.Skill.id == skill_id).first()
    if db_skill:
        db.delete(db_skill)
        db.commit()
        return True
    return False


# ── Tech Stack ───────────────────────────────────────────
def get_tech_stack(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TechStack).order_by(models.TechStack.sort_order).offset(skip).limit(limit).all()


def get_tech(db: Session, tech_id: int):
    return db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()


def create_tech(db: Session, tech: schemas.TechStackCreate):
    db_tech = models.TechStack(**tech.dict())
    db.add(db_tech)
    db.commit()
    db.refresh(db_tech)
    return db_tech


def update_tech(db: Session, tech_id: int, tech: schemas.TechStackUpdate):
    db_tech = db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()
    if db_tech:
        for key, value in tech.dict().items():
            setattr(db_tech, key, value)
        db.commit()
        db.refresh(db_tech)
    return db_tech


def delete_tech(db: Session, tech_id: int):
    db_tech = db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()
    if db_tech:
        db.delete(db_tech)
        db.commit()
        return True
    return False


# ── Services ─────────────────────────────────────────────
def get_services(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Service).order_by(models.Service.sort_order).offset(skip).limit(limit).all()


def get_service(db: Session, service_id: int):
    return db.query(models.Service).filter(models.Service.id == service_id).first()


def create_service(db: Session, service: schemas.ServiceCreate):
    db_service = models.Service(**service.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service


def update_service(db: Session, service_id: int, service: schemas.ServiceUpdate):
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if db_service:
        for key, value in service.dict().items():
            setattr(db_service, key, value)
        db.commit()
        db.refresh(db_service)
    return db_service


def delete_service(db: Session, service_id: int):
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if db_service:
        db.delete(db_service)
        db.commit()
        return True
    return False


# ── Timeline ─────────────────────────────────────────────
def get_timeline(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TimelineItem).order_by(models.TimelineItem.sort_order).offset(skip).limit(limit).all()


def get_timeline_item(db: Session, item_id: int):
    return db.query(models.TimelineItem).filter(models.TimelineItem.id == item_id).first()


def create_timeline_item(db: Session, item: schemas.TimelineItemCreate):
    db_item = models.TimelineItem(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


def update_timeline_item(db: Session, item_id: int, item: schemas.TimelineItemUpdate):
    db_item = db.query(models.TimelineItem).filter(models.TimelineItem.id == item_id).first()
    if db_item:
        for key, value in item.dict().items():
            setattr(db_item, key, value)
        db.commit()
        db.refresh(db_item)
    return db_item


def delete_timeline_item(db: Session, item_id: int):
    db_item = db.query(models.TimelineItem).filter(models.TimelineItem.id == item_id).first()
    if db_item:
        db.delete(db_item)
        db.commit()
        return True
    return False


# ── Terminal Logs ────────────────────────────────────────
def get_terminal_logs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TerminalLog).order_by(models.TerminalLog.sort_order).offset(skip).limit(limit).all()


def get_terminal_log(db: Session, log_id: int):
    return db.query(models.TerminalLog).filter(models.TerminalLog.id == log_id).first()


def create_terminal_log(db: Session, log: schemas.TerminalLogCreate):
    db_log = models.TerminalLog(**log.dict())
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log


def update_terminal_log(db: Session, log_id: int, log: schemas.TerminalLogUpdate):
    db_log = db.query(models.TerminalLog).filter(models.TerminalLog.id == log_id).first()
    if db_log:
        for key, value in log.dict().items():
            setattr(db_log, key, value)
        db.commit()
        db.refresh(db_log)
    return db_log


def delete_terminal_log(db: Session, log_id: int):
    db_log = db.query(models.TerminalLog).filter(models.TerminalLog.id == log_id).first()
    if db_log:
        db.delete(db_log)
        db.commit()
        return True
    return False


# ── Ticker ───────────────────────────────────────────────
def get_ticker_messages(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TickerMessage).offset(skip).limit(limit).all()


def get_ticker_message(db: Session, msg_id: int):
    return db.query(models.TickerMessage).filter(models.TickerMessage.id == msg_id).first()


def create_ticker_message(db: Session, msg: schemas.TickerMessageCreate):
    db_msg = models.TickerMessage(**msg.dict())
    db.add(db_msg)
    db.commit()
    db.refresh(db_msg)
    return db_msg


def update_ticker_message(db: Session, msg_id: int, msg: schemas.TickerMessageUpdate):
    db_msg = db.query(models.TickerMessage).filter(models.TickerMessage.id == msg_id).first()
    if db_msg:
        for key, value in msg.dict().items():
            setattr(db_msg, key, value)
        db.commit()
        db.refresh(db_msg)
    return db_msg


def delete_ticker_message(db: Session, msg_id: int):
    db_msg = db.query(models.TickerMessage).filter(models.TickerMessage.id == msg_id).first()
    if db_msg:
        db.delete(db_msg)
        db.commit()
        return True
    return False


# ── Social Links ─────────────────────────────────────────
def get_social_links(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.SocialLink).offset(skip).limit(limit).all()


def get_social_link(db: Session, link_id: int):
    return db.query(models.SocialLink).filter(models.SocialLink.id == link_id).first()


def create_social_link(db: Session, link: schemas.SocialLinkCreate):
    db_link = models.SocialLink(**link.dict())
    db.add(db_link)
    db.commit()
    db.refresh(db_link)
    return db_link


def update_social_link(db: Session, link_id: int, link: schemas.SocialLinkUpdate):
    db_link = db.query(models.SocialLink).filter(models.SocialLink.id == link_id).first()
    if db_link:
        for key, value in link.dict().items():
            setattr(db_link, key, value)
        db.commit()
        db.refresh(db_link)
    return db_link


# ── SEO ──────────────────────────────────────────────────
def get_seo(db: Session):
    return db.query(models.SeoSettings).first()


def create_seo(db: Session, seo: schemas.SeoSettingsCreate):
    db_seo = models.SeoSettings(**seo.dict())
    db.add(db_seo)
    db.commit()
    db.refresh(db_seo)
    return db_seo


def update_seo(db: Session, seo_id: int, seo: schemas.SeoSettingsUpdate):
    db_seo = db.query(models.SeoSettings).filter(models.SeoSettings.id == seo_id).first()
    if db_seo:
        for key, value in seo.dict().items():
            setattr(db_seo, key, value)
        db.commit()
        db.refresh(db_seo)
    return db_seo


# ── Site Settings ──────────────────────────────────────
def get_site_settings(db: Session):
    return db.query(models.SiteSettings).first()


def create_site_settings(db: Session, settings: schemas.SiteSettingsCreate):
    db_settings = models.SiteSettings(**settings.dict())
    db.add(db_settings)
    db.commit()
    db.refresh(db_settings)
    return db_settings


def update_site_settings(db: Session, settings_id: int, settings: schemas.SiteSettingsUpdate):
    db_settings = db.query(models.SiteSettings).filter(models.SiteSettings.id == settings_id).first()
    if db_settings:
        for key, value in settings.dict().items():
            setattr(db_settings, key, value)
        db.commit()
        db.refresh(db_settings)
    return db_settings
