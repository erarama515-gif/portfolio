from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


# ── Auth ──────────────────────────────────────────────
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


class UserLogin(BaseModel):
    username: str
    password: str


# ── Profile ─────────────────────────────────────────────
class ProfileBase(BaseModel):
    name: str
    role: str
    bio: str
    location: str
    email: str
    experience: str
    focus: str


class ProfileCreate(ProfileBase):
    pass


class ProfileUpdate(ProfileBase):
    pass


class Profile(ProfileBase):
    id: int
    avatar_url: Optional[str] = None
    cv_url: Optional[str] = None

    class Config:
        from_attributes = True


# ── Hero ────────────────────────────────────────────────
class HeroSectionBase(BaseModel):
    headline: str
    subheadline: str
    typing_words: List[str]
    cta_primary: str
    cta_secondary: str
    show_cv_btn: bool = True
    show_status_badge: bool = True
    status_text: str
    bg_neural: bool = True
    bg_grid: bool = True


class HeroSectionCreate(HeroSectionBase):
    pass


class HeroSectionUpdate(HeroSectionBase):
    pass


class HeroSection(HeroSectionBase):
    id: int

    class Config:
        from_attributes = True


# ── Projects ───────────────────────────────────────────
class MetricItem(BaseModel):
    label: str
    value: str


class ProjectBase(BaseModel):
    icon: str
    name: str
    description: str
    long_description: Optional[str] = None
    tags: List[str] = []
    demo_url: Optional[str] = None
    github_url: Optional[str] = None
    image_url: Optional[str] = None
    status: str = "draft"
    sort_order: int = 0
    metrics: List[MetricItem] = []


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    pass


class Project(ProjectBase):
    id: int

    class Config:
        from_attributes = True


# ── Skills ─────────────────────────────────────────────
class SkillBase(BaseModel):
    name: str
    percentage: int
    category: str
    sort_order: int = 0


class SkillCreate(SkillBase):
    pass


class SkillUpdate(SkillBase):
    pass


class Skill(SkillBase):
    id: int

    class Config:
        from_attributes = True


# ── Tech Stack ───────────────────────────────────────────
class TechStackBase(BaseModel):
    name: str
    color: str
    sort_order: int = 0


class TechStackCreate(TechStackBase):
    pass


class TechStackUpdate(TechStackBase):
    pass


class TechStack(TechStackBase):
    id: int

    class Config:
        from_attributes = True


# ── Services ─────────────────────────────────────────────
class ServiceBase(BaseModel):
    icon: str
    title: str
    description: str
    sort_order: int = 0


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(ServiceBase):
    pass


class Service(ServiceBase):
    id: int

    class Config:
        from_attributes = True


# ── Timeline ─────────────────────────────────────────────
class TimelineItemBase(BaseModel):
    year: str
    title: str
    subtitle: str
    sort_order: int = 0


class TimelineItemCreate(TimelineItemBase):
    pass


class TimelineItemUpdate(TimelineItemBase):
    pass


class TimelineItem(TimelineItemBase):
    id: int

    class Config:
        from_attributes = True


# ── Terminal Logs ────────────────────────────────────────
class TerminalLogBase(BaseModel):
    tag: str
    tag_type: str
    message: str
    sort_order: int = 0
    active: bool = True


class TerminalLogCreate(TerminalLogBase):
    pass


class TerminalLogUpdate(TerminalLogBase):
    pass


class TerminalLog(TerminalLogBase):
    id: int

    class Config:
        from_attributes = True


# ── Ticker ───────────────────────────────────────────────
class TickerMessageBase(BaseModel):
    tag: str
    tag_type: str
    message: str
    active: bool = True


class TickerMessageCreate(TickerMessageBase):
    pass


class TickerMessageUpdate(TickerMessageBase):
    pass


class TickerMessage(TickerMessageBase):
    id: int

    class Config:
        from_attributes = True


# ── Social Links ─────────────────────────────────────────
class SocialLinkBase(BaseModel):
    platform: str
    icon: str
    url: str


class SocialLinkCreate(SocialLinkBase):
    pass


class SocialLinkUpdate(SocialLinkBase):
    pass


class SocialLink(SocialLinkBase):
    id: int

    class Config:
        from_attributes = True


# ── SEO ──────────────────────────────────────────────────
class SeoSettingsBase(BaseModel):
    title: str
    description: str
    keywords: str
    og_image: Optional[str] = None
    canonical_url: Optional[str] = None
    twitter_handle: Optional[str] = None


class SeoSettingsCreate(SeoSettingsBase):
    pass


class SeoSettingsUpdate(SeoSettingsBase):
    pass


class SeoSettings(SeoSettingsBase):
    id: int

    class Config:
        from_attributes = True


# ── Site Settings ────────────────────────────────────────
class SiteSettingsBase(BaseModel):
    show_hire_btn: bool = True
    show_terminal: bool = True
    show_ticker: bool = True
    show_architecture: bool = True
    show_contact_form: bool = True
    show_cv_btn: bool = True
    available_for_work: bool = True


class SiteSettingsCreate(SiteSettingsBase):
    pass


class SiteSettingsUpdate(SiteSettingsBase):
    pass


class SiteSettings(SiteSettingsBase):
    id: int

    class Config:
        from_attributes = True


# ── Portfolio Data (Combined) ─────────────────────────
class PortfolioData(BaseModel):
    profile: Profile
    hero: HeroSection
    projects: List[Project]
    skills: List[Skill]
    tech_stack: List[TechStack]
    services: List[Service]
    timeline: List[TimelineItem]
    terminal_logs: List[TerminalLog]
    ticker_messages: List[TickerMessage]
    social_links: List[SocialLink]
    seo: SeoSettings
    settings: SiteSettings

    class Config:
        from_attributes = True
