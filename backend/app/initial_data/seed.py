from app.db.base import SessionLocal, engine, Base
from app.models import models
from app.core.security import get_password_hash
from app.crud import crud
from app.schemas import schemas
import sys
import os

# Add parent to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(__file__))))


def seed_data():
    db = SessionLocal()
    try:
        # Create admin user if not exists
        admin = db.query(models.User).filter(models.User.username == "admin").first()
        if not admin:
            admin = models.User(
                username="admin",
                email="admin@portfolio.os",
                hashed_password=get_password_hash("admin123"),
                is_active=True
            )
            db.add(admin)
            db.commit()
            print("✅ Admin user created: admin / admin123")

        # Create profile if not exists
        if not crud.get_profile(db):
            profile = schemas.ProfileCreate(
                name="Ahmed Hassan",
                role="Senior Software Engineer",
                bio="I architect and ship software systems that scale — from lean automation scripts to enterprise-grade platforms.",
                location="Cairo, Egypt",
                email="hello@engineer.dev",
                experience="7+ Years",
                focus="Systems · AI · Automation"
            )
            crud.create_profile(db, profile)
            print("✅ Profile created")

        # Create hero if not exists
        if not crud.get_hero(db):
            hero = schemas.HeroSectionCreate(
                headline="Architecting Systems",
                subheadline="Full-stack engineer crafting intelligent backends, automation ecosystems, and AI-powered products — end to end, at scale.",
                typing_words=["Scale Infinitely", "Think in Systems", "Run Autonomously", "Exceed Expectations"],
                cta_primary="View Work →",
                cta_secondary="Let's Talk",
                show_cv_btn=True,
                show_status_badge=True,
                status_text="Available · Cairo, Egypt",
                bg_neural=True,
                bg_grid=True
            )
            crud.create_hero(db, hero)
            print("✅ Hero section created")

        # Create projects if none
        if not crud.get_projects(db):
            projects = [
                schemas.ProjectCreate(icon="🧠", name="AI-Powered CRM", description="Intelligent CRM with AI lead scoring, automated follow-ups, and predictive analytics.", tags=["Python", "FastAPI", "React", "OpenAI"], status="live", sort_order=1, metrics=[{"label": "Active Users", "value": "12k"}, {"label": "Lead Accuracy", "value": "94%"}, {"label": "Avg Load", "value": "2.1s"}], long_description="Built a multi-tenant CRM with AI-powered lead scoring, automated follow-up sequences, and a real-time analytics dashboard. Reduced manual data entry by 80%."),
                schemas.ProjectCreate(icon="⚡", name="Real-Time Monitor", description="Infrastructure monitoring with WebSocket live dashboards and anomaly detection.", tags=["Python", "WebSockets", "Redis", "Next.js"], status="live", sort_order=2, metrics=[{"label": "Uptime SLA", "value": "99.98%"}, {"label": "Avg Latency", "value": "8ms"}, {"label": "Events/Day", "value": "1M+"}]),
                schemas.ProjectCreate(icon="🏭", name="Enterprise ERP", description="Full ERP covering inventory, finance, HR, and supply chain with role-based access.", tags=["Django", "PostgreSQL", "React", "Docker"], status="live", sort_order=3, metrics=[{"label": "Daily Users", "value": "500+"}, {"label": "Ops Efficiency", "value": "60%"}, {"label": "Rating", "value": "4.8/5"}]),
                schemas.ProjectCreate(icon="🤖", name="Automation Orchestrator", description="No-code automation builder with visual workflow editor and Python execution engine.", tags=["Python", "Celery", "Next.js", "AWS"], status="live", sort_order=4, metrics=[{"label": "Flows", "value": "200+"}, {"label": "Productivity", "value": "10x"}, {"label": "Reliability", "value": "99.9%"}]),
                schemas.ProjectCreate(icon="🌐", name="SaaS Platform", description="Multi-tenant SaaS with Stripe billing, onboarding, and advanced analytics.", tags=["Next.js", "FastAPI", "Stripe", "Vercel"], status="live", sort_order=5, metrics=[{"label": "ARR", "value": "$180k"}, {"label": "Retention", "value": "98%"}, {"label": "P95", "value": "<100ms"}]),
            ]
            for p in projects:
                crud.create_project(db, p)
            print(f"✅ {len(projects)} projects created")

        # Create skills
        if not crud.get_skills(db):
            skills = [
                schemas.SkillCreate(name="Python", percentage=97, category="Backend", sort_order=1),
                schemas.SkillCreate(name="FastAPI", percentage=94, category="Backend", sort_order=2),
                schemas.SkillCreate(name="React / Next.js", percentage=93, category="Frontend", sort_order=3),
                schemas.SkillCreate(name="TypeScript", percentage=89, category="Frontend", sort_order=4),
                schemas.SkillCreate(name="System Architecture", percentage=88, category="Systems", sort_order=5),
                schemas.SkillCreate(name="AI Integrations", percentage=87, category="Systems", sort_order=6),
                schemas.SkillCreate(name="Automation", percentage=96, category="Systems", sort_order=7),
                schemas.SkillCreate(name="PostgreSQL", percentage=88, category="Backend", sort_order=8),
            ]
            for s in skills:
                crud.create_skill(db, s)
            print(f"✅ {len(skills)} skills created")

        # Create tech stack
        if not crud.get_tech_stack(db):
            tech = [
                schemas.TechStackCreate(name="Python", color="#3b82f6", sort_order=1),
                schemas.TechStackCreate(name="FastAPI", color="#6366f1", sort_order=2),
                schemas.TechStackCreate(name="React", color="#06b6d4", sort_order=3),
                schemas.TechStackCreate(name="Next.js", color="#8b5cf6", sort_order=4),
                schemas.TechStackCreate(name="TypeScript", color="#10b981", sort_order=5),
                schemas.TechStackCreate(name="PostgreSQL", color="#f59e0b", sort_order=6),
                schemas.TechStackCreate(name="Redis", color="#ef4444", sort_order=7),
                schemas.TechStackCreate(name="Docker", color="#3b82f6", sort_order=8),
                schemas.TechStackCreate(name="OpenAI", color="#a78bfa", sort_order=9),
                schemas.TechStackCreate(name="TailwindCSS", color="#06b6d4", sort_order=10),
            ]
            for t in tech:
                crud.create_tech(db, t)
            print(f"✅ {len(tech)} tech stack items created")

        # Create services
        if not crud.get_services(db):
            services = [
                schemas.ServiceCreate(icon="⚙️", title="Full Stack Development", description="End-to-end apps from API to UI, built for performance and scale.", sort_order=1),
                schemas.ServiceCreate(icon="🐍", title="Python Backend", description="FastAPI/Django with async architecture and clean API design.", sort_order=2),
                schemas.ServiceCreate(icon="🎨", title="Frontend Engineering", description="React/Next.js with animations and pixel-perfect precision.", sort_order=3),
                schemas.ServiceCreate(icon="🤖", title="Automation Systems", description="Custom automation eliminating repetitive workflows at scale.", sort_order=4),
                schemas.ServiceCreate(icon="🏢", title="CRM / ERP Systems", description="Tailored business management systems for your exact workflows.", sort_order=5),
                schemas.ServiceCreate(icon="🧠", title="AI Integrations", description="Embed GPT, embeddings, vector search, and agents into production.", sort_order=6),
                schemas.ServiceCreate(icon="🖥️", title="Desktop Applications", description="Cross-platform Python desktop apps with beautiful UIs.", sort_order=7),
                schemas.ServiceCreate(icon="🏗️", title="System Architecture", description="Scalable infra: microservices, queues, caching, CI/CD.", sort_order=8),
            ]
            for s in services:
                crud.create_service(db, s)
            print(f"✅ {len(services)} services created")

        # Create timeline
        if not crud.get_timeline(db):
            timeline = [
                schemas.TimelineItemCreate(year="2024–Now", title="Lead Engineer — AI SaaS Startup", subtitle="Architecting multi-tenant AI CRM platform from zero to production.", sort_order=1),
                schemas.TimelineItemCreate(year="2022–2024", title="Senior Developer — ERP Systems", subtitle="Built full-featured ERP covering finance, HR, supply chain for 500+ users.", sort_order=2),
                schemas.TimelineItemCreate(year="2020–2022", title="Full Stack Engineer", subtitle="Delivered 20+ web apps, automation tools, and APIs for global clients.", sort_order=3),
                schemas.TimelineItemCreate(year="2018–2020", title="Backend Developer — Python", subtitle="Started with Django/FastAPI backends and RESTful API design.", sort_order=4),
            ]
            for t in timeline:
                crud.create_timeline_item(db, t)
            print(f"✅ {len(timeline)} timeline items created")

        # Create terminal logs
        if not crud.get_terminal_logs(db):
            logs = [
                schemas.TerminalLogCreate(tag="System", tag_type="SYS", message="Boot complete · env: production", sort_order=1, active=True),
                schemas.TerminalLogCreate(tag="WS", tag_type="WS", message="WebSocket server listening on :8001", sort_order=2, active=True),
                schemas.TerminalLogCreate(tag="AI", tag_type="AI", message="Model loaded · context: 128k tokens", sort_order=3, active=True),
                schemas.TerminalLogCreate(tag="API", tag_type="API", message="POST /api/leads — 200 OK · 11ms", sort_order=4, active=True),
                schemas.TerminalLogCreate(tag="SYS", tag_type="SYS", message="Celery: 8 workers running · 0 failed", sort_order=5, active=True),
                schemas.TerminalLogCreate(tag="AI", tag_type="AI", message="Lead score: 0.87 — flagged HIGH VALUE", sort_order=6, active=True),
                schemas.TerminalLogCreate(tag="API", tag_type="API", message="144 requests processed in last 10s", sort_order=7, active=True),
                schemas.TerminalLogCreate(tag="DB", tag_type="DB", message="Cache hit rate: 96.1% — Redis healthy", sort_order=8, active=True),
            ]
            for l in logs:
                crud.create_terminal_log(db, l)
            print(f"✅ {len(logs)} terminal logs created")

        # Create ticker messages
        if not crud.get_ticker_messages(db):
            messages = [
                schemas.TickerMessageCreate(tag="SYS", tag_type="SYS", message="Monitoring cluster — 3 nodes healthy", active=True),
                schemas.TickerMessageCreate(tag="AI", tag_type="AI", message="Predictive engine initialized · v2.4", active=True),
                schemas.TickerMessageCreate(tag="API", tag_type="API", message="12,842 requests processed · avg 14ms", active=True),
                schemas.TickerMessageCreate(tag="WS", tag_type="WS", message="48 live socket connections active", active=True),
                schemas.TickerMessageCreate(tag="SYS", tag_type="SYS", message="Celery workers: 8 running · 0 failed", active=True),
                schemas.TickerMessageCreate(tag="AI", tag_type="AI", message="Embedding batch complete · 2,048 vectors", active=True),
            ]
            for m in messages:
                crud.create_ticker_message(db, m)
            print(f"✅ {len(messages)} ticker messages created")

        # Create social links
        if not crud.get_social_links(db):
            links = [
                schemas.SocialLinkCreate(platform="GitHub", icon="⌥", url="https://github.com"),
                schemas.SocialLinkCreate(platform="LinkedIn", icon="◈", url="https://linkedin.com"),
                schemas.SocialLinkCreate(platform="Email", icon="✉", url="mailto:hello@engineer.dev"),
                schemas.SocialLinkCreate(platform="Twitter", icon="𝕏", url="https://twitter.com"),
            ]
            for l in links:
                crud.create_social_link(db, l)
            print(f"✅ {len(links)} social links created")

        # Create SEO
        if not crud.get_seo(db):
            seo = schemas.SeoSettingsCreate(
                title="Portfolio OS",
                description="Senior Software Engineer",
                keywords="python, react, ai, engineer",
                og_image="",
                canonical_url="",
                twitter_handle=""
            )
            crud.create_seo(db, seo)
            print("✅ SEO settings created")

        # Create site settings
        if not crud.get_site_settings(db):
            settings = schemas.SiteSettingsCreate(
                show_hire_btn=True,
                show_terminal=True,
                show_ticker=True,
                show_architecture=True,
                show_contact_form=True,
                show_cv_btn=True,
                available_for_work=True
            )
            crud.create_site_settings(db, settings)
            print("✅ Site settings created")

        print("
🎉 Database seeded successfully!")

    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_data()
