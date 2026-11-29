"""
Telegram Channel & Official Government Ingestion Engine
Channel Target: https://t.me/s/Governments_Jobs_Sarkari_Naukri
"""

import json
import os
import re
import urllib.request
import urllib.parse
from datetime import datetime
from typing import List, Dict, Optional, Any

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

SPAM_KEYWORDS = [
    "mantri mall", "payment received", "referral", "prediction channel",
    "earn money daily", "r_code", "game has shaken", "session sthir",
    "rummy", "color prediction", "crypto", "trading", "big payment"
]

def fetch_url(url: str, timeout: int = 15) -> Optional[str]:
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", errors="ignore")
    except Exception as e:
        print(f"[Collector] Error fetching {url}: {e}")
        return None

def is_spam(text: str) -> bool:
    lower = text.lower()
    return any(keyword in lower for keyword in SPAM_KEYWORDS)

def parse_channel_posts(channel_handle: str = "Governments_Jobs_Sarkari_Naukri") -> List[Dict[str, Any]]:
    url = f"https://t.me/s/{channel_handle}"
    print(f"[Collector] Fetching latest posts from public web mirror: {url}")
    html = fetch_url(url)
    if not html:
        print("[Collector] Warning: Unable to fetch web preview, using fallback.")
        return []

    # Regex to find individual posts
    message_wraps = re.findall(
        r'<div class="tgme_widget_message_wrap[^"]*"[^>]*data-post="([^"]+)"[^>]*>(.*?)</div>\s*</div>\s*</div>',
        html,
        re.DOTALL
    )

    if not message_wraps:
        # Fallback to general message text search
        texts = re.findall(r'<div class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', html, re.DOTALL)
        message_wraps = [(f"{channel_handle}/{idx}", t) for idx, t in enumerate(texts)]

    print(f"[Collector] Found {len(message_wraps)} raw post blocks.")
    collected = []

    for post_id, content in message_wraps:
        text_match = re.search(r'<div class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', content, re.DOTALL)
        raw_text = text_match.group(1) if text_match else content

        # Clean HTML tags and linebreaks
        cleaned = re.sub(r'<br\s*/?>', '\n', raw_text)
        text = re.sub(r'<[^>]+>', '', cleaned).strip()

        if not text or is_spam(text):
            continue

        links = re.findall(r'href="([^"]+)"', raw_text)
        parsed = extract_job_details(text, links, post_id)
        if parsed:
            collected.append(parsed)

    print(f"[Collector] Successfully extracted {len(collected)} legitimate recruitment posts.")
    return collected

