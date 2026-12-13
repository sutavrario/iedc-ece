import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  DollarSign,
  FileText,
  Globe,
  IndianRupee,
  Info,
  Layers,
  UserCheck,
  Users,
} from "lucide-react";

const xensaraProject = {
  number: "1",
  title: "Xensara Inc., USA",
  badge: "International RF Simulation",
  badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  projectTitle:
    "Verification of the efficacy of an existing RF structure design through electromagnetic (CST) simulation.",
  organization: "Xensara Inc., Milpitas, California, USA.",
  institution: "Institute of Engineering & Management (IEM).",
  duration: "20 May 2026 – 20 June 2026",
  amount: "$400 (40 hours × $10/hour)",
  team: [
    { name: "Dr. Tapas Chakravarty", role: "Senior Professor, ECE" },
    { name: "Dr. Arindam Deb", role: "Professor, ECE" },
    { name: "Dr. Soham Ghosh", role: "Associate Professor, ECE" },
  ],
  scope: [
    "RF structure design and electromagnetic simulation using CST.",
    "Optimization of resonant frequency to 8.1 MHz.",
    "Complex input impedance analysis.",
    "Analysis of polyimide dielectric thicknesses of 25 and 50 µm.",
    "Comparison of simulation results with experimental data.",
    "Simulation boundary conditions and mesh analysis.",
  ],
};

const saracaProject = {
  number: "2",
  title: "SARACA Solutions",
  badge: "Independent Professional Consultancy",
  badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
  organization: "SARACA Solutions, Noida, Uttar Pradesh.",
  consultant: "Dr. Tapas Chakravarty, Senior Professor, Department of ECE, IEM.",
  designation: "Principal Scientific Advisor",
  consultancyType: "Independent professional consultancy",
  duration: "1 May 2026 – 1 May 2027",
  amount: "₹1,50,000 per quarter (₹6,00,000 annually)",
  representative: "Kuldeep Tyagi, CEO & Managing Director",
  confirmationDate: "14 May 2026",
  scope: [
    "Strategic scientific guidance to the leadership team.",
    "Reviewing electronics and embedded systems projects.",
    "Representing the company at industry conferences and events.",
    "Engaging with clients in India and overseas.",
  ],
};

const greenAiProject = {
  number: "3",
  title: "GreenAI Services Private Limited",
  badge: "Proposed Engagement",
  badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  organization: "GreenAI Services Pvt. Ltd., Kolkata.",
  consultant: "Prof. Samiran Chattopadhyay",
  academicDesignation:
    "Research Professor and Director, Research & Development, University of Engineering and Management.",
  proposedDesignation: "Technical Consultant",
  consultancyType: "Part-time technical consultancy",
  proposedStartDate: "1 July 2026",
  duration: "1 year",
  amount: "₹50,000 per month (₹6,00,000 annually)",
  representative: "Prasenjit Majumder, Executive Director & Principal Scientist",
  proposalLetterDate: "30 June 2026",
  status:
    "Proposed engagement; formal consent requested. Detailed scope of work is not specified.",
};

const financialSummary = [
  { organization: "Xensara Inc.", value: "$400", note: "40 hours × $10/hour" },
  {
    organization: "SARACA Solutions",
    value: "₹6,00,000 annually",
    note: "₹1,50,000 per quarter (Independent consultancy)",
  },
  {
    organization: "GreenAI Services",
    value: "₹6,00,000 annually (proposed)",
    note: "₹50,000 per month (Proposed engagement)",
  },
];

