import { NextResponse } from "next/server";
import { getMergedJobs, fetchLiveTelegramJobs } from "@/lib/telegramLive";

export async function GET() {
  try {
    const liveJobs = await fetchLiveTelegramJobs();
    const allMerged = await getMergedJobs();

    return NextResponse.json({
      success: true,
      message: `Telegram live sync complete. ${liveJobs.length} live channel announcements processed.`,
      liveCount: liveJobs.length,
      total: allMerged.length,
      timestamp: new Date().toISOString(),
      recentAlerts: liveJobs.slice(0, 3).map((j) => j.title),
    });
  } catch (err: any) {
    console.error("[API Sync] Live scan error:", err);
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Failed to trigger live sync",
      },
      { status: 500 }
    );
  }
}
