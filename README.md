job-agent is a cloud-based automation system that collects, filters, and stores software-engineering job listings from public APIs such as Greenhouse, Lever, and Ashby. The system relies on n8n Cloud for workflow automation and Supabase as the database.
Version 1 is API-only and contains no scraping components.

Features

- Scheduled job fetching (cron)

- Public API integrations: Greenhouse, Lever, Ashby

- Keyword-based and seniority-based filtering

- Duplicate-job prevention using database constraints and workflow logic

- Job storage in Supabase (PostgreSQL)

- Optional Telegram or Email notifications

- Simple, extensible architecture for future UI, backend, or AI logic

Architecture

Flow:
n8n Cloud → Job APIs → Filtering & Dedupe → Supabase → Notifications (optional)

Repository Structure

workflows/ — n8n workflow JSON exports

supabase/ — SQL schema and seed files

docs/ — architecture notes, diagrams, and project documentation

Setup Instructions
1. Supabase

Create a new Supabase project.

Run supabase/schema.sql to set up tables.

(Optional) Run supabase/seed.sql to insert example search rules.

Copy your project URL and API key for use inside n8n.

2. n8n Cloud

Create a new workflow in n8n Cloud.

Add a Cron node to define the schedule.

Add HTTP Request nodes for each source API (Greenhouse, Lever, Ashby).

Add filtering and dedupe logic.

Insert filtered jobs into Supabase using its REST API endpoint.

(Optional) Add notification nodes (Telegram, Email, etc.).

Requirements

Supabase project (PostgreSQL)

n8n Cloud account

Supabase REST API credentials

(Optional) Telegram bot / SMTP email configuration

Roadmap

Add more job APIs

Improve filtering logic

Add job scoring or ranking

Add UI dashboard (Next.js or Supabase UI)

Add AI-based job matching and ranking