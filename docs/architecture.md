# Job Agent Architecture

## Overview
Job Agent is a cloud-based automation system designed to aggregate job listings from various sources.

## Components

### 1. n8n Cloud
- **Role**: Orchestrator / Scheduler / Fetcher.
- **Function**:
    - Triggers on a schedule.
    - Fetches data from APIs (Greenhouse, Lever, Ashby).
    - Sends raw job data to the Backend Service.
- **Workflows**:
    - `job_fetching_workflow`: Cron -> HTTP Request (Fetch APIs) -> HTTP Request (Send to Backend).

### 2. Backend Service (Node.js)
- **Role**: Processor & Storage.
- **Function**:
    - Receives raw job data.
    - Filters jobs based on criteria.
    - Deduplicates against the database.
    - Stores valid jobs in Supabase.

### 3. Supabase (PostgreSQL)
- **Role**: Persistent storage.
- **Tables**:
    - `jobs`: Stores job listings.
- **Security**: Row Level Security (RLS) can be enabled for secure access.

### 4. Job Sources (APIs)
- Greenhouse
- Lever
- Ashby

## Data Flow
1. **Cron Trigger**: n8n workflow starts on a schedule.
2. **Fetch**: n8n fetches data from job board APIs.
3. **Ingest**: n8n sends raw data to Backend Service (`/jobs/ingest`).
4. **Filter**: Backend Service filters jobs based on keywords and seniority.
5. **Deduplicate**: Backend Service checks against existing URLs in Supabase.
6. **Store**: Backend Service inserts new jobs into the `jobs` table.
