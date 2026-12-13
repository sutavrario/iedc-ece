import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Calendar,
  MapPin,
  Users,
  Trophy,
  Lightbulb,
  Target,
  Rocket,
  Brain,
  Sparkles,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Image as ImageIcon,
  Globe,
  ArrowLeft,
  Building,
  CheckCircle2,
  Maximize2,
  Flame,
} from "lucide-react";

import img1 from "@/assets/bengal-e-summit-2026/summit_1.jpeg";
import img2 from "@/assets/bengal-e-summit-2026/summit_2.jpeg";
import img3 from "@/assets/bengal-e-summit-2026/summit_3.jpeg";
import img4 from "@/assets/bengal-e-summit-2026/summit_4.jpeg";

const summitDetails = {
  name: "Bengal E-Summit 2026",
  edition: "Third Edition",
  theme: "Innovate. Connect. Inspire.",
  dates: "August 29–30, 2026",
  hackathonDates: "August 22–23, 2026 (Pre-Summit Hackathon)",
  venue: "IEM Gurukul Campus, Salt Lake, Kolkata",
  host: "Institute of Engineering and Management (IEM) Kolkata",
  association: "University of Engineering and Management (UEM) Kolkata",
  attendees: "Over 500 attendees",
};

const guests = [
  {
    name: "Dr. Satyajit Chakraborti",
    role: "Vice Chancellor",
    organization: "UEM Kolkata",
    highlight: "Delivered inaugural address on bridging academia with entrepreneurial innovation.",
  },
  {
    name: "Shri SK Mandal",
    role: "Chief Guest | Assistant Director",
    organization: "MSME-DFO Kolkata",
    highlight: "Shared key government policies, MSME incubation funding, and support schemes.",
  },
  {
    name: "Shri Nirupam Choudhuri",
    role: "Special Guest | Regional Director – East",
    organization: "NASSCOM",
    highlight: "Addressed emerging tech frontiers, startup scalability, and eastern tech ecosystem growth.",
  },
];

const investorPanel = [
  {
    name: "VIRTUALINFOCOM",
    category: "Game Dev & Emerging Tech",
    description: "Evaluated interactive media, animation & deep-tech solutions with angel backing potential.",
  },
  {
    name: "Array Innovative Services",
    category: "Enterprise Solutions & Tech",
    description: "Mentored product teams on enterprise software scaling and market readiness.",
  },
  {
    name: "Multiverse PR Communications",
    category: "Brand & PR Strategy",
    description: "Assisted founders in storytelling, branding, media outreach, and communication frameworks.",
  },
  {
    name: "Glen Industries Ltd.",
    category: "Manufacturing & Consumer Goods",
    description: "Offered valuable guidance on supply chain, manufacturing viability, and hardware scaling.",
  },
  {
    name: "Sree Balaji & Panthaniwas",
    category: "Infrastructure & Real Estate",
    description: "Evaluated smart-city concepts, proptech, and high-impact sustainable ventures.",
  },
];

