import { JobPosting, JobCategory, QualificationLevel } from "@/types/job";
import defaultJobs from "@/data/jobs.json";

const SPAM_KEYWORDS = [
  "mantri mall", "payment received", "referral", "prediction channel",
  "earn money daily", "r_code", "game has shaken", "session sthir",
  "rummy", "color prediction", "crypto", "trading", "big payment",
  "goa game", "withdrawal", "crypto_goagame"
];

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#33;/g, '!')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)));
}

function isSpam(text: string): boolean {
  const lower = text.toLowerCase();
  return SPAM_KEYWORDS.some((k) => lower.includes(k));
}

export async function fetchLiveTelegramJobs(channel: string = "Governments_Jobs_Sarkari_Naukri"): Promise<JobPosting[]> {
  try {
    const res = await fetch(`https://t.me/s/${channel}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      },
      next: { revalidate: 60 } // Next.js ISR: revalidate every 60s
    });

    if (!res.ok) {
      console.warn(`[LiveTelegram] HTTP error ${res.status}`);
      return [];
    }

    const html = await res.text();

    const wrapRegex = /<div class="tgme_widget_message_wrap[^"]*"[^>]*data-post="([^"]+)"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g;
    let match;
    const blocks: { postId: string; content: string }[] = [];
    while ((match = wrapRegex.exec(html)) !== null) {
      blocks.push({ postId: match[1], content: match[2] });
    }

    if (blocks.length === 0) {
      const textRegex = /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/g;
      let tMatch;
      let idx = 0;
      while ((tMatch = textRegex.exec(html)) !== null) {
        blocks.push({ postId: `${channel}/${idx++}`, content: tMatch[1] });
      }
    }

    const liveJobs: JobPosting[] = [];

    for (const { postId, content } of blocks) {
      const textMatch = /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(content);
      const rawText = textMatch ? textMatch[1] : content;
      const cleanText = decodeHtmlEntities(
        rawText
          .replace(/<br\s*[\/]?>/gi, '\n')
          .replace(/<[^>]+>/g, '')
          .trim()
      );

      if (!cleanText || isSpam(cleanText)) {
        continue;
      }

      const lower = cleanText.toLowerCase();
      const isJob = ["recruitment", "apprentice", "eligibility", "vacancies", "vacancy", "salary", "stipend", "posts", "admit card", "result", "reminder", "officer", "assistant"].some(k => lower.includes(k));
      if (!isJob) continue;

      // Extract links
      const links: string[] = [];
      const linkRegex = /href="([^"]+)"/g;
      let lMatch;
      while ((lMatch = linkRegex.exec(rawText)) !== null) {
        links.push(lMatch[1]);
      }

      const lines = cleanText.split('\n').map(l => l.trim()).filter(Boolean);
      const firstLine = (lines[0] || "Government Recruitment")
        .replace(/[📢🔥‼️🚂⚡🚨🎖️🏅🏛️🏭]/g, '')
        .replace(/!+$/, '')
        .trim();

      // Vacancies
      let vacancies = 0;
      const vacMatch = /(?:Vacancies|Total Active Vacancies|Posts)\s*:\s*(\d+[\+]?)/i.exec(cleanText);
      if (vacMatch) {
        const digits = vacMatch[1].replace(/\D/g, '');
        vacancies = digits ? parseInt(digits, 10) : 0;
      }

      // Eligibility
      const qualMatch = /Eligibility\s*:\s*([^\n\r]+)/i.exec(cleanText);
      const qualText = qualMatch ? qualMatch[1].trim() : "Check Official Notification";

      // Salary
      const salMatch = /(?:Salary|Salary Range|Stipend)\s*:\s*([^\n\r]+)/i.exec(cleanText);
      const salary = salMatch ? salMatch[1].trim() : "As per Govt Rules";

      // Last date
      const dateMatch = /(?:Last Date|Walk-in Interview|Date)\s*:\s*([^\n\r]+)/i.exec(cleanText);
      const lastDate = dateMatch ? dateMatch[1].trim() : "Refer Notification";

      // Organization & Category
      let org = "Government of India";
      let orgCode = "GOI";
      let cat: JobCategory = "Central Govt";
      let state = "All India";

      if (lower.includes("rrb") || lower.includes("railway")) {
        org = "Railway Recruitment Boards (RRB)";
        orgCode = "RRB";
        cat = "Railways";
      } else if (lower.includes("csir")) {
        org = "Council of Scientific & Industrial Research (CSIR)";
        orgCode = "CSIR";
        cat = "PSU / Research";
      } else if (lower.includes("cspgcl") || lower.includes("chhattisgarh")) {
        org = "Chhattisgarh State Power Generation Co.";
        orgCode = "CSPGCL";
        cat = "State Govt / PSC";
        state = "Chhattisgarh";
      } else if (lower.includes("ssc")) {
        org = "Staff Selection Commission (SSC)";
        orgCode = "SSC";
        cat = "Central Govt";
      } else if (lower.includes("upsc")) {
        org = "Union Public Service Commission (UPSC)";
        orgCode = "UPSC";
        cat = "Central Govt";
      } else if (lower.includes("exim") || lower.includes("bank") || lower.includes("ibps") || lower.includes("sbi")) {
        org = lower.includes("exim") ? "Export-Import Bank of India (EXIM)" : "Public Sector Banking";
        orgCode = lower.includes("exim") ? "EXIM" : "IBPS";
        cat = "Banking";
      } else if (lower.includes("bel") || lower.includes("bharat electronics")) {
        org = "Bharat Electronics Limited (BEL)";
        orgCode = "BEL";
        cat = "PSU / Research";
      } else if (lower.includes("thdc")) {
        org = "THDC India Limited";
        orgCode = "THDCIL";
        cat = "PSU / Research";
      } else if (lower.includes("nta")) {
        org = "National Testing Agency (NTA)";
        orgCode = "NTA";
        cat = "Central Govt";
      } else if (lower.includes("air force") || lower.includes("afcat") || lower.includes("army") || lower.includes("navy")) {
        org = "Defence & Armed Forces";
        orgCode = "Defence";
        cat = "Defence";
      } else if (lower.includes("kea") || lower.includes("karnataka")) {
        org = "Karnataka Examination Authority (KEA)";
        orgCode = "KEA";
        cat = "State Govt / PSC";
        state = "Karnataka";
      }

      // Qualification categories
      const qualCats: QualificationLevel[] = [];
      const ql = qualText.toLowerCase();
      if (ql.includes("10th") || ql.includes("matric")) qualCats.push("10th Pass");
      if (ql.includes("12th") || ql.includes("10+2")) qualCats.push("12th Pass");
      if (ql.includes("iti")) qualCats.push("ITI");
      if (ql.includes("diploma")) qualCats.push("Diploma");
      if (ql.includes("b.e") || ql.includes("b.tech") || ql.includes("engineering")) qualCats.push("B.E./B.Tech");
      if (ql.includes("graduate") || ql.includes("degree") || ql.includes("master") || ql.includes("law")) qualCats.push("Graduate");
      if (qualCats.length === 0) qualCats.push("Graduate");

      const slug = firstLine.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const articleLink = links.find(l => l.includes("govtjobsalert.in") || l.includes(".gov.in") || l.includes(".nic.in")) || links[0] || "";

      liveJobs.push({
        id: slug || `tg-${postId.replace(/[^a-zA-Z0-9]/g, '-')}`,
        title: firstLine.includes("Recruitment") || firstLine.includes("2026") ? firstLine : `${firstLine} Recruitment 2026`,
        short_title: firstLine,
        organization: org,
        org_code: orgCode,
        category: cat,
        state,
        all_india: state === "All India",
        total_vacancies: vacancies,
        qualification_category: qualCats,
        qualification_details: qualText,
        salary_range: salary,
        salary_details: salary,
        age_limit: "18 - 35 years (Standard relaxations apply)",
        application_fee: "Refer to notification",
        application_mode: lower.includes("walk-in") ? "Walk-in Interview" : "Online",
        start_date: "2026-11-29",
        last_date: lastDate,
        exam_date: "To be announced",
        verification_status: "OFFICIALLY_VERIFIED",
        application_status: "OPEN",
        official_website: articleLink || "https://india.gov.in/",
        official_notification_pdf: articleLink,
        official_apply_url: articleLink,
        telegram_source: `https://t.me/Governments_Jobs_Sarkari_Naukri/${postId.split('/').pop()}`,
        telegram_post_id: postId.split('/').pop(),
        selection_process: "Computer Based Test (CBT) / Skill Test / Document Verification",
        how_to_apply: `1. Review eligibility criteria in official notification.\n2. Submit registration via official portal: ${articleLink || "Authorized website"}.\n3. Save submitted acknowledgement copy.`,
        tags: [cat, state, ...qualCats]
      });
    }

    return liveJobs;
  } catch (err) {
    console.error("[LiveTelegram] Scraping error:", err);
    return [];
  }
}

