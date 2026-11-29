import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Award, FileText, ExternalLink, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Recruitment Results & Answer Keys — Bharat Job Alert",
  description: "Check verified government recruitment results, official answer keys, cutoffs, and merit lists.",
};

const RESULTS_DATA = [
  {
    id: "ssc-cgl-tier-1-result",
    title: "SSC CGL 2026 Tier-I Cutoff Marks & Shortlisted Candidates List",
    organization: "Staff Selection Commission",
    declaredDate: "November 2026",
    type: "Result & Merit List",
    pdfUrl: "https://ssc.gov.in/",
  },
  {
    id: "india-post-gds-merit-list-4",
    title: "India Post GDS Schedule-II 4th Circle-Wise Shortlist / Merit List",
    organization: "Department of Posts",
    declaredDate: "November 2026",
    type: "Merit List",
    pdfUrl: "https://indiapostgdsonline.gov.in/",
  },
  {
    id: "upsc-cse-prelims-answer-key",
    title: "UPSC Civil Services Prelims Official Answer Key (GS Paper 1 & CSAT)",
    organization: "Union Public Service Commission",
    declaredDate: "October 2026",
    type: "Answer Key",
    pdfUrl: "https://upsc.gov.in/",
  },
  {
    id: "ibps-po-prelims-scorecard",
    title: "IBPS PO XV Preliminary Examination Scorecard & Marks",
    organization: "Institute of Banking Personnel Selection",
    declaredDate: "October 2026",
    type: "Scorecard",
    pdfUrl: "https://www.ibps.in/",
  },
  {
    id: "csir-nml-interview-results",
    title: "CSIR NML Walk-in Interview Selected Candidates Merit Notice",
    organization: "CSIR NML Jamshedpur",
    declaredDate: "Upcoming (Dec 2026)",
    type: "Merit List",
    pdfUrl: "https://nml.res.in/",
  },
];

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <div className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
            <Award className="w-4 h-4" />
            <span>Official Examination Outcomes</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Government Exam Results & Official Answer Keys
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Verified scorecards, cut-off marks, candidate selection lists, and provisional/final answer key PDFs.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESULTS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    {item.organization}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {item.type}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                  {item.title}
                </h3>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex justify-between">
                  <span>Declared:</span>
                  <strong className="text-slate-800">{item.declaredDate}</strong>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <a
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl transition"
                >
                  <span>Check Result / PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