const competitions = [
  {
    id: "pitch-perfect",
    title: "Pitch Perfect",
    tagline: "Live Idea-Pitching Competition",
    description:
      "An on-the-spot idea-pitching competition where aspiring founders present early-stage startup concepts directly to a panel of investors and industry leaders.",
    icon: Rocket,
    color: "from-blue-600 to-indigo-600",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "startup-expo",
    title: "Start-Up Expo",
    tagline: "Startup Prototype & Product Showcase",
    description:
      "A dedicated exhibition platform for emerging startups to showcase their products, prototypes, and business models to attendees, mentors, and investors.",
    icon: Lightbulb,
    color: "from-amber-500 to-orange-600",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    id: "this-iz-bizness",
    title: "This Iz Bizness!!",
    tagline: "Cross-Disciplinary Business Hackathon",
    description:
      "A business-focused hackathon bringing together students from B.Tech, BBA, and BCA backgrounds to collaborate and build solutions for real-world business challenges, accompanied by industry fireside chats.",
    icon: Briefcase,
    color: "from-emerald-500 to-teal-600",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "ideathon",
    title: "Ideathon",
    tagline: "School Innovators' Pitch Arena",
    description:
      "A dedicated pitch and problem-solving event tailored for school students to present innovative business ideas and nurture young entrepreneurial talent.",
    icon: GraduationCap,
    color: "from-violet-500 to-purple-600",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: "investopia",
    title: "Investopia",
    tagline: "Investment & Financial Strategy Challenge",
    description:
      "An investment challenge designed to test participants' financial awareness, portfolio management, and strategic decision-making skills under market dynamics.",
    icon: TrendingUp,
    color: "from-cyan-500 to-blue-600",
    badgeColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    id: "mindmasters",
    title: "MindMasters",
    tagline: "Business & Entrepreneurship Quiz",
    description:
      "A fast-paced business and entrepreneurship quiz organized in collaboration with the IEM Quizzard Club testing knowledge of global business, tech, and economy.",
    icon: Brain,
    color: "from-pink-500 to-rose-600",
    badgeColor: "bg-pink-50 text-pink-700 border-pink-200",
  },
  {
    id: "chat-jpg",
    title: "Chat JPG",
    tagline: "Prompt Engineering & Generative AI",
    description:
      "A creative prompt-engineering and AI competition where participants engineer prompts to generate compelling AI images aligned with challenging visual themes.",
    icon: Sparkles,
    color: "from-fuchsia-500 to-purple-600",
    badgeColor: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
  },
  {
    id: "ventureverse",
    title: "Ventureverse",
    tagline: "Business Simulation & Venture Building",
    description:
      "A business simulation and venture-building challenge focused on strategic growth, resource allocation, risk mitigation, and enterprise management.",
    icon: Globe,
    color: "from-indigo-600 to-blue-700",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

const galleryImages = [
  {
    src: img1,
    title: "Summit Dignitaries & Organizers",
    caption:
      "Dr. Satyajit Chakraborti, VC UEM Kolkata, Chief Guest Shri SK Mandal (MSME-DFO), and Special Guest Shri Nirupam Choudhuri (NASSCOM) with the summit organizing committee.",
  },
  {
    src: img2,
    title: "Chief Guests & Industry Leaders",
    caption:
      "Dignitaries on dais discussing the growth trajectory of Eastern India's innovation and startup ecosystem at the inaugural session.",
  },
  {
    src: img3,
    title: "Inauguration Ceremony & Welcome",
    caption:
      "Lighting the ceremonial lamp and opening remarks welcoming over 500 participants to the Bengal E-Summit 2026.",
  },
  {
    src: img4,
    title: "Stage Presentation & Keynote Address",
    caption:
      "Special guest address inspiring students and budding entrepreneurs to build impactful, scalable technological enterprises.",
  },
];

export default function BengalESummit2026() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Top Back Navigation Bar */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2">
          <Link href="/events">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Events Overview</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold px-3 py-1 text-xs">
              Completed
            </Badge>
            <Badge className="bg-blue-50 text-blue-700 border-blue-200 font-semibold px-3 py-1 text-xs">
              {summitDetails.edition}
            </Badge>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-14 sm:py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
              <Flame className="w-4 h-4 text-amber-400" />
              Flagship Entrepreneurship Fest 2026
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight mb-6">
              Bengal E-Summit{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300">
                2026
              </span>
            </h1>

            <div className="inline-block px-6 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-lg sm:text-xl font-bold text-blue-200 mb-8 tracking-wide">
              Theme: “{summitDetails.theme}”
            </div>

            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
              The Bengal E-Summit 2026 was the flagship entrepreneurial fest hosted by the{" "}
              <span className="text-white font-semibold">Institute of Engineering and Management (IEM) Kolkata</span>{" "}
              in association with the{" "}
              <span className="text-white font-semibold">University of Engineering and Management (UEM) Kolkata</span>,
              bridging the gap between academia, startups, and industry leaders.
            </p>

            {/* Event Key Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto text-left">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-1 text-blue-300">
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Main Summit</span>
                </div>
                <div className="font-bold text-white text-base">{summitDetails.dates}</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-1 text-indigo-300">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">Pre-Summit Hackathon</span>
                </div>
                <div className="font-bold text-white text-base">August 22–23, 2026</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-1 text-blue-300">
                  <MapPin className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Venue</span>
                </div>
                <div className="font-bold text-white text-sm">IEM Gurukul Campus, Salt Lake</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-1 text-emerald-300">
                  <Users className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">Footfall</span>
                </div>
                <div className="font-bold text-white text-base">{summitDetails.attendees}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights & Impact Summary */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <Badge className="mb-3 bg-blue-100 text-blue-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
                Theme & Focus
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Innovate. Connect. Inspire.
              </h2>
              <p className="text-slate-600 leading-relaxed text-base mb-6">
                Held under the theme <strong className="text-slate-900">“Innovate. Connect. Inspire,”</strong> the
                Bengal E-Summit 2026 was organized with the primary goal of creating a transformative interface
                where student innovators, visionary startup founders, and high-impact investors unite.
              </p>
              <p className="text-slate-600 leading-relaxed text-base mb-6">
                Through real-world pitching arenas, hands-on hackathons, competitive quiz challenges, and an emerging
                startups expo, the summit empowered the youth of West Bengal to build scalable, sustainable businesses
                with direct access to mentors and funding channels.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Pre-summit 48-hour build hackathon held on August 22–23, 2026
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    8 curated multi-disciplinary events spanning AI, enterprise, school innovation, and investment
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Distinguished leadership addresses from MSME-DFO, NASSCOM, and UEM Kolkata
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border-blue-100/80 shadow-sm">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-blue-900 mb-1">500+</div>
                  <div className="text-sm font-bold text-blue-700 mb-1">Attendees & Founders</div>
                  <p className="text-xs text-slate-600">Students, founders, researchers, and ecosystem partners</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-purple-50/50 border-indigo-100/80 shadow-sm">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-indigo-900 mb-1">8</div>
                  <div className="text-sm font-bold text-indigo-700 mb-1">Competitions</div>
                  <p className="text-xs text-slate-600">Covering pitch decks, AI prompts, business & quizzes</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50/50 border-purple-100/80 shadow-sm">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-purple-900 mb-1">5+</div>
                  <div className="text-sm font-bold text-purple-700 mb-1">Investor Partners</div>
                  <p className="text-xs text-slate-600">Evaluating pitches with active seed & angel mentorship</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border-emerald-100/80 shadow-sm">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-black text-emerald-900 mb-1">48h</div>
                  <div className="text-sm font-bold text-emerald-700 mb-1">Pre-Summit Sprint</div>
                  <p className="text-xs text-slate-600">High-intensity hackathon sprint on August 22–23, 2026</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Keynote & Distinguished Guests */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge className="mb-2 bg-blue-100 text-blue-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
              Leadership & Dignitaries
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Keynote Addresses & Distinguished Guests
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              The inaugural session featured transformative perspectives from academic leadership, government
              executives, and national industry bodies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guests.map((guest, idx) => (
              <Card
                key={idx}
                className="bg-white border-slate-200/80 hover:shadow-lg transition-all duration-300 rounded-2xl flex flex-col h-full"
              >
                <CardContent className="p-7 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold text-lg mb-5 shadow-md shadow-blue-500/20">
                    {guest.name.charAt(guest.name.startsWith("Dr") ? 4 : 0)}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{guest.name}</h3>
                  <div className="text-sm font-semibold text-blue-700 mb-1">{guest.role}</div>
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-4">
                    {guest.organization}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mt-auto pt-4 border-t border-slate-100">
                    {guest.highlight}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Panel & Mentor Network */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge className="mb-2 bg-indigo-100 text-indigo-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
              Mentorship & Evaluation
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Investor Panel & Industry Mentors
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Founders and executive leaders from prestigious enterprises evaluated pitches, offered real-time
              commercialization critiques, and mentored participating startups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {investorPanel.map((org, index) => (
              <Card
                key={index}
                className="bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:shadow-md transition-all rounded-2xl"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-700">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base leading-snug">{org.name}</h4>
                      <span className="text-xs font-semibold text-indigo-700">{org.category}</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{org.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Competitions Section */}
      <section className="py-20 bg-slate-50" id="events-lineup">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge className="mb-2 bg-blue-100 text-blue-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
              Competitions Lineup
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Featured Events & Challenges
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Eight distinct competition tracks curated to test technical competence, business acumen,
              financial strategy, and generative AI creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {competitions.map((event) => {
              const IconComp = event.icon;
              return (
                <Card
                  key={event.id}
                  className="bg-white border-slate-200/80 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full group"
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${event.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                      >
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge className={`${event.badgeColor} text-[10px] font-bold px-2 py-0.5 rounded-md`}>
                        Active Event
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-1">
                      {event.title}
                    </h3>
                    <div className="text-xs font-semibold text-blue-600 mb-3">{event.tagline}</div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                      {event.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Badge className="mb-2 bg-emerald-100 text-emerald-800 font-bold px-3 py-1 text-xs uppercase tracking-wider">
              Moments from the Summit
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Bengal E-Summit 2026 Gallery
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Snapshots of keynotes, ceremonial lamp lighting, distinguished guest addresses, and student participation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden rounded-2xl border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="font-bold text-sm drop-shadow">{image.title}</h4>
                  </div>
                </div>
                <CardContent className="p-4 bg-white">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{image.caption}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-2 bg-black/90 border-slate-800 text-white overflow-hidden">
          <DialogTitle className="sr-only">Enlarged Summit Photo</DialogTitle>
          {selectedImage && (
            <div className="relative w-full max-h-[80vh] flex items-center justify-center">
              <img src={selectedImage} alt="Enlarged view" className="max-h-[80vh] w-auto object-contain rounded-lg" />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Bottom CTA / Navigation Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-white/10 text-white border-white/20 mb-4 px-4 py-1 text-sm font-semibold">
            Innovation & Entrepreneurship Ecosystem
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            Building the Next Generation of Visionaries
          </h2>
          <p className="text-blue-100 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Stay engaged with IEDC IEM Salt Lake for forthcoming summits, startup incubation cohorts, and investor pitch sessions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/events">
              <button className="px-6 py-3 rounded-xl bg-white text-blue-900 font-bold hover:bg-blue-50 transition-colors shadow-md">
                Explore All Events
              </button>
            </Link>
            <Link href="/contact">
              <button className="px-6 py-3 rounded-xl bg-transparent border border-white/40 text-white font-bold hover:bg-white/10 transition-colors">
                Contact Incubation Center
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
