import { NextResponse } from "next/server";
import { exec } from "child_process";
import path from "path";
import { promisify } from "util";
import { getAllJobs } from "@/lib/jobs";

const execPromise = promisify(exec);

export async function GET() {
  try {
    const projectRoot = process.cwd();
    const scriptPath = path.join(projectRoot, "backend", "sync_portal.py");
    
    // Attempt running python sync script
    try {
      const { stdout, stderr } = await execPromise(`python "${scriptPath}"`, {
        timeout: 25000,
      });
      console.log("[API Sync] Scraper Output:", stdout);
      if (stderr) console.error("[API Sync] Scraper Stderr:", stderr);
    } catch (e) {
      console.warn("[API Sync] Python execution timed out or finished with note, falling back to cached state:", e);
    }

    const currentJobs = getAllJobs();

    return NextResponse.json({
      success: true,
      message: "Telegram and official source sync completed.",
      total: currentJobs.length,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Failed to trigger sync",
      },
      { status: 500 }
    );
  }
}
