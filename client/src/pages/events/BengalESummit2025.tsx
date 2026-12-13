import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  MapPin,
  Users,
  Trophy,
  Lightbulb,
  Target,
  Rocket,
  Brain,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Maximize2,
  Award,
  Flame,
} from "lucide-react";
import img1 from "@assets/bengal_e_summit_2025_1.jpg";
import img2 from "@assets/bengal_e_summit_2025_2.jpg";
import img3 from "@assets/bengal_e_summit_2025_3.jpg";
import img4 from "@assets/bengal_e_summit_2025_4.jpg";
import img5 from "@assets/bengal_e_summit_2025_5.jpg";
import img6 from "@assets/bengal_e_summit_2025_6.jpg";
import img7 from "@assets/bengal_e_summit_2025_7.jpg";

interface SummitEvent {
  name: string;
  category: string;
  image: string;
  description: string;
  highlight: string;
  icon: typeof Rocket;
  gradient: string;
  badgeStyle: string;
}

const summitDetails = {
  name: "Bengal E-Summit 2025",
  edition: "Second Edition",
  date: "July, 2025",
  venue: "IEM Gurukul Campus, Salt Lake, Kolkata",
  attendees: "800+ Attendees",
  focus: "Sustainable Innovation & Green Tech",
};

const events: SummitEvent[] = [
  {
    name: "Inauguration",
    category: "Opening Ceremony",
    image: img1,
    description:
      "Grand opening ceremony of Bengal E-Summit 2025, bringing together institutional leadership, industry guests, and aspiring student founders.",
    highlight: "Keynote addresses & ceremonial inauguration",
    icon: Rocket,
    gradient: "from-blue-600 to-indigo-600",
    badgeStyle: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Investopia",
    category: "Flagship Pitch Arena",
    image: img2,
    description:
      "The flagship investor-facing competition where aspiring entrepreneurs pitched scalable startup ventures to industry experts and angel investors.",
    highlight: "Investor evaluation & startup mentorship",
    icon: Target,
    gradient: "from-indigo-600 to-purple-600",
    badgeStyle: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    name: "Startup Expo",
    category: "Exhibition & Showcase",
    image: img3,
    description:
      "Dedicated showcase of innovative startup prototypes, green-tech solutions, and working business models from emerging founders across the region.",
    highlight: "Live product demos & prototype feedback",
    icon: Lightbulb,
    gradient: "from-amber-500 to-orange-600",
    badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    name: "Pitch Perfect",
    category: "Idea Pitching",
    image: img4,
    description:
      "A high-energy competitive pitching event where student teams presented early-stage business ideas to win mentorship, funding pathways, and recognition.",
    highlight: "Rapid-fire pitch decks & jury Q&A",
    icon: Trophy,
    gradient: "from-emerald-500 to-teal-600",
    badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "This is Buziness",
    category: "Strategy Simulation",
    image: img5,
    description:
      "An engaging business simulation and strategy competition testing entrepreneurial acumen, market positioning, and crisis decision-making.",
    highlight: "Real-world corporate & venture strategy",
    icon: Users,
    gradient: "from-cyan-600 to-blue-600",
    badgeStyle: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  {
    name: "Mind Master",
    category: "Business & Tech Quiz",
    image: img6,
    description:
      "A fast-paced quiz competition challenging participants on business history, startup ecosystems, emerging technologies, and current affairs.",
    highlight: "Multi-round rapid buzzer finals",
    icon: Brain,
    gradient: "from-rose-500 to-pink-600",
    badgeStyle: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    name: "CHATJPG",
    category: "Generative AI Track",
    image: img7,
    description:
      "An innovative AI-powered creative prompt competition exploring the intersection of generative visual AI, storytelling, and entrepreneurship.",
    highlight: "Prompt engineering & AI visual synthesis",
    icon: Sparkles,
    gradient: "from-purple-600 to-fuchsia-600",
    badgeStyle: "bg-purple-50 text-purple-700 border-purple-200",
  },
];

const pillars = [
  {
    icon: Lightbulb,
    title: "Sustainable Innovation",
    description:
      "Spotlighted green technology ventures, clean engineering prototypes, and impactful solutions to real-world societal challenges.",
    accent: "from-blue-600 to-indigo-600",
  },
  {
    icon: Users,
    title: "Ecosystem Networking",
    description:
      "Connected student founders, faculty researchers, industry mentors, and investors across an interactive two-campus network.",
    accent: "from-purple-600 to-fuchsia-600",
  },
  {
    icon: Trophy,
    title: "High-Impact Competitions",
    description:
      "Seven curated competition tracks rewarding entrepreneurial strategy, live startup pitching, and generative AI creativity.",
    accent: "from-emerald-600 to-teal-600",
  },
];

export default function BengalESummit2025() {
  const [selectedEvent, setSelectedEvent] = useState<SummitEvent | null>(null);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-14 sm:py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold shadow-sm">
                <Flame className="w-4 h-4 text-amber-400" />
                Flagship Event 2025 • {summitDetails.edition}
              </div>
              <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-400/30 font-semibold px-3 py-1 text-xs">
                Completed
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight mb-6">
              Bengal E-Summit{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-purple-300">
                2025
              </span>
            </h1>

            <div className="inline-block px-5 sm:px-6 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-base sm:text-xl font-bold text-blue-200 mb-8 tracking-wide">
              Focus: {summitDetails.focus}
            </div>

            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
              West Bengal&apos;s premier entrepreneurship and innovation summit bringing together aspiring
              founders, industry leaders, investors, and student builders at{" "}
              <span className="text-white font-semibold">IEM Salt Lake, Kolkata</span>.
            </p>

            {/* Key Meta Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto text-left">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 mb-1 text-blue-300">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Date</span>
                </div>
                <div className="font-bold text-white text-base">{summitDetails.date}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 mb-1 text-indigo-300">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Venue</span>
                </div>
                <div className="font-bold text-white text-sm">{summitDetails.venue}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 mb-1 text-purple-300">
                  <Award className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Edition</span>
                </div>
                <div className="font-bold text-white text-base">{summitDetails.edition}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 mb-1 text-emerald-300">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Participation</span>
                </div>
                <div className="font-bold text-white text-base">{summitDetails.attendees}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About & Impact Section */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6">
              <Badge className="mb-3 bg-blue-100 text-blue-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
                About the Summit
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Scaling Sustainable Innovation & Startup Culture
              </h2>
              <p className="text-slate-600 leading-relaxed text-base mb-5">
                Building on the momentum of the inaugural edition,{" "}
                <strong className="text-slate-900">Bengal E-Summit 2025</strong> expanded its horizon with
                a sharper emphasis on sustainable innovation, green-tech entrepreneurship, and practical
                prototype commercialization.
              </p>
              <p className="text-slate-600 leading-relaxed text-base mb-6">
                Across competitions, live prototype exhibitions, and investor pitch forums, participants
                collaborated directly with domain mentors to refine ventures and test ideas under real
                market pressures.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    7 flagship events spanning startup pitching, expo demos, business simulation, and AI
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Direct founder feedback from investors, startup mentors, and academic coordinators
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    800+ student innovators, entrepreneurs, and campus guests in attendance
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border-blue-100/80 shadow-sm">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-blue-900 mb-1">800+</div>
                  <div className="text-sm font-bold text-blue-800 mb-1">Attendees</div>
                  <p className="text-xs text-slate-600">Students, founders, mentors, and investors</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-purple-50/50 border-indigo-100/80 shadow-sm">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-indigo-900 mb-1">7</div>
                  <div className="text-sm font-bold text-indigo-800 mb-1">Summit Tracks</div>
                  <p className="text-xs text-slate-600">From Investopia pitches to CHATJPG AI</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border-emerald-100/80 shadow-sm">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-emerald-900 mb-1">Green Tech</div>
                  <div className="text-sm font-bold text-emerald-800 mb-1">Core Focus</div>
                  <p className="text-xs text-slate-600">Sustainable ventures & clean prototyping</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50/50 border-purple-100/80 shadow-sm">
                <CardContent className="p-5 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-purple-900 mb-1">2nd</div>
                  <div className="text-sm font-bold text-purple-800 mb-1">Annual Edition</div>
                  <p className="text-xs text-slate-600">Hosted at IEM Gurukul Campus, Salt Lake</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <Card
                  key={idx}
                  className="bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all duration-300 rounded-2xl"
                >
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pillar.accent} text-white flex items-center justify-center mb-4 shadow-md`}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{pillar.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events & Competitions Showcase */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <Badge className="mb-2 bg-blue-100 text-blue-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
              Summit Lineup & Moments
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Events &amp; Competitions
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              A comprehensive lineup of tracks designed to challenge, inspire, and empower the next
              generation of entrepreneurs. Click any card to inspect the event photo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {events.map((event, index) => {
              const IconComponent = event.icon;
              return (
                <motion.div
                  key={event.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: (index % 3) * 0.08 }}
                  className="h-full"
                >
                  <Card className="overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full group">
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      aria-label={`Inspect ${event.name} photo`}
                      className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900 block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <img
                        src={event.image}
                        alt={`Bengal E-Summit 2025 - ${event.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/50 group-hover:bg-black/75 text-white backdrop-blur-md transition-colors"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${event.gradient} text-white flex items-center justify-center shadow-md shrink-0`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight drop-shadow">
                              {event.name}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </button>
                    <CardContent className="p-5 sm:p-6 flex flex-col flex-grow">
                      <div className="mb-3">
                        <Badge className={`${event.badgeStyle} text-xs font-semibold border`}>
                          {event.category}
                        </Badge>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed flex-grow mb-4">
                        {event.description}
                      </p>
                      <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-blue-700 flex items-center justify-between">
                        <span>{event.highlight}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="text-slate-600 hover:text-blue-700 transition-colors font-semibold"
                        >
                          View photo →
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-slate-950 border-slate-800 text-white rounded-2xl">
          {selectedEvent && (
            <div>
              <div className="relative bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
                <img
                  src={selectedEvent.image}
                  alt={`Bengal E-Summit 2025 - ${selectedEvent.name}`}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 bg-slate-950">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30 text-xs">
                      {selectedEvent.category}
                    </Badge>
                    <span className="text-xs text-slate-300 font-medium">{selectedEvent.highlight}</span>
                  </div>
                  <DialogTitle className="text-xl sm:text-2xl font-bold text-white text-left">
                    {selectedEvent.name} — Bengal E-Summit 2025
                  </DialogTitle>
                  <DialogDescription className="text-sm text-slate-300 text-left leading-relaxed pt-1">
                    {selectedEvent.description}
                  </DialogDescription>
                </DialogHeader>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Bottom Call to Action */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-white/10 text-white border-white/20 mb-4 px-4 py-1 text-sm font-semibold">
            IEDC IEM Salt Lake
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            Be Part of the Innovation Revolution
          </h2>
          <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Explore our latest summits, incubation initiatives, and upcoming entrepreneurship challenges.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.bengalesummit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-xl text-sm sm:text-base font-bold hover:bg-blue-50 transition-colors shadow-md"
            >
              Visit Official Website
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/events"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-transparent border border-white/40 text-white font-bold hover:bg-white/10 transition-colors text-sm sm:text-base"
            >
              Explore All Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
