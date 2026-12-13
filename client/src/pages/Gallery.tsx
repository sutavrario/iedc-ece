import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Images,
} from "lucide-react";

// Bengal E-Summit 2026
import summit2026_1 from "@/assets/bengal-e-summit-2026/summit_1.jpeg";
import summit2026_2 from "@/assets/bengal-e-summit-2026/summit_2.jpeg";
import summit2026_3 from "@/assets/bengal-e-summit-2026/summit_3.jpeg";
import summit2026_4 from "@/assets/bengal-e-summit-2026/summit_4.jpeg";

// Bengal E-Summit 2025
import summit2025_1 from "@assets/bengal_e_summit_2025_1.jpg";
import summit2025_2 from "@assets/bengal_e_summit_2025_2.jpg";
import summit2025_3 from "@assets/bengal_e_summit_2025_3.jpg";
import summit2025_4 from "@assets/bengal_e_summit_2025_4.jpg";
import summit2025_5 from "@assets/bengal_e_summit_2025_5.jpg";
import summit2025_6 from "@assets/bengal_e_summit_2025_6.jpg";
import summit2025_7 from "@assets/bengal_e_summit_2025_7.jpg";

// The Triwizard Trials 2025
import triwizard_1 from "@/assets/triwizard-trials/tri-wizard_trials.jpeg";
import triwizard_2 from "@/assets/triwizard-trials/wizards_welcome.jpeg";
import triwizard_3 from "@/assets/triwizard-trials/presentations.jpeg";
import triwizard_4 from "@/assets/triwizard-trials/different_schools.jpeg";
import triwizard_5 from "@/assets/triwizard-trials/tri-wizard_trials_geo_tag.jpeg";

// Bengal E-Summit 2024
import summit2024_1 from "@assets/Screenshot 2025-07-29 120336_1753770916701.png";
import summit2024_2 from "@assets/Screenshot 2025-07-29 120355_1753770916701.png";
import summit2024_3 from "@assets/Screenshot 2025-07-29 120410_1753770916701.png";
import summit2024_4 from "@assets/Screenshot 2025-07-29 120440_1753770916702.png";

interface GalleryItem {
  id: string;
  eventId: string;
  eventName: string;
  eventDate: string;
  eventHref: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  badgeColor: string;
}

interface EventGroup {
  id: string;
  label: string;
  date: string;
  venue: string;
  href: string;
  badgeColor: string;
  summary: string;
  items: GalleryItem[];
}

