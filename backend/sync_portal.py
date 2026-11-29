"""
Portal Synchronization Engine
Merges seed verified jobs with newly scraped posts from Telegram,
deduplicates by advertisement/slug, updates verification status,
and writes directly to src/data/jobs.json and SQLite database.
"""

import json
import os
import sys
import sqlite3
from datetime import datetime

# Import collector
try:
    from telegram_collector import parse_channel_posts
except ImportError:
    from backend.telegram_collector import parse_channel_posts

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DATA_FILE = os.path.join(BASE_DIR, "src", "data", "jobs.json")
DB_FILE = os.path.join(BASE_DIR, "bharat_jobs.db")

# Import default curated jobs
from seed_database_jobs import CURATED_JOBS

def run_sync(fetch_live_telegram: bool = True):
    print("=" * 60)
    print("Starting Bharat Job Alert Data Synchronization...")
    print(f"Timestamp: {datetime.now().isoformat()}")
    print("=" * 60)

    jobs_by_id = {}

    # 1. Load curated verified jobs
    for job in CURATED_JOBS:
        jobs_by_id[job["id"]] = job

    # 2. Check existing src/data/jobs.json if exists
    if os.path.exists(SRC_DATA_FILE):
        try:
            with open(SRC_DATA_FILE, "r", encoding="utf-8") as f:
                existing = json.load(f)
                for item in existing:
                    if item["id"] not in jobs_by_id:
                        jobs_by_id[item["id"]] = item
            print(f"[Sync] Loaded {len(existing)} existing jobs from {SRC_DATA_FILE}")
        except Exception as e:
            print(f"[Sync] Error reading existing jobs: {e}")

    # 3. Scrape Telegram channel if enabled
    if fetch_live_telegram:
        try:
            telegram_jobs = parse_channel_posts("Governments_Jobs_Sarkari_Naukri")
            new_count = 0
            for tj in telegram_jobs:
                if tj["id"] not in jobs_by_id:
                    jobs_by_id[tj["id"]] = tj
                    new_count += 1
                else:
                    # Update fields if richer
                    if tj.get("telegram_source"):
                        jobs_by_id[tj["id"]]["telegram_source"] = tj["telegram_source"]
            print(f"[Sync] Fetched {len(telegram_jobs)} from Telegram. {new_count} new postings added.")
        except Exception as e:
            print(f"[Sync] Failed to fetch live telegram: {e}")

    final_jobs = list(jobs_by_id.values())

    # Sort jobs: OPEN first, then by vacancies and last date
    final_jobs.sort(key=lambda j: (j.get("application_status") != "OPEN", -j.get("total_vacancies", 0)))

    # Save to JSON
    os.makedirs(os.path.dirname(SRC_DATA_FILE), exist_ok=True)
    with open(SRC_DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(final_jobs, f, indent=2, ensure_ascii=False)
    print(f"[Sync] Successfully wrote {len(final_jobs)} jobs to {SRC_DATA_FILE}")

    # Save to SQLite
    sync_to_sqlite(final_jobs, DB_FILE)
    print("=" * 60)
    print("Synchronization Completed Successfully!")
    print("=" * 60)
    return len(final_jobs)

def sync_to_sqlite(jobs, db_path):
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()
    cur.execute("""
    CREATE TABLE IF NOT EXISTS jobs (
        id TEXT PRIMARY KEY,
        title TEXT,
        short_title TEXT,
        organization TEXT,
        org_code TEXT,
        category TEXT,
        state TEXT,
        all_india INTEGER,
        total_vacancies INTEGER,
        qualification_category TEXT,
        qualification_details TEXT,
        salary_range TEXT,
        salary_details TEXT,
        age_limit TEXT,
        application_fee TEXT,
        application_mode TEXT,
        start_date TEXT,
        last_date TEXT,
        exam_date TEXT,
        verification_status TEXT,
        application_status TEXT,
        official_website TEXT,
        official_notification_pdf TEXT,
        official_apply_url TEXT,
        telegram_source TEXT,
        telegram_post_id TEXT,
        selection_process TEXT,
        how_to_apply TEXT,
        tags TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    for j in jobs:
        cur.execute("""
        INSERT OR REPLACE INTO jobs (
            id, title, short_title, organization, org_code, category, state, all_india,
            total_vacancies, qualification_category, qualification_details, salary_range, salary_details,
            age_limit, application_fee, application_mode, start_date, last_date, exam_date,
            verification_status, application_status, official_website, official_notification_pdf,
            official_apply_url, telegram_source, telegram_post_id, selection_process, how_to_apply, tags
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            j.get("id"), j.get("title"), j.get("short_title", j.get("title")), j.get("organization"), j.get("org_code", "GOI"),
            j.get("category", "Central Govt"), j.get("state", "All India"), 1 if j.get("all_india", True) else 0,
            j.get("total_vacancies", 0), json.dumps(j.get("qualification_category", [])), j.get("qualification_details", ""),
            j.get("salary_range", ""), j.get("salary_details", ""), j.get("age_limit", ""), j.get("application_fee", ""),
            j.get("application_mode", "Online"), j.get("start_date", ""), j.get("last_date", ""), j.get("exam_date", ""),
            j.get("verification_status", "PENDING_VERIFICATION"), j.get("application_status", "OPEN"),
            j.get("official_website", ""), j.get("official_notification_pdf", ""), j.get("official_apply_url", ""),
            j.get("telegram_source", ""), j.get("telegram_post_id", ""), j.get("selection_process", ""),
            j.get("how_to_apply", ""), json.dumps(j.get("tags", []))
        ))

    conn.commit()
    conn.close()
    print(f"[Sync] SQLite database synchronized at {db_path}")

if __name__ == "__main__":
    run_sync()