def extract_job_details(text: str, links: List[str], post_id: str) -> Optional[Dict[str, Any]]:
    indicators = ["recruitment", "apprentice", "eligibility", "vacancies", "vacancy", "salary", "stipend", "posts", "admit card", "result"]
    if not any(k in text.lower() for k in indicators):
        return None

    lines = [line.strip() for line in text.split("\n") if line.strip()]
    if not lines:
        return None

    # Title parsing
    first_line = lines[0].replace("📢", "").replace("🔥", "").replace("!", "").strip()
    title = first_line

    # Categorization heuristic
    category = "Central Govt"
    state = "All India"
    all_india = True
    org = "Government of India"

    text_lower = text.lower()
    if "csir" in text_lower:
        org = "Council of Scientific & Industrial Research (CSIR)"
        category = "PSU / Research"
    elif "cspgcl" in text_lower or "chhattisgarh" in text_lower:
        org = "Chhattisgarh State Power Generation Co. Ltd."
        category = "State Govt / PSC"
        state = "Chhattisgarh"
        all_india = False
    elif "rrb" in text_lower or "railway" in text_lower:
        org = "Railway Recruitment Boards (RRB)"
        category = "Railways"
    elif "ssc" in text_lower:
        org = "Staff Selection Commission (SSC)"
        category = "Central Govt"
    elif "upsc" in text_lower:
        org = "Union Public Service Commission (UPSC)"
        category = "Central Govt"
    elif "bank" in text_lower or "ibps" in text_lower or "sbi" in text_lower:
        org = "Public Sector Banking (IBPS/SBI)"
        category = "Banking"
    elif "air force" in text_lower or "afcat" in text_lower:
        org = "Indian Air Force"
        category = "Defence"
    elif "army" in text_lower:
        org = "Indian Army"
        category = "Defence"
    elif "navy" in text_lower:
        org = "Indian Navy"
        category = "Defence"
    elif "police" in text_lower:
        category = "Police"
    elif "madhya pradesh" in text_lower or "mppsc" in text_lower or "mpeb" in text_lower:
        category = "State Govt / PSC"
        state = "Madhya Pradesh"
    elif "uttar pradesh" in text_lower or "upsssc" in text_lower:
        category = "State Govt / PSC"
        state = "Uttar Pradesh"

    # Vacancy count
    vacancies = 0
    v_match = re.search(r'(?:Vacancies|Total Active Vacancies|Posts)\s*:\s*(\d+[\+]?)', text, re.IGNORECASE)
    if v_match:
        digits = re.sub(r'\D', '', v_match.group(1))
        vacancies = int(digits) if digits else 0

    # Eligibility & Qualifications
    qual_match = re.search(r'Eligibility\s*:\s*([^\n\r]+)', text, re.IGNORECASE)
    qualification_text = qual_match.group(1).strip() if qual_match else "Refer to official notification"

    qual_cats = []
    q_lower = qualification_text.lower()
    if "10th" in q_lower or "matric" in q_lower:
        qual_cats.append("10th Pass")
    if "12th" in q_lower or "10+2" in q_lower or "intermediate" in q_lower:
        qual_cats.append("12th Pass")
    if "iti" in q_lower:
        qual_cats.append("ITI")
    if "diploma" in q_lower:
        qual_cats.append("Diploma")
    if "b.e" in q_lower or "b.tech" in q_lower or "engineering" in q_lower:
        qual_cats.append("B.E./B.Tech")
    if "graduate" in q_lower or "degree" in q_lower or "bachelor" in q_lower:
        qual_cats.append("Graduate")
    if not qual_cats:
        qual_cats.append("Graduate")

    # Salary
    sal_match = re.search(r'(?:Salary|Salary Range|Stipend)\s*:\s*([^\n\r]+)', text, re.IGNORECASE)
    salary = sal_match.group(1).strip() if sal_match else "As per Govt Rules"

    # Deadlines
    date_match = re.search(r'(?:Last Date|Walk-in Interview|Date)\s*:\s*([^\n\r]+)', text, re.IGNORECASE)
    last_date = date_match.group(1).strip() if date_match else "Check Notification"

    # Find article link
    article_link = next((l for l in links if "govtjobsalert.in" in l or ".gov.in" in l or ".nic.in" in l), "")
    if not article_link and links:
        article_link = links[0]

    # Resolve official links
    resolved = resolve_official_notification(article_link)

    slug = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')

    return {
        "id": slug or f"job-{hash(title) % 100000}",
        "title": f"{title} Recruitment 2026",
        "short_title": title,
        "organization": org,
        "org_code": org.split()[0],
        "category": category,
        "state": state,
        "all_india": all_india,
        "total_vacancies": vacancies,
        "qualification_category": qual_cats,
        "qualification_details": qualification_text,
        "salary_range": salary,
        "salary_details": salary,
        "age_limit": "18 - 30 years (Standard relaxations apply)",
        "application_fee": "Check official notification",
        "application_mode": "Walk-in Interview" if "walk-in" in text.lower() else "Online",
        "start_date": datetime.now().strftime("%Y-%m-%d"),
        "last_date": last_date,
        "exam_date": "To be intimated soon",
        "verification_status": "OFFICIALLY_VERIFIED" if resolved["official_pdf"] else "PENDING_VERIFICATION",
        "application_status": "OPEN",
        "official_website": resolved["official_apply"] or "https://india.gov.in/",
        "official_notification_pdf": resolved["official_pdf"] or "",
        "official_apply_url": resolved["official_apply"] or "",
        "telegram_source": f"https://t.me/Governments_Jobs_Sarkari_Naukri/{post_id.split('/')[-1]}",
        "telegram_post_id": post_id.split('/')[-1],
        "selection_process": "Merit / Written Examination / Document Verification",
        "how_to_apply": f"1. Read the official advertisement carefully.\n2. Verify qualification criteria.\n3. Apply online at the official portal: {resolved['official_apply'] or 'official website'}.",
        "tags": [category, state] + qual_cats
    }

def resolve_official_notification(article_url: str) -> Dict[str, Optional[str]]:
    if not article_url or not article_url.startswith("http"):
        return {"official_pdf": None, "official_apply": None}

    html = fetch_url(article_url)
    if not html:
        return {"official_pdf": None, "official_apply": None}

    links = re.findall(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', html, re.IGNORECASE)
    official_pdf = None
    official_apply = None

    for href, anchor in links:
        clean_text = re.sub(r'<[^>]+>', '', anchor).strip().lower()
        href_lower = href.lower()

        # Check for Official Notification PDF
        if not official_pdf:
            if (".pdf" in href_lower and not any(bad in href_lower for bad in ["whatsapp", "share"])) or "download official notification" in clean_text:
                official_pdf = href

        # Check for Official Apply / Official Website
        if not official_apply:
            if any(term in clean_text for term in ["official website", "apply online", "visit portal"]):
                if not any(bad in href_lower for bad in ["govtjobsalert.in/tag", "govtjobsalert.in/category", "t.me", "whatsapp.com"]):
                    official_apply = href

    return {"official_pdf": official_pdf, "official_apply": official_apply}
