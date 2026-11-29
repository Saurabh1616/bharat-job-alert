import { NextRequest, NextResponse } from "next/server";
import { getAllJobs, filterJobs } from "@/lib/jobs";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || undefined;
  const category = searchParams.get("category") || undefined;
  const qualification = searchParams.get("qualification") || undefined;
  const state = searchParams.get("state") || undefined;
  const status = searchParams.get("status") || undefined;

  const all = getAllJobs();
  const filtered = filterJobs(all, {
    searchQuery: q,
    category,
    qualification,
    state,
    status,
  });

  return NextResponse.json({
    total: filtered.length,
    jobs: filtered,
  });
}
