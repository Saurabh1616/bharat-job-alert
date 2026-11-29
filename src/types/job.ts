export type VerificationStatus = "OFFICIALLY_VERIFIED" | "PENDING_VERIFICATION" | "EXPIRED";

export type ApplicationStatus = "OPEN" | "CLOSING_SOON" | "UPCOMING" | "CLOSED";

export type JobCategory = 
  | "Central Govt"
  | "Railways"
  | "Banking"
  | "Defence"
  | "State Govt / PSC"
  | "PSU / Research"
  | "Teaching"
  | "Police";

export type QualificationLevel =
  | "10th Pass"
  | "12th Pass"
  | "ITI"
  | "Diploma"
  | "Graduate"
  | "B.E./B.Tech"
  | "Post Graduate";

export interface JobPosting {
  id: string;
  title: string;
  short_title: string;
  organization: string;
  org_code: string;
  category: JobCategory;
  state: string;
  all_india: boolean;
  total_vacancies: number;
  qualification_category: QualificationLevel[];
  qualification_details: string;
  salary_range: string;
  salary_details: string;
  age_limit: string;
  application_fee: string;
  application_mode: "Online" | "Offline" | "Walk-in Interview";
  start_date: string;
  last_date: string;
  exam_date: string;
  verification_status: VerificationStatus;
  application_status: ApplicationStatus;
  official_website: string;
  official_notification_pdf: string;
  official_apply_url: string;
  telegram_source?: string;
  telegram_post_id?: string;
  selection_process: string;
  how_to_apply: string;
  tags: string[];
  first_detected_at?: string;
  last_verified_at?: string;
}

export interface JobFilters {
  searchQuery?: string;
  category?: string;
  qualification?: string;
  state?: string;
  status?: string;
}
