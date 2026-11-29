import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FileCheck2, Calendar, ExternalLink, ShieldCheck, Search, Building2 } from "lucide-react";

export const metadata = {
  title: "Admit Cards & Hall Tickets — Bharat Job Alert",
  description: "Download verified government exam admit cards, hall tickets, and city intimation slips.",
};

const ADMIT_CARDS = [
  {
    id: "ssc-cgl-tier-1-admit-card",
    title: "SSC CGL 2026 Tier-I Computer Based Test (CBT) Admit Card",
    organization: "Staff Selection Commission (SSC)",
    examDate: "September 2026",
    status: "RELEASED",
    directUrl: "https://ssc.gov.in/login",
    zones: "NR, CR, WR, ER, SR, KKR, MPR, NER, NWR",
  },
  {
    id: "rrb-ntpc-cbt-1-hall-ticket",
    title: "RRB NTPC (CEN 05/2026) City Intimation Slip & Exam Date Notice",
    organization: "Railway Recruitment Boards",
    examDate: "February - March 2027",
    status: "COMING_SOON",
    directUrl: "https://www.rrbapply.gov.in/",
    zones: "All 21 RRB Regions",
  },
  {
    id: "mppsc-prelims-hall-ticket",
    title: "MPPSC State Service Prelims 2026 Entry Pass & Exam Centre Allotment",
    organization: "Madhya Pradesh Public Service Commission",
    examDate: "15 March 2027",
    status: "COMING_SOON",
    directUrl: "https://mppsc.mp.gov.in/",
    zones: "55 MP District Headquarters",
  },
  {
    id: "ibps-po-mains-admit-card",
    title: "IBPS PO / MT-XV Online Main Examination Call Letter",
    organization: "Institute of Banking Personnel Selection",
    examDate: "November 2026",
    status: "RELEASED",
    directUrl: "https://www.ibps.in/",
    zones: "Pan-India Online Test Centers",
  },
  {
    id: "iaf-afcat-call-letter",
    title: "Indian Air Force AFCAT 01/2027 Admit Card & Exam Slot Allotment",
    organization: "Indian Air Force",
    examDate: "February 2027",
    status: "COMING_SOON",
    directUrl: "https://afcat.cdac.in/",
    zones: "All AFCAT Test Locations",
  },
];

export default function AdmitCardsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <div className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            <FileCheck2 className="w-4 h-4" />
            <span>Official Examination Passes</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Government Exam Admit Cards & Hall Tickets
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Direct authenticated login links to download your official exam hall tickets, check exam center city slips, and view reporting timing.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADMIT_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    {card.organization}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      card.status === "RELEASED"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : "bg-amber-100 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {card.status === "RELEASED" ? "Available Now" : "Announced Soon"}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                  {card.title}
                </h3>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Exam Date:</span>
                    <strong className="text-slate-800">{card.examDate}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Coverage:</span>
                    <span className="text-slate-700">{card.zones}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <a
                  href={card.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl transition"
                >
                  <span>Download Hall Ticket</span>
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