const eventGroups: EventGroup[] = [
  {
    id: "bengal-e-summit-2026",
    label: "Bengal E-Summit 2026",
    date: "August 29–30, 2026",
    venue: "IEM Gurukul Campus, Salt Lake, Kolkata",
    href: "/events/bengal-e-summit-2026",
    badgeColor: "bg-blue-700 text-white",
    summary:
      "Third edition flagship entrepreneurship summit under the theme “Innovate. Connect. Inspire.” uniting 500+ attendees, industry guests, and investor panels.",
    items: [
      {
        id: "2026-1",
        eventId: "bengal-e-summit-2026",
        eventName: "Bengal E-Summit 2026",
        eventDate: "August 29–30, 2026",
        eventHref: "/events/bengal-e-summit-2026",
        src: summit2026_1,
        alt: "Bengal E-Summit 2026 Dignitaries & Organizers",
        title: "Summit Dignitaries & Organizers",
        description:
          "Dr. Satyajit Chakraborti, Chief Guest Shri SK Mandal (MSME-DFO), and Special Guest Shri Nirupam Choudhuri (NASSCOM) with the organizing committee.",
        badgeColor: "bg-blue-700 text-white",
      },
      {
        id: "2026-2",
        eventId: "bengal-e-summit-2026",
        eventName: "Bengal E-Summit 2026",
        eventDate: "August 29–30, 2026",
        eventHref: "/events/bengal-e-summit-2026",
        src: summit2026_2,
        alt: "Bengal E-Summit 2026 Chief Guests & Industry Leaders",
        title: "Chief Guests & Industry Leaders",
        description:
          "Dignitaries on dais discussing Eastern India's startup and innovation growth during the inaugural session.",
        badgeColor: "bg-blue-700 text-white",
      },
      {
        id: "2026-3",
        eventId: "bengal-e-summit-2026",
        eventName: "Bengal E-Summit 2026",
        eventDate: "August 29–30, 2026",
        eventHref: "/events/bengal-e-summit-2026",
        src: summit2026_3,
        alt: "Bengal E-Summit 2026 Inauguration Ceremony",
        title: "Inauguration Ceremony & Welcome",
        description:
          "Lighting the ceremonial lamp and welcoming over 500 student founders, innovators, and guests.",
        badgeColor: "bg-blue-700 text-white",
      },
      {
        id: "2026-4",
        eventId: "bengal-e-summit-2026",
        eventName: "Bengal E-Summit 2026",
        eventDate: "August 29–30, 2026",
        eventHref: "/events/bengal-e-summit-2026",
        src: summit2026_4,
        alt: "Bengal E-Summit 2026 Keynote Address",
        title: "Stage Presentation & Keynote Address",
        description:
          "Inspiring keynote session encouraging student teams to build impactful, scalable technology ventures.",
        badgeColor: "bg-blue-700 text-white",
      },
    ],
  },
  {
    id: "bengal-e-summit-2025",
    label: "Bengal E-Summit 2025",
    date: "July, 2025",
    venue: "IEM Gurukul Campus, Salt Lake, Kolkata",
    href: "/events/bengal-e-summit-2025",
    badgeColor: "bg-indigo-700 text-white",
    summary:
      "Second edition focused on sustainable innovation and green technology entrepreneurship across seven flagship competition tracks.",
    items: [
      {
        id: "2025-1",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_1,
        alt: "Bengal E-Summit 2025 Inauguration Ceremony",
        title: "Inauguration Ceremony",
        description: "Grand opening ceremony of Bengal E-Summit 2025 with institutional leaders and guests.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-2",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_2,
        alt: "Bengal E-Summit 2025 Investopia Competition",
        title: "Investopia Competition",
        description: "Student founders pitching scalable startup models directly to angel investors and jury panels.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-3",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_3,
        alt: "Bengal E-Summit 2025 Startup Expo",
        title: "Startup Expo",
        description: "Live hardware, green-tech, and software prototypes demonstrated at the exhibition floor.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-4",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_4,
        alt: "Bengal E-Summit 2025 Pitch Perfect",
        title: "Pitch Perfect",
        description: "High-energy rapid idea-pitching challenge with live mentor Q&A and evaluation.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-5",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_5,
        alt: "Bengal E-Summit 2025 This is Buziness",
        title: "This is Buziness",
        description: "Strategic business simulation testing market positioning and entrepreneurial decision-making.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-6",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_6,
        alt: "Bengal E-Summit 2025 Mind Master Quiz",
        title: "Mind Master Quiz",
        description: "Fast-paced business, startup ecosystem, and technology buzzer finals.",
        badgeColor: "bg-indigo-700 text-white",
      },
      {
        id: "2025-7",
        eventId: "bengal-e-summit-2025",
        eventName: "Bengal E-Summit 2025",
        eventDate: "July, 2025",
        eventHref: "/events/bengal-e-summit-2025",
        src: summit2025_7,
        alt: "Bengal E-Summit 2025 CHATJPG Event",
        title: "CHATJPG Generative AI Track",
        description: "Creative prompt engineering and generative visual AI competition.",
        badgeColor: "bg-indigo-700 text-white",
      },
    ],
  },
  {
    id: "triwizard-trials-2025",
    label: "The Triwizard Trials 2025",
    date: "2025",
    venue: "Godrej Genesis, Kolkata",
    href: "/events/triwizard-trials-2025",
    badgeColor: "bg-purple-700 text-white",
    summary:
      "A Hogwarts-inspired AI challenge featuring Generative AI, Agentic AI, and No-Code AI tracks.",
    items: [
      {
        id: "twt-1",
        eventId: "triwizard-trials-2025",
        eventName: "The Triwizard Trials 2025",
        eventDate: "2025",
        eventHref: "/events/triwizard-trials-2025",
        src: triwizard_1,
        alt: "The Triwizard Trials AI Challenge Stage",
        title: "The Triwizard Trials AI Challenge",
        description: "Participants competing across multimodal GenAI, autonomous agents, and no-code AI tracks.",
        badgeColor: "bg-purple-700 text-white",
      },
      {
        id: "twt-2",
        eventId: "triwizard-trials-2025",
        eventName: "The Triwizard Trials 2025",
        eventDate: "2025",
        eventHref: "/events/triwizard-trials-2025",
        src: triwizard_2,
        alt: "Triwizard Trials Wizards Welcome",
        title: "Wizards Welcome & Opening",
        description: "Opening welcome session for student innovators stepping into the AI wizarding arena.",
        badgeColor: "bg-purple-700 text-white",
      },
      {
        id: "twt-3",
        eventId: "triwizard-trials-2025",
        eventName: "The Triwizard Trials 2025",
        eventDate: "2025",
        eventHref: "/events/triwizard-trials-2025",
        src: triwizard_3,
        alt: "Triwizard Trials AI Project Presentations",
        title: "AI Project Presentations",
        description: "Teams demonstrating agentic workflows and creative AI prototypes to judges.",
        badgeColor: "bg-purple-700 text-white",
      },
      {
        id: "twt-4",
        eventId: "triwizard-trials-2025",
        eventName: "The Triwizard Trials 2025",
        eventDate: "2025",
        eventHref: "/events/triwizard-trials-2025",
        src: triwizard_4,
        alt: "Participants from Different Schools at Triwizard Trials",
        title: "Multi-Institution Participation",
        description: "Collaborating student teams from different schools and colleges across the region.",
        badgeColor: "bg-purple-700 text-white",
      },
      {
        id: "twt-5",
        eventId: "triwizard-trials-2025",
        eventName: "The Triwizard Trials 2025",
        eventDate: "2025",
        eventHref: "/events/triwizard-trials-2025",
        src: triwizard_5,
        alt: "Triwizard Trials at Godrej Genesis Kolkata",
        title: "Godrej Genesis Venue Highlight",
        description: "Group gathering commemorating The Triwizard Trials 2025 at Godrej Genesis, Salt Lake.",
        badgeColor: "bg-purple-700 text-white",
      },
    ],
  },
  {
    id: "bengal-e-summit-2024",
    label: "Bengal E-Summit 2024",
    date: "July 27–28, 2024",
    venue: "IEM Gurukul Campus",
    href: "/events/bengal-e-summit-2024",
    badgeColor: "bg-slate-800 text-white",
    summary:
      "Inaugural edition creating a collaborative ecosystem for founders, chief guests, and the first Investopia competition.",
    items: [
      {
        id: "2024-1",
        eventId: "bengal-e-summit-2024",
        eventName: "Bengal E-Summit 2024",
        eventDate: "July 27–28, 2024",
        eventHref: "/events/bengal-e-summit-2024",
        src: summit2024_1,
        alt: "Recognition ceremony with chief guests at Bengal E-Summit 2024",
        title: "Recognition & Award Ceremony",
        description: "Chief guests felicitating winners and outstanding student entrepreneurs.",
        badgeColor: "bg-slate-800 text-white",
      },
      {
        id: "2024-2",
        eventId: "bengal-e-summit-2024",
        eventName: "Bengal E-Summit 2024",
        eventDate: "July 27–28, 2024",
        eventHref: "/events/bengal-e-summit-2024",
        src: summit2024_2,
        alt: "Panel discussion at Bengal E-Summit 2024",
        title: "Expert Panel Discussion",
        description: "Industry leaders and mentors sharing insights on building resilient startups in West Bengal.",
        badgeColor: "bg-slate-800 text-white",
      },
      {
        id: "2024-3",
        eventId: "bengal-e-summit-2024",
        eventName: "Bengal E-Summit 2024",
        eventDate: "July 27–28, 2024",
        eventHref: "/events/bengal-e-summit-2024",
        src: summit2024_3,
        alt: "Event organizers and speakers at Bengal E-Summit 2024",
        title: "Organizers & Industry Speakers",
        description: "Faculty coordinators, student organizers, and distinguished speakers together on stage.",
        badgeColor: "bg-slate-800 text-white",
      },
      {
        id: "2024-4",
        eventId: "bengal-e-summit-2024",
        eventName: "Bengal E-Summit 2024",
        eventDate: "July 27–28, 2024",
        eventHref: "/events/bengal-e-summit-2024",
        src: summit2024_4,
        alt: "Startup pitch presentation during Investopia 2024",
        title: "Investopia Pitch Presentation",
        description: "Startup teams presenting business models during the inaugural Investopia competition.",
        badgeColor: "bg-slate-800 text-white",
      },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

export default function Gallery() {
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const allItems = useMemo(
    () => eventGroups.flatMap((group) => group.items),
    []
  );

  const visibleGroups = useMemo(
    () =>
      selectedEventFilter === "all"
        ? eventGroups
        : eventGroups.filter((g) => g.id === selectedEventFilter),
    [selectedEventFilter]
  );

  const currentLightboxIndex = lightboxItem
    ? allItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const showPrevImage = () => {
    if (currentLightboxIndex === -1) return;
    const prevIdx = (currentLightboxIndex - 1 + allItems.length) % allItems.length;
    setLightboxItem(allItems[prevIdx]);
  };

  const showNextImage = () => {
    if (currentLightboxIndex === -1) return;
    const nextIdx = (currentLightboxIndex + 1) % allItems.length;
    setLightboxItem(allItems[nextIdx]);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-5 text-slate-900 tracking-tight"
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600">
              Gallery
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
            className="text-base sm:text-xl md:text-2xl text-slate-600 font-medium max-w-3xl mx-auto mb-7 leading-relaxed"
          >
            Latest highlights and moments across all IEDC ECE flagship events, summits, and AI challenges
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="w-24 h-1.5 bg-gradient-to-r from-blue-900 to-blue-400 mx-auto rounded-full"
          />
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Latest Featured Spotlight: Bengal E-Summit 2026 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 sm:mb-16"
          >
            <div className="relative group rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-[0_10px_40px_rgba(30,58,138,0.12)] hover:shadow-[0_20px_60px_rgba(30,58,138,0.2)] transition-shadow duration-500 bg-gray-100 p-1.5 sm:p-2">
              <img
                src={summit2026_1}
                alt="Bengal E-Summit 2026 Featured Moment"
                className="w-full h-[250px] sm:h-[380px] md:h-[480px] object-cover rounded-[1.2rem] sm:rounded-[1.5rem] group-hover:scale-[1.02] transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent rounded-[1.2rem] sm:rounded-[1.5rem] pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 md:p-10 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                    <Badge className="bg-blue-600 text-white px-3 py-1 border-none shadow-md">
                      Latest Event
                    </Badge>
                    <Badge className="bg-slate-900/80 text-blue-100 border border-white/20 px-3 py-1">
                      August 29–30, 2026
                    </Badge>
                  </div>
                  <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white mb-1 sm:mb-2">
                    Bengal E-Summit 2026
                  </h2>
                  <p className="text-blue-100 text-xs sm:text-base md:text-lg font-medium max-w-2xl">
                    Dignitaries, guest speakers, and student innovators from the third edition at IEM Gurukul Campus
                  </p>
                </div>
                <Link href="/events/bengal-e-summit-2026">
                  <Button className="bg-white text-blue-900 hover:bg-blue-50 font-bold rounded-full px-5 py-2.5 text-sm shadow-lg shrink-0 gap-2">
                    <span>Event Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Event Filter Tabs */}
          <div className="mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Images className="w-4 h-4 text-blue-700" />
              <span>Filter Photos by Event ({allItems.length} total photos)</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedEventFilter("all")}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                  selectedEventFilter === "all"
                    ? "bg-blue-900 text-white border-blue-900 shadow-md shadow-blue-900/15"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                }`}
              >
                All Events ({allItems.length})
              </button>
              {eventGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedEventFilter(group.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                    selectedEventFilter === group.id
                      ? "bg-blue-900 text-white border-blue-900 shadow-md shadow-blue-900/15"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  {group.label} ({group.items.length})
                </button>
              ))}
            </div>
          </div>

          {/* Event Sections */}
          <div className="space-y-16 sm:space-y-20">
            {visibleGroups.map((group) => (
              <div key={group.id} className="scroll-mt-24">
                {/* Group Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-8 border-b border-slate-200">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <Badge className={`${group.badgeColor} border-none px-3 py-1 text-xs font-bold`}>
                        {group.items.length} Photos
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600">
                        <Calendar className="w-4 h-4 text-blue-700" />
                        {group.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                        <MapPin className="w-4 h-4 text-blue-700" />
                        {group.venue}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {group.label}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-3xl">
                      {group.summary}
                    </p>
                  </div>
                  <Link href={group.href}>
                    <Button
                      variant="outline"
                      className="rounded-full border-blue-200 text-blue-800 hover:bg-blue-50 font-bold text-xs sm:text-sm px-5 py-2 gap-1.5 shrink-0"
                    >
                      <span>View Event Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>

                {/* Image Grid */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                  {group.items.map((image) => (
                    <motion.div key={image.id} variants={itemVariants}>
                      <button
                        type="button"
                        onClick={() => setLightboxItem(image)}
                        aria-label={`View ${image.title} from ${image.eventName}`}
                        className="w-full text-left group cursor-pointer block rounded-[1.5rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                      >
                        <div className="overflow-hidden rounded-[1.5rem] shadow-[0_0_30px_rgba(30,58,138,0.06)] group-hover:shadow-[0_15px_40px_rgba(30,58,138,0.16)] group-hover:-translate-y-1.5 transition-all duration-300 bg-white border border-slate-200/70 p-1.5 h-full flex flex-col">
                          <div className="relative overflow-hidden rounded-[1.2rem] bg-slate-100">
                            <img
                              src={image.src}
                              alt={image.alt}
                              loading="lazy"
                              className="w-full h-60 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                            />
                            <div className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/70 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <Maximize2 className="w-4 h-4" />
                            </div>
                          </div>
                          <div className="p-4 sm:p-5 flex-1 flex flex-col">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-1.5">
                              {image.title}
                            </h3>
                            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                              {image.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 sm:mt-24 text-center relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur-xl opacity-20" />
            <Card className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white max-w-3xl mx-auto rounded-[2rem] border-0 shadow-2xl relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
              <CardContent className="p-6 sm:p-10 md:p-12 relative z-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
                  Join Our Innovation Journey
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 font-medium leading-relaxed max-w-2xl mx-auto">
                  Be part of the next generation of innovators and entrepreneurs. Experience cutting-edge technology and build solutions for tomorrow.
                </p>
                <Link href="/contact">
                  <Button className="bg-white text-blue-900 hover:bg-blue-50 hover:scale-105 font-bold px-8 py-6 text-base sm:text-lg rounded-full transition-all duration-300 shadow-xl border-none">
                    Get In Touch
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={!!lightboxItem} onOpenChange={(open) => !open && setLightboxItem(null)}>
        <DialogContent className="max-w-4xl bg-white text-slate-900 border-slate-200 rounded-2xl p-4 sm:p-6">
          {lightboxItem && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge className={`${lightboxItem.badgeColor} border-none text-xs`}>
                    {lightboxItem.eventName}
                  </Badge>
                  <span className="text-xs font-semibold text-slate-500">
                    {lightboxItem.eventDate}
                  </span>
                </div>
                <DialogTitle className="text-lg sm:text-2xl font-bold text-slate-900 text-left">
                  {lightboxItem.title}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-slate-600 text-left">
                  {lightboxItem.description}
                </DialogDescription>
              </DialogHeader>

              <div className="relative bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center my-2">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  className="w-full max-h-[62vh] object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={showPrevImage}
                    className="rounded-full gap-1 font-semibold"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={showNextImage}
                    className="rounded-full gap-1 font-semibold"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <span className="text-xs font-medium text-slate-500 ml-1">
                    {currentLightboxIndex + 1} / {allItems.length}
                  </span>
                </div>
                <Link href={lightboxItem.eventHref} onClick={() => setLightboxItem(null)}>
                  <Button
                    size="sm"
                    className="bg-blue-900 hover:bg-blue-800 text-white rounded-full font-semibold gap-1.5"
                  >
                    <span>Explore {lightboxItem.eventName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