export default function Consultancy() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-14 sm:py-20">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Badge className="mb-4 bg-blue-500/20 text-blue-200 border border-blue-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              Innovation &amp; Research • IEDC ECE Lab
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Consultancy Details{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-300 to-indigo-200">
                – IEDC ECE Lab
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
              Faculty-led industry consultancy, electromagnetic simulation, strategic advisory, and technical research engagements across India and the United States.
            </p>

            {/* Quick Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Briefcase className="w-4 h-4" />
                  <span>Total Engagements</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">3 Organizations</div>
                <div className="text-xs text-slate-300 mt-0.5">India &amp; USA Collaborations</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <IndianRupee className="w-4 h-4" />
                  <span>Combined Value</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  ₹12,00,000 + $400
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Includes proposed &amp; independent consultancy
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Globe className="w-4 h-4" />
                  <span>Focus Areas</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  RF, Embedded &amp; AI
                </div>
                <div className="text-xs text-slate-300 mt-0.5">CST Simulation &amp; Technical Advisory</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Consultancy Cards */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* 1. Xensara Inc., USA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-white border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-blue-700 to-indigo-600" />
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-900 text-white text-xs font-bold">
                        {xensaraProject.number}
                      </span>
                      <Badge className={`${xensaraProject.badgeClass} border font-semibold`}>
                        {xensaraProject.badge}
                      </Badge>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {xensaraProject.title}
                    </h2>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-right">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                      Consultancy Amount
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-blue-950">
                      {xensaraProject.amount}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Project Title
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    {xensaraProject.projectTitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      <Building2 className="w-3.5 h-3.5 text-blue-700" />
                      Organization
                    </div>
                    <div className="font-semibold text-slate-800">{xensaraProject.organization}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      <Layers className="w-3.5 h-3.5 text-blue-700" />
                      Institution
                    </div>
                    <div className="font-semibold text-slate-800">{xensaraProject.institution}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-700" />
                      Duration
                    </div>
                    <div className="font-semibold text-slate-800">{xensaraProject.duration}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-700" />
                      Project Team
                    </h3>
                    <div className="space-y-2.5">
                      {xensaraProject.team.map((member) => (
                        <div
                          key={member.name}
                          className="p-3 rounded-xl bg-blue-50/50 border border-blue-100"
                        >
                          <div className="font-bold text-slate-900 text-sm">{member.name}</div>
                          <div className="text-xs text-slate-600">{member.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      Scope of Work
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {xensaraProject.scope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-700 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 2. SARACA Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-white border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600" />
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-900 text-white text-xs font-bold">
                        {saracaProject.number}
                      </span>
                      <Badge className={`${saracaProject.badgeClass} border font-semibold`}>
                        {saracaProject.badge}
                      </Badge>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {saracaProject.title}
                    </h2>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-right">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      Consultancy Amount
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-indigo-950">
                      {saracaProject.amount}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Organization
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.organization}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Consultant
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.consultant}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Designation
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.designation}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Consultancy Type
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.consultancyType}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Duration
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.duration}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Confirmation Letter Date
                    </div>
                    <div className="font-semibold text-slate-800">{saracaProject.confirmationDate}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-800 mb-1.5">
                      <UserCheck className="w-4 h-4" />
                      Company Representative
                    </div>
                    <div className="font-bold text-slate-900 text-sm sm:text-base">
                      {saracaProject.representative}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      Scope of Work
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {saracaProject.scope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-700 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 3. GreenAI Services Private Limited */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-white border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-amber-500 to-orange-500" />
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-700 text-white text-xs font-bold">
                        {greenAiProject.number}
                      </span>
                      <Badge className={`${greenAiProject.badgeClass} border font-semibold`}>
                        {greenAiProject.badge}
                      </Badge>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {greenAiProject.title}
                    </h2>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-right">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                      Consultancy Amount
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-amber-950">
                      {greenAiProject.amount}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Organization
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.organization}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Consultant
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.consultant}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Proposed Designation
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.proposedDesignation}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 sm:col-span-2 lg:col-span-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Academic Designation
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.academicDesignation}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Consultancy Type
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.consultancyType}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Proposed Start Date
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.proposedStartDate}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Duration
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.duration}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Proposal Letter Date
                    </div>
                    <div className="font-semibold text-slate-800">{greenAiProject.proposalLetterDate}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5 p-4 rounded-2xl bg-amber-50/60 border border-amber-100">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 mb-1.5">
                      <UserCheck className="w-4 h-4" />
                      Company Representative
                    </div>
                    <div className="font-bold text-slate-900 text-sm sm:text-base">
                      {greenAiProject.representative}
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <FileText className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Engagement Status
                      </div>
                      <p className="text-sm text-slate-700 font-medium">{greenAiProject.status}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Financial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white border-0 rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden">
              <CardContent className="p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <Badge className="mb-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
                      Financial Overview
                    </Badge>
                    <h2 className="text-2xl sm:text-3xl font-extrabold">Financial Summary</h2>
                  </div>
                  <div className="px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-right">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      Combined Consultancy Value
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-white">
                      ₹12,00,000 + $400
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {financialSummary.map((item) => (
                    <div
                      key={item.organization}
                      className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-200 mb-1">
                        {item.value.includes("$") ? (
                          <DollarSign className="w-4 h-4 text-emerald-300" />
                        ) : (
                          <IndianRupee className="w-4 h-4 text-emerald-300" />
                        )}
                        <span>{item.organization}</span>
                      </div>
                      <div className="text-lg sm:text-xl font-extrabold text-white mb-1">
                        {item.value}
                      </div>
                      <div className="text-xs text-slate-300">{item.note}</div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 text-xs sm:text-sm text-blue-100">
                  <Info className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                  <p>
                    <strong>Note:</strong> Combined Consultancy Value (₹12,00,000 + $400) includes proposed and independent faculty consultancy amounts. This does not represent confirmed lab revenue.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
