import { ShieldCheck, FileText, ExternalLink, BellRing, Sparkles } from "lucide-react";

export default function TrustBadgeBar() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "100% Officially Verified",
      desc: "Every listing is cross-checked against official Govt gazettes & notifications.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
    {
      icon: FileText,
      title: "Direct Notification PDF",
      desc: "One-click download of the genuine advertisement PDF directly from recruitment boards.",
      color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
      icon: ExternalLink,
      title: "Authentic Apply Links",
      desc: "Direct link to official portals (.gov.in, .nic.in, .res.in) with zero intermediate redirection spam.",
      color: "text-purple-600 bg-purple-50 border-purple-200",
    },
    {
      icon: BellRing,
      title: "Instant Telegram Discovery",
      desc: "Real-time automated channel tracking delivers notifications before boards announce them widely.",
      color: "text-amber-600 bg-amber-50 border-amber-200",
    },
  ];

  return (
    <div className="bg-slate-50/80 border-y border-slate-200/80 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-orange-100 text-orange-700">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              The Bharat Job Alert Quality Guarantee
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            Unlike legacy aggregators, we verify eligibility, vacancy numbers, and fee tables from official PDFs.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:shadow-sm transition-shadow flex items-start gap-3.5"
            >
              <div className={`p-2.5 rounded-lg border shrink-0 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 leading-snug">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
