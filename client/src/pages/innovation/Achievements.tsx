import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Medal, Mic, Trophy, Users } from "lucide-react";
import asperImg from "@assets/asper.jpeg";

interface AchievementEntry {
  title: string;
  result: string;
  highlight?: boolean;
}

interface AchievementProject {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  accentGradient: string;
  image?: string;
  imageAlt?: string;
  achievements: AchievementEntry[];
  teamMembers: string[];
  projectPresenter?: string;
}

const ACHIEVEMENT_PROJECTS: AchievementProject[] = [
  {
    id: "asper",
    number: "1",
    name: "AsPER",
    subtitle: "Guided BOT",
    badge: "National & State Recognitions",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    accentGradient: "from-amber-500 to-orange-600",
    image: asperImg,
    imageAlt: "Team AsPER receiving the Tata Young Innovator award",
    achievements: [
      {
        title: "Tata Young Innovator",
        result: "Winner",
        highlight: true,
      },
      {
        title: "Viksit Bharat Young Leaders Dialogue – Design for Bharat",
        result: "Semifinalist (State Championship)",
      },
      {
        title: "SBI Youth Ideathon",
        result: "Finalist",
      },
    ],
    teamMembers: [
      "Tapas Dutta",
      "Punarbosu Panja",
      "Ahana Halder",
      "Paridhi Khandelwal",
      "Rishin Mukherjee",
      "Swarnavo De",
    ],
  },
  {
    id: "argus",
    number: "2",
    name: "ARGUS",
    subtitle: "Home Automation with Drone",
    badge: "2nd Runner Up & National Recognitions",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    accentGradient: "from-blue-600 to-indigo-600",
    achievements: [
      {
        title: "বাংলা ভাষায় বিজ্ঞান সম্মেলন",
        result: "2nd Runner Up",
        highlight: true,
      },
      {
        title: "Viksit Bharat Young Leaders Dialogue – Design for Bharat",
        result: "Semifinalist (State Championship)",
      },
      {
        title: "SBI Youth Ideathon",
        result: "Semifinalist",
      },
    ],
    teamMembers: [
      "Shreyasi Samui",
      "Richi Paul",
      "Punarbosu Panja",
      "Archisman Nebu",
    ],
  },
  {
    id: "edutech",
    number: "3",
    name: "EDUTECH",
    subtitle: "Learning Platform with Digital Twining",
    badge: "1st Runner Up",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    accentGradient: "from-emerald-500 to-teal-600",
    achievements: [
      {
        title: "বাংলা ভাষায় বিজ্ঞান সম্মেলন",
        result: "1st Runner Up",
        highlight: true,
      },
    ],
    teamMembers: ["Sutavra Mitra", "Srudyuti Dey"],
    projectPresenter: "Srudyuti Dey",
  },
  {
    id: "gesture-wheelchair",
    number: "4",
    name: "GESTURE CONTROL WHEELCHAIR",
    subtitle: "Assistive Robotics & Embedded Control",
    badge: "1st Place",
    badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
    accentGradient: "from-purple-600 to-indigo-600",
    achievements: [
      {
        title: "বাংলা ভাষায় বিজ্ঞান সম্মেলন",
        result: "1st",
        highlight: true,
      },
    ],
    teamMembers: [
      "Trinayanee Saha",
      "Sangita Kanta",
      "Koyel Bandyopadhyay",
      "Nayonika Sarkar",
      "Ashmit Bhadra",
    ],
  },
];

export default function Achievements() {
  const totalAwards = ACHIEVEMENT_PROJECTS.reduce(
    (sum, item) => sum + item.achievements.length,
    0
  );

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
            <Badge className="mb-4 bg-amber-400/20 text-amber-200 border border-amber-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              IEDC ECE Student Innovators
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Student{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-blue-300">
                Achievements
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
              National, state, and regional innovation awards, ideathon finals, and science conference honors won by IEDC ECE student teams.
            </p>

            {/* Quick Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Trophy className="w-4 h-4" />
                  <span>Winning Projects</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  {ACHIEVEMENT_PROJECTS.length} Projects
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Robotics, Drone IoT, Digital Twin &amp; Assistive Tech
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Award className="w-4 h-4" />
                  <span>Total Recognitions</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  {totalAwards} Honors
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Winners, Runners-up, Finalists &amp; Semifinalists
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Users className="w-4 h-4" />
                  <span>Competitions</span>
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  National &amp; State
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Tata, SBI, Viksit Bharat &amp; বাংলা ভাষায় বিজ্ঞান সম্মেলন
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievement Project Cards */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {ACHIEVEMENT_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="h-full"
            >
              <Card className="bg-white border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden h-full flex flex-col">
                <div className={`h-1.5 w-full bg-gradient-to-r ${project.accentGradient}`} />
                <CardContent className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold">
                          {project.number}
                        </span>
                        <Badge className={`${project.badgeClass} border font-semibold`}>
                          {project.badge}
                        </Badge>
                      </div>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {project.name}
                    </h2>
                    <p className="text-sm sm:text-base font-semibold text-blue-700 mt-1 mb-5">
                      {project.subtitle}
                    </p>

                    {project.image && (
                      <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-64 sm:h-72 object-cover object-[center_38%]"
                        />
                      </div>
                    )}

                    {/* Awards / Achievements List */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-600" />
                        <span>Achievements</span>
                      </div>

                      {project.achievements.map((item, aIdx) => (
                        <div
                          key={aIdx}
                          className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                            item.highlight
                              ? "bg-amber-50/70 border-amber-200/80"
                              : "bg-slate-50 border-slate-200/80"
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <Medal
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                item.highlight ? "text-amber-600" : "text-blue-700"
                              }`}
                            />
                            <span className="text-sm font-bold text-slate-900 leading-snug">
                              {item.title}
                            </span>
                          </div>
                          <Badge
                            className={`text-xs font-bold border shrink-0 ${
                              item.highlight
                                ? "bg-amber-500 text-white border-amber-600"
                                : "bg-white text-slate-800 border-slate-300"
                            }`}
                          >
                            {item.result}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Team Members & Presenter */}
                  <div className="pt-5 border-t border-slate-100 space-y-3">
                    {project.projectPresenter && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                        <Mic className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Project Presenter: {project.projectPresenter}</span>
                      </div>
                    )}

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2.5">
                        <Users className="w-3.5 h-3.5 text-blue-700" />
                        <span>Team Members</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.teamMembers.map((member) => (
                          <span
                            key={member}
                            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200"
                          >
                            {member}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
