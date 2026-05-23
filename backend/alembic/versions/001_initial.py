"""Initial migration

Revision ID: 001
Revises: 
Create Date: 2024-01-01 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table('users',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('username', sa.String(), nullable=True),
        sa.Column('email', sa.String(), nullable=True),
        sa.Column('hashed_password', sa.String(), nullable=True),
        sa.Column('is_active', sa.Boolean(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_users_email'), 'users', ['email'], unique=True)
    op.create_index(op.f('ix_users_id'), 'users', ['id'], unique=False)
    op.create_index(op.f('ix_users_username'), 'users', ['username'], unique=True)

    op.create_table('hero_sections',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('headline', sa.String(), nullable=True),
        sa.Column('subheadline', sa.Text(), nullable=True),
        sa.Column('typing_words', sa.JSON(), nullable=True),
        sa.Column('cta_primary', sa.String(), nullable=True),
        sa.Column('cta_secondary', sa.String(), nullable=True),
        sa.Column('show_cv_btn', sa.Boolean(), nullable=True),
        sa.Column('show_status_badge', sa.Boolean(), nullable=True),
        sa.Column('status_text', sa.String(), nullable=True),
        sa.Column('bg_neural', sa.Boolean(), nullable=True),
        sa.Column('bg_grid', sa.Boolean(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_hero_sections_id'), 'hero_sections', ['id'], unique=False)

    op.create_table('profiles',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(), nullable=True),
        sa.Column('role', sa.String(), nullable=True),
        sa.Column('bio', sa.Text(), nullable=True),
        sa.Column('location', sa.String(), nullable=True),
        sa.Column('email', sa.String(), nullable=True),
        sa.Column('experience', sa.String(), nullable=True),
        sa.Column('focus', sa.String(), nullable=True),
        sa.Column('avatar_url', sa.String(), nullable=True),
        sa.Column('cv_url', sa.String(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_profiles_id'), 'profiles', ['id'], unique=False)

    op.create_table('projects',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('icon', sa.String(), nullable=True),
        sa.Column('name', sa.String(), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('long_description', sa.Text(), nullable=True),
        sa.Column('tags', sa.JSON(), nullable=True),
        sa.Column('demo_url', sa.String(), nullable=True),
        sa.Column('github_url', sa.String(), nullable=True),
        sa.Column('image_url', sa.String(), nullable=True),
        sa.Column('status', sa.String(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.Column('metrics', sa.JSON(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_projects_id'), 'projects', ['id'], unique=False)

    op.create_table('seo_settings',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('keywords', sa.String(), nullable=True),
        sa.Column('og_image', sa.String(), nullable=True),
        sa.Column('canonical_url', sa.String(), nullable=True),
        sa.Column('twitter_handle', sa.String(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_seo_settings_id'), 'seo_settings', ['id'], unique=False)

    op.create_table('services',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('icon', sa.String(), nullable=True),
        sa.Column('title', sa.String(), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_services_id'), 'services', ['id'], unique=False)

    op.create_table('site_settings',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('show_hire_btn', sa.Boolean(), nullable=True),
        sa.Column('show_terminal', sa.Boolean(), nullable=True),
        sa.Column('show_ticker', sa.Boolean(), nullable=True),
        sa.Column('show_architecture', sa.Boolean(), nullable=True),
        sa.Column('show_contact_form', sa.Boolean(), nullable=True),
        sa.Column('show_cv_btn', sa.Boolean(), nullable=True),
        sa.Column('available_for_work', sa.Boolean(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_site_settings_id'), 'site_settings', ['id'], unique=False)

    op.create_table('skills',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(), nullable=True),
        sa.Column('percentage', sa.Integer(), nullable=True),
        sa.Column('category', sa.String(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_skills_id'), 'skills', ['id'], unique=False)

    op.create_table('social_links',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('platform', sa.String(), nullable=True),
        sa.Column('icon', sa.String(), nullable=True),
        sa.Column('url', sa.String(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_social_links_id'), 'social_links', ['id'], unique=False)

    op.create_table('tech_stack',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('name', sa.String(), nullable=True),
        sa.Column('color', sa.String(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_tech_stack_id'), 'tech_stack', ['id'], unique=False)

    op.create_table('terminal_logs',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('tag', sa.String(), nullable=True),
        sa.Column('tag_type', sa.String(), nullable=True),
        sa.Column('message', sa.Text(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.Column('active', sa.Boolean(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_terminal_logs_id'), 'terminal_logs', ['id'], unique=False)

    op.create_table('ticker_messages',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('tag', sa.String(), nullable=True),
        sa.Column('tag_type', sa.String(), nullable=True),
        sa.Column('message', sa.Text(), nullable=True),
        sa.Column('active', sa.Boolean(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_ticker_messages_id'), 'ticker_messages', ['id'], unique=False)

    op.create_table('timeline_items',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('year', sa.String(), nullable=True),
        sa.Column('title', sa.String(), nullable=True),
        sa.Column('subtitle', sa.Text(), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_timeline_items_id'), 'timeline_items', ['id'], unique=False)


def downgrade() -> None:
    op.drop_index(op.f('ix_timeline_items_id'), table_name='timeline_items')
    op.drop_table('timeline_items')
    op.drop_index(op.f('ix_ticker_messages_id'), table_name='ticker_messages')
    op.drop_table('ticker_messages')
    op.drop_index(op.f('ix_terminal_logs_id'), table_name='terminal_logs')
    op.drop_table('terminal_logs')
    op.drop_index(op.f('ix_tech_stack_id'), table_name='tech_stack')
    op.drop_table('tech_stack')
    op.drop_index(op.f('ix_social_links_id'), table_name='social_links')
    op.drop_table('social_links')
    op.drop_index(op.f('ix_skills_id'), table_name='skills')
    op.drop_table('skills')
    op.drop_index(op.f('ix_site_settings_id'), table_name='site_settings')
    op.drop_table('site_settings')
    op.drop_index(op.f('ix_services_id'), table_name='services')
    op.drop_table('services')
    op.drop_index(op.f('ix_seo_settings_id'), table_name='seo_settings')
    op.drop_table('seo_settings')
    op.drop_index(op.f('ix_projects_id'), table_name='projects')
    op.drop_table('projects')
    op.drop_index(op.f('ix_profiles_id'), table_name='profiles')
    op.drop_table('profiles')
    op.drop_index(op.f('ix_hero_sections_id'), table_name='hero_sections')
    op.drop_table('hero_sections')
    op.drop_index(op.f('ix_users_username'), table_name='users')
    op.drop_index(op.f('ix_users_id'), table_name='users')
    op.drop_index(op.f('ix_users_email'), table_name='users')
    op.drop_table('users')