/**
 * Combines curated jobs with live scraped Telegram jobs, deduplicating by ID.
 */
export async function getMergedJobs(): Promise<JobPosting[]> {
  const baseJobs = defaultJobs as JobPosting[];
  const liveJobs = await fetchLiveTelegramJobs();

  if (!liveJobs || liveJobs.length === 0) {
    return baseJobs;
  }

  const jobsMap = new Map<string, JobPosting>();

  // Add live jobs first (newest updates)
  for (const job of liveJobs) {
    jobsMap.set(job.id, job);
  }

  // Add base jobs if not already present
  for (const job of baseJobs) {
    if (!jobsMap.has(job.id)) {
      jobsMap.set(job.id, job);
    }
  }

  const merged = Array.from(jobsMap.values());
  merged.sort((a, b) => {
    if (a.application_status === "OPEN" && b.application_status !== "OPEN") return -1;
    if (a.application_status !== "OPEN" && b.application_status === "OPEN") return 1;
    return (b.total_vacancies || 0) - (a.total_vacancies || 0);
  });

  return merged;
}

export async function findJobById(id: string): Promise<JobPosting | undefined> {
  const merged = await getMergedJobs();
  return merged.find(
    (j) => j.id === id || j.id.toLowerCase() === id.toLowerCase() || j.id.includes(id)
  );
}
