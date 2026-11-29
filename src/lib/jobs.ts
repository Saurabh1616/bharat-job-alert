import { JobPosting, JobFilters } from "@/types/job";
import jobsData from "@/data/jobs.json";

export function getAllJobs(): JobPosting[] {
  return jobsData as JobPosting[];
}

export function getJobById(id: string): JobPosting | undefined {
  const all = getAllJobs();
  return all.find((j) => j.id === id || j.id.toLowerCase() === id.toLowerCase());
}

export function filterJobs(jobs: JobPosting[], filters: JobFilters): JobPosting[] {
  return jobs.filter((job) => {
    // Search query match
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase().trim();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchOrg = job.organization.toLowerCase().includes(q);
      const matchCat = job.category.toLowerCase().includes(q);
      const matchQual = job.qualification_details.toLowerCase().includes(q);
      const matchState = job.state.toLowerCase().includes(q);
      const matchTags = job.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchOrg && !matchCat && !matchQual && !matchState && !matchTags) {
        return false;
      }
    }

    // Category match
    if (filters.category && filters.category !== "All") {
      if (job.category !== filters.category) return false;
    }

    // Qualification match
    if (filters.qualification && filters.qualification !== "All") {
      const hasQual = job.qualification_category.includes(filters.qualification as any);
      if (!hasQual) return false;
    }

    // State match
    if (filters.state && filters.state !== "All") {
      if (filters.state === "All India") {
        if (!job.all_india) return false;
      } else {
        if (job.state !== filters.state && !job.all_india) return false;
      }
    }

    // Status match
    if (filters.status && filters.status !== "All") {
      if (job.application_status !== filters.status) return false;
    }

    return true;
  });
}

export function getJobStatistics() {
  const jobs = getAllJobs();
  const totalVacancies = jobs.reduce((sum, j) => sum + (j.total_vacancies || 0), 0);
  const verifiedCount = jobs.filter((j) => j.verification_status === "OFFICIALLY_VERIFIED").length;
  const centralCount = jobs.filter((j) => j.category === "Central Govt").length;
  const railwayCount = jobs.filter((j) => j.category === "Railways").length;
  const bankCount = jobs.filter((j) => j.category === "Banking").length;
  const defenceCount = jobs.filter((j) => j.category === "Defence").length;

  return {
    totalJobs: jobs.length,
    totalVacancies,
    verifiedCount,
    centralCount,
    railwayCount,
    bankCount,
    defenceCount,
  };
}
