import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  Play,
  ExternalLink,
  Share2,
  Copy,
  Check,
  Sparkles,
  Youtube,
  Layers,
  Cpu,
  Radio,
  Zap,
  Rocket,
  Brain,
  Leaf,
  Search,
  ArrowRight,
  Clock,
  Users,
  Building2,
  CheckCircle2,
  Video,
  Wrench,
  ShieldCheck,
  ChevronRight,
  Info,
  Maximize2,
  SlidersHorizontal,
} from "lucide-react";

export interface ProjectVideo {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  domain:
    | "CleanTech & Water"
    | "Space & Embedded Optics"
    | "Environmental IoT"
    | "Autonomous AgriTech & Robotics"
    | "Edge AI & Embedded Vision";
  duration: string;
  team: string;
  facultyMentors: string;
  description: string;
  highlights: string[];
  techStack: string[];
  impact: string;
  featured?: boolean;
}

export interface HardwarePrototype {
  id: string;
  title: string;
  domain: string;
  status: "Lab Prototype" | "Field Validated" | "Award Winner" | "Competition Winner" | "Research Ongoing";
  team: string;
  mentors: string;
  description: string;
  specifications: string[];
  techStack: string[];
}

const PROJECT_VIDEOS: ProjectVideo[] = [
  {
    id: "vid-classsense",
    youtubeId: "mQFSAwmO7kY",
    title: "ClassSense: Mood Detection Attendance System Using Raspberry Pi 5",
    subtitle: "",
    domain: "Edge AI & Embedded Vision",
    duration: "Demo Video",
    team: "Suman Sen, Sumi Ghosh, Koyel Ghosh, Prottoy Kundu, Paromita Dutta, Tanima Sadhukhan",
    facultyMentors: "",
    description: "",
    highlights: [],
    techStack: [],
    impact: "",
    featured: true,
  },
  {
    id: "vid-aquamind",
    youtubeId: "g66RTGWSeRI",
    title: "Aquamind: Gray Water Filtration & Real-Time Quality Monitoring System",
    subtitle: "Automated Multi-Stage Wastewater Recycling with Edge Sensor Analytics",
    domain: "CleanTech & Water",
    duration: "Demo Video",
    team: "IEDC Student Innovation Cohort (ECE)",
    facultyMentors: "Prof. Dr. Subhabrata Banerjee & Prof. Dr. Indranil Maity",
    description:
      "Aquamind is an intelligent, low-power automated gray water filtration and multi-parameter recycling system designed to reclaim household and campus wastewater. Integrated with precision analog turbidity, total dissolved solids (TDS), and pH telemetry, the system continuously analyzes effluent quality and automatically regulates electromechanical filtration valves.",
    highlights: [
      "Multi-stage physical sedimentation, activated carbon, and fine membrane micro-filtration.",
      "Real-time telemetry measuring turbidity (NTU), electrical conductivity, and pH balance.",
      "ESP32-driven automated bypass valve regulation for sub-standard water containment.",
      "Cloud-synchronized telemetry dashboard enabling remote volumetric recycling audits.",
    ],
    techStack: ["ESP32 Microcontroller", "Analog Turbidity Sensor", "TDS Probe", "Solenoid Valves", "FreeRTOS", "IoT Cloud"],
    impact: "Reclaims up to 70% of non-sewage domestic water for agricultural and flush sanitation, drastically mitigating freshwater consumption.",
    featured: true,
  },
  {
    id: "vid-telescope",
    youtubeId: "CL1bzSZaZ2Q",
    title: "Automated Equatorial Mount Astronomical Telescope with Celestial Tracking",
    subtitle: "Computer-Controlled Motorized Mount with Real-Time Coordinate Trajectory Tracking",
    domain: "Space & Embedded Optics",
    duration: "Demo Video",
    team: "Optics & Embedded Systems Research Group",
    facultyMentors: "Dr. Murari Shaw & Dr. Malay Gangopadhyay",
    description:
      "An indigenous computer-controlled astronomical telescope mount utilizing dual-axis microstepping actuators to compensate for Earth's axial rotation. Engineered with custom optical encoders, planetary ephemeris computation routines, and a modular CMOS camera imaging interface for planetary and deep-sky observation.",
    highlights: [
      "Sub-arcsecond equatorial motorized tracking eliminating motion blur during long-exposure imaging.",
      "Calculates Right Ascension (RA) and Declination (Dec) celestial coordinates in real time.",
      "High-torque planetary stepper drive with backlash compensation algorithms.",
      "Wireless mobile app control allowing point-and-track targeting of constellations and planets.",
    ],
    techStack: ["Microstepping Actuators", "STM32 ARM Cortex", "Equatorial Mount", "CMOS Astrophotography Sensor", "Bluetooth LE"],
    impact: "Democratizes high-precision observational astronomy and optical research for academic institutions without requiring commercial imported rigs.",
    featured: true,
  },
  {
    id: "vid-ecolink",
    youtubeId: "bBgU_rnqkQ0",
    title: "Ecolink: Smart Environmental Telemetry & Air Quality Monitoring Node",
    subtitle: "Long-Range Atmospheric Pollution Tracking with Ultra-Low-Power Edge Nodes",
    domain: "Environmental IoT",
    duration: "Demo Video",
    team: "IoT & Smart Cities Innovation Cell",
    facultyMentors: "Prof. Amit Kumar Das & Prof. Rajib Ghosh",
    description:
      "Ecolink is a standalone, solar-rechargeable environmental sensing station deployed across urban campuses and industrial zones. It continuously monitors particulate matter (PM2.5, PM10), carbon monoxide, volatile organic compounds (VOCs), ambient temperature, and relative humidity, transmitting encrypted packets via long-range wireless links.",
    highlights: [
      "Laser scattering particulate matter sensor delivering microgram-precision PM2.5 and PM10 metrics.",
      "Integrated solar photovoltaic energy harvesting with intelligent power-saving sleep cycles.",
      "Sub-GHz wireless mesh communication ensuring connectivity over multi-kilometer perimeters.",
      "Dynamic Air Quality Index (AQI) calculation and alert broadcasting for high-risk smog zones.",
    ],
    techStack: ["Laser PM2.5/PM10 Sensor", "LoRa / RF Transceiver", "Low-Power MCU", "Solar MPPT Charger", "Time-Series Dashboard"],
    impact: "Empowers municipal administrators and campus facilities teams with hyper-localized pollution heatmaps to enforce green air compliance.",
    featured: true,
  },
  {
    id: "vid-cattle",
    youtubeId: "5-x59Pa10oc",
    title: "Autonomous Cattle: Livestock Geofencing & Health Telemetry Collar System",
    subtitle: "Virtual Grazing Perimeter Boundary Enforcement with Biometric Health Tracking",
    domain: "Autonomous AgriTech & Robotics",
    duration: "Demo Video",
    team: "Robotics & Agri-Automation Student Team",
    facultyMentors: "Dr. Arindam Chakraborty & Prof. Soumik Kumar Kundu",
    description:
      "A rugged, animal-friendly wearable collar and autonomous boundary management solution that creates invisible geofenced pasture boundaries. By combining high-precision GNSS positioning, acoustic deterrence cues, and tri-axial accelerometric rumination tracking, farmers can safeguard herds and track vital health indicators remotely.",
    highlights: [
      "Virtual polygon geofencing delivering gentle multi-tone acoustic alerts when approaching boundaries.",
      "Continuous rumination, step-count, and core temperature monitoring to identify livestock illness early.",
      "Solar-assisted ultra-durable IP67 water-resistant collar enclosure.",
      "Long-range RF communication eliminating dependencies on erratic rural cellular networks.",
    ],
    techStack: ["High-Precision GNSS", "Tri-Axial IMU", "Ultrasonic & Audio Deterrence", "Long-Range RF Mesh", "Solar Collar Enclosure"],
    impact: "Prevents cattle straying and road hazards while reducing labor costs for rural livestock cooperatives by over 50%.",
    featured: true,
  },
];

const HARDWARE_PROTOTYPES: HardwarePrototype[] = [
  {
    id: "proto-dso",
    title: "Portable Digital Storage Oscilloscope (DSO)",
    domain: "Instrumentation & Embedded Systems",
    status: "Award Winner",
    team: "Priyangshu Mazumder, Animesh Dutta, Soumyadeep Seth, Prativa Saha",
    mentors: "Prof. Dr. Subhabrata Banerjee",
    description: "Ultra-low-cost, pocket-sized dual-channel oscilloscope built on Raspberry Pi Pico and a high-speed analog frontend, streaming waveform telemetry to an Android app over Bluetooth.",
    specifications: [
      "Dual-channel analog acquisition up to 500 kS/s sampling rate",
      "Bluetooth LE real-time waveform visualization with trigger controls",
      "On-board FFT spectral analysis and frequency estimation",
      "Battery-powered hand-held form factor under ₹1,200 total BOM",
    ],
    techStack: ["Raspberry Pi Pico", "High-Speed ADC", "Android BLE App", "Signal Processing"],
  },
  {
    id: "proto-traffic",
    title: "FPGA-Based Adaptive Five-Point Traffic Management System",
    domain: "Smart Cities & VLSI Design",
    status: "Field Validated",
    team: "Soumyojit Chatterjee",
    mentors: "Dr. Mili Sarkar",
    description: "Hardwired digital logic controller implemented on Xilinx FPGA that dynamically computes optimal signal green-times based on multi-directional vehicular queue density.",
    specifications: [
      "Zero-latency hardware state-machine architecture for 5-road junction",
      "Emergency vehicle pre-emption override protocol with RFID priority",
      "Reduces idle intersection wait times by 38% under dense rush-hour flows",
      "Fault-tolerant fail-safe mode with autonomous battery backup",
    ],
    techStack: ["Verilog HDL", "Xilinx FPGA", "Sensory Mesh", "Hardware Synthesis"],
  },
  {
    id: "proto-roboguide",
    title: "RoboGuide: Autonomous Indoor Guidance Bot for Visually Impaired",
    domain: "Assistive Robotics & AI",
    status: "Lab Prototype",
    team: "Dr. Ratna Chakraborty & Student Robotics Team",
    mentors: "Dr. Ratna Chakraborty & Prof. Samit Karmakar",
    description: "Wheeled robotic guide dog alternative featuring 2D LiDAR indoor mapping, ultrasonic edge cliff detection, haptic steering handlebars, and natural voice announcements.",
    specifications: [
      "Real-time 2D SLAM indoor navigation without GPS dependency",
      "Dual directional haptic feedback in the ergonomic guide handle",
      "Multilingual voice prompts announcing department rooms and hazards",
      "Obstacle evasion radius of 2 meters with dynamic replanning",
    ],
    techStack: ["2D LiDAR", "STM32 MCU", "Haptic Motors", "Ultrasonic Array", "TTS Voice Engine"],
  },
  {
    id: "proto-mars-rover",
    title: "Autonomous Mars Rover ODDITY Prototype",
    domain: "Space Exploration Robotics",
    status: "Competition Winner",
    team: "Mars Rover Student Engineering Team",
    mentors: "Dr. Malay Gangopadhyay & Dr. Murari Shaw",
    description: "Rocker-bogie chassis planetary exploration rover equipped with stereoscopic 3D depth cameras, autonomous waypoint traversal, and a 5-DoF robotic sample retrieval manipulator.",
    specifications: [
      "Six-wheel independent high-torque hub motor drivetrain",
      "Stereo visual odometry navigating rocky terrains up to 45° inclines",
      "Precision robotic gripper capable of carrying 2.5 kg geological samples",
      "Telemetry transceiver link with 1.5 km clear line-of-sight range",
    ],
    techStack: ["ROS 2", "Rocker-Bogie Chassis", "Stereo Cameras", "5-DoF Arm", "Telemetry Radio"],
  },
  {
    id: "proto-drone-agri",
    title: "Multispectral Agriculture Drone & Biomass Health Scanner",
    domain: "Drone Robotics & AgriTech",
    status: "Field Validated",
    team: "Rishav Raj, Arijit Ghosh, Amar Pal",
    mentors: "Prof. Anindita Das Bhattacharjee",
    description: "Autonomous quadcopter payload combining calibrated multispectral vegetation sensors and GPS-guided autonomous grid flights to generate NDVI vegetation indices.",
    specifications: [
      "Calibrated red/near-infrared NDVI multispectral camera rig",
      "Autonomous mission planning with obstacle avoidance sonar",
      "Generates geo-tagged farm pest and irrigation deficiency maps",
      "28-minute flight endurance with quick-swap LiPo battery packs",
    ],
    techStack: ["Pixhawk Autopilot", "Multispectral Sensor", "QGroundControl", "NDVI Mapping"],
  },
  {
    id: "proto-fpga-medical",
    title: "FPGA 3D EM/MPM Medical Image Acceleration Framework",
    domain: "Biomedical Hardware Acceleration",
    status: "Research Ongoing",
    team: "Saptarshi Banerjee, Ayantika Mondal, Satavisha Dutta, Sayak Nandi",
    mentors: "Dr. Mili Sarkar",
    description: "High-throughput pipelined FPGA coprocessor running Expectation Maximization and Maximum Penalized Marginal segmentation on volumetric 3D clinical MRI scans.",
    specifications: [
      "Accelerates volumetric MRI segmentation by 14x over conventional CPUs",
      "Fixed-point optimized arithmetic reducing power budget to under 15W",
      "Direct PCIe streaming interface for medical workstation integration",
      "Validated against standardized clinical neuroimaging benchmarks",
    ],
    techStack: ["Xilinx Vivado", "VHDL", "PCIe DMA", "DICOM Image Pipelines"],
  },
];

const DOMAINS_LIST = [
  { id: "all", label: "All Project Videos", icon: Layers },
  { id: "CleanTech & Water", label: "CleanTech & Water", icon: Zap },
  { id: "Space & Embedded Optics", label: "Space & Embedded Optics", icon: Rocket },
  { id: "Environmental IoT", label: "Environmental IoT", icon: Leaf },
  { id: "Autonomous AgriTech & Robotics", label: "AgriTech & Robotics", icon: Brain },
  { id: "Edge AI & Embedded Vision", label: "Edge AI & Vision", icon: Cpu },
];

export default function InnovationProjects() {
  const { toast } = useToast();
  const [activeVideo, setActiveVideo] = useState<ProjectVideo>(PROJECT_VIDEOS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [lightboxVideo, setLightboxVideo] = useState<ProjectVideo | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cinemaStageRef = useRef<HTMLDivElement>(null);

  const filteredVideos = useMemo(() => {
    return PROJECT_VIDEOS.filter((video) => {
      const matchesSearch =
        searchQuery === "" ||
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        video.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.domain.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDomain = selectedDomain === "all" || video.domain === selectedDomain;

      return matchesSearch && matchesDomain;
    });
  }, [searchQuery, selectedDomain]);

  const handleSelectCinemaVideo = (video: ProjectVideo) => {
    setActiveVideo(video);
    if (cinemaStageRef.current) {
      cinemaStageRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShareVideo = (video: ProjectVideo) => {
    const url = `https://www.youtube.com/watch?v=${video.youtubeId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(video.id);
    toast({
      title: "YouTube Link Copied!",
      description: `Copied direct link for "${video.title}" to clipboard.`,
    });
    setTimeout(() => setCopiedId(null), 3000);
  };

  const getDomainColor = (domain: ProjectVideo["domain"]) => {
    switch (domain) {
      case "CleanTech & Water":
        return {
          badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
          glow: "from-emerald-500 to-teal-600",
          icon: Zap,
        };
      case "Space & Embedded Optics":
        return {
          badge: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
          glow: "from-amber-500 to-orange-600",
          icon: Rocket,
        };
      case "Environmental IoT":
        return {
          badge: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
          glow: "from-cyan-500 to-blue-600",
          icon: Leaf,
        };
      case "Autonomous AgriTech & Robotics":
        return {
          badge: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30",
          glow: "from-purple-500 to-indigo-600",
          icon: Brain,
        };
      case "Edge AI & Embedded Vision":
        return {
          badge: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
          glow: "from-blue-500 to-indigo-600",
          icon: Cpu,
        };
      default:
        return {
          badge: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
          glow: "from-blue-500 to-indigo-600",
          icon: Layers,
        };
    }
  };

  const activeDomainMeta = getDomainColor(activeVideo.domain);
  const ActiveDomainIcon = activeDomainMeta.icon;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-slate-950 via-[#070d1e] to-slate-900 text-white">
        {/* Glow Spheres */}
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Live Indicator Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-red-500/10 border border-red-500/30 text-red-300 backdrop-blur-md mb-6 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              <Youtube className="w-3.5 h-3.5 text-red-400" />
              <span>IEDC ECE Innovation Studio • Project Demos in Motion</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Engineering in Motion:{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                Project Videos & Prototypes
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-10">
              Watch real-world hardware demonstrations developed by student innovators and faculty researchers. From autonomous agricultural robotics and greywater reclamation to astronomical tracking and environmental IoT telemetry.
            </p>

            {/* Hero Quick Navigation */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#cinema-stage"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="w-4 h-4 fill-white" />
                Watch Featured Demos
              </a>

              <a
                href="#hardware-prototypes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Wrench className="w-4 h-4 text-sky-400" />
                Hardware Portfolio
              </a>

              <Link
                href="/contact?subject=Project%20Video%20Submission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-transparent hover:bg-white/5 border border-white/20 text-white transition-all"
              >
                <span>Submit a Project</span>
                <ArrowRight className="w-4 h-4 text-blue-400" />
              </Link>
            </div>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto"
          >
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">4+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Video Demonstrations</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Working Physical Hardware</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">6+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Laboratory Prototypes</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">Multi-Lab</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Interdisciplinary Scope</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THE MAIN CINEMA STAGE (FEATURED THEATRE PLAYER) */}
      {/* ========================================================================= */}
      <section id="cinema-stage" ref={cinemaStageRef} className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              <Sparkles className="w-4 h-4" />
              Featured Interactive Theatre
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Cinema Demonstration Stage
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Click any project video from the catalog below to stream it live on this interactive high-definition cinema player.
          </p>
        </div>

        {/* The Theatre Player Card */}
        <div className="rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left 7 Columns: The 16:9 Cinema Player Screen */}
            <div className="lg:col-span-7 bg-black relative flex items-center justify-center aspect-video w-full lg:aspect-auto lg:min-h-[480px]">
              <iframe
                key={activeVideo.youtubeId}
                className="w-full h-full lg:min-h-[480px]"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                title={activeVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Right 5 Columns: Project Dossier & Specs */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-slate-900 to-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                {/* Domain & Duration Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <Badge variant="outline" className={`text-xs ${activeDomainMeta.badge}`}>
                    <ActiveDomainIcon className="w-3.5 h-3.5 mr-1.5" />
                    {activeVideo.domain}
                  </Badge>

                  <span className="text-xs text-slate-400 flex items-center gap-1.5 font-medium bg-slate-800/80 px-2.5 py-1 rounded-full">
                    <Video className="w-3.5 h-3.5 text-blue-400" />
                    HD Demonstration
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2 leading-snug">
                  {activeVideo.title}
                </h3>
                {activeVideo.subtitle && (
                  <p className="text-xs text-slate-400 font-medium mb-5">{activeVideo.subtitle}</p>
                )}

                {/* Synopsis */}
                {activeVideo.description && (
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-light">
                    {activeVideo.description}
                  </p>
                )}

                {/* Key Technical Highlights */}
                {activeVideo.highlights.length > 0 && (
                  <div className="mb-6 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Key Engineering Innovations
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {activeVideo.highlights.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Hardware & Software Tech Stack */}
                {activeVideo.techStack.length > 0 && (
                  <div className="mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Technology & Sensor Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeVideo.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 text-slate-200 border border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Team & Mentors */}
                <div className="pt-4 mt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1.5">
                  <div>
                    <strong className="text-slate-200">Team Members: </strong> {activeVideo.team}
                  </div>
                  {activeVideo.facultyMentors && (
                    <div>
                      <strong className="text-slate-200">Faculty Mentors: </strong> {activeVideo.facultyMentors}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-slate-800 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => setLightboxVideo(activeVideo)}
                  variant="default"
                  size="sm"
                  className="flex-1 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md gap-1.5"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Theatre Lightbox</span>
                </Button>

                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-400" />
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <Button
                  onClick={() => handleShareVideo(activeVideo)}
                  variant="outline"
                  size="icon"
                  title="Copy Video Link"
                  aria-label="Copy Video Link"
                  className="h-8 w-8 rounded-lg shrink-0 border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  {copiedId === activeVideo.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. VIDEO SHOWCASE CATALOG & GALLERY */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                <Video className="w-4 h-4" />
                Video Archives & Demos
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                All Project Video Demonstrations
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {DOMAINS_LIST.map((domain) => {
                const Icon = domain.icon;
                const isSelected = selectedDomain === domain.id;
                return (
                  <button
                    key={domain.id}
                    onClick={() => setSelectedDomain(domain.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                        : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{domain.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video) => {
              const domainMeta = getDomainColor(video.domain);
              const DomainIcon = domainMeta.icon;
              const isCurrentlyPlaying = activeVideo.id === video.id;

              return (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className={`group relative flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden ${
                    isCurrentlyPlaying
                      ? "border-blue-500 ring-2 ring-blue-500/30"
                      : "border-slate-200 dark:border-slate-800 hover:border-blue-400/50"
                  }`}
                >
                  {/* YouTube Thumbnail with Play Button Overlay */}
                  <div
                    onClick={() => handleSelectCinemaVideo(video)}
                    className="relative aspect-video bg-black overflow-hidden cursor-pointer"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </div>
                    </div>

                    {isCurrentlyPlaying && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white flex items-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        Now On Stage
                      </span>
                    )}

                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-semibold bg-black/80 text-white">
                      YouTube HD
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <Badge variant="outline" className={`text-[10px] font-medium ${domainMeta.badge}`}>
                          <DomainIcon className="w-3 h-3 mr-1" />
                          {video.domain.split(" ")[0]}
                        </Badge>
                      </div>

                      <h3
                        onClick={() => handleSelectCinemaVideo(video)}
                        className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mb-2 cursor-pointer"
                      >
                        {video.title}
                      </h3>

                      {video.description ? (
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                          {video.description}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                          <strong className="text-slate-800 dark:text-slate-200">Team Members:</strong> {video.team}
                        </p>
                      )}

                      {video.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {video.techStack.slice(0, 3).map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <Button
                        onClick={() => handleSelectCinemaVideo(video)}
                        variant="default"
                        size="sm"
                        className="flex-1 text-xs font-semibold bg-slate-900 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-white shadow-sm"
                      >
                        {isCurrentlyPlaying ? "Streaming Above" : "Stream on Stage"}
                      </Button>

                      <Button
                        onClick={() => setLightboxVideo(video)}
                        variant="outline"
                        size="icon"
                        title="Open Lightbox"
                        aria-label={`Open ${video.title} in lightbox`}
                        className="h-8 w-8 rounded-lg shrink-0 border-slate-200 dark:border-slate-700"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PHYSICAL HARDWARE PROTOTYPES & LAB PORTFOLIO */}
      {/* ========================================================================= */}
      <section id="hardware-prototypes" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            <Wrench className="w-4 h-4" />
            Active Physical Prototypes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Hardware & Embedded Systems Portfolio
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Bench prototypes, field-tested robotics platforms, and FPGA accelerators designed and validated in the IEDC engineering laboratories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HARDWARE_PROTOTYPES.map((proto) => (
            <motion.div
              key={proto.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50">
                    {proto.domain}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {proto.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {proto.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {proto.description}
                </p>

                {/* Key Specs */}
                <div className="mb-4 space-y-1.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Bench Specifications
                  </div>
                  {proto.specifications.slice(0, 3).map((spec, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300 text-[11px]">
                      <Check className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {proto.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 space-y-0.5">
                <div>
                  <strong className="text-slate-700 dark:text-slate-300">Team: </strong> {proto.team}
                </div>
                <div>
                  <strong className="text-slate-700 dark:text-slate-300">Mentor: </strong> {proto.mentors}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. PROTOTYPING & MEDIA LAB FACILITIES */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Where Prototypes Come to Life
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Advanced fabrication testbenches and instrumentation environments supporting our student-faculty builders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Embedded IoT & Firmware Bench",
                desc: "High-bandwidth oscilloscopes, logic analyzers, RF spectrum analyzers, and multi-protocol hardware debuggers.",
                icon: Cpu,
              },
              {
                title: "Robotics & Actuation Workshop",
                desc: "Rocker-bogie chassis testing, 5-DoF robotic manipulators, motor dynamometers, and power battery testing units.",
                icon: Brain,
              },
              {
                title: "Additive Rapid Prototyping Cell",
                desc: "Precision FDM/SLA 3D printing, laser contour cutters, and custom casing fabrication for field deployments.",
                icon: Wrench,
              },
              {
                title: "RF & Antenna Testing Range",
                desc: "Anechoic chambers, vector network analyzers (VNA), and antenna radiation pattern characterization setups.",
                icon: Radio,
              },
            ].map((facility, idx) => {
              const FacIcon = facility.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                    <FacIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{facility.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{facility.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CALL TO ACTION: SUBMIT YOUR PROJECT VIDEO */}
      {/* ========================================================================= */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-400/30 px-3.5 py-1">
            Student & Faculty Showcase
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Built an Engineering Prototype at IEDC?
          </h2>
          <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl mx-auto mb-8 font-light">
            We feature groundbreaking working hardware demonstrations, contest-winning robotics, and IoT sensor deployments created by students and research scholars.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?subject=Submit%20Project%20Video"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-white text-blue-900 hover:bg-blue-50 shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Submit Your Video Demo
            </Link>
            <Link
              href="/innovation/patents"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-blue-800/80 hover:bg-blue-700/80 border border-blue-600/50 text-white transition-all"
            >
              Explore Granted Patents
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. THEATRE LIGHTBOX MODAL DIALOG */}
      {/* ========================================================================= */}
      <Dialog open={!!lightboxVideo} onOpenChange={(open) => !open && setLightboxVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden rounded-2xl bg-black border border-slate-800 text-white shadow-2xl">
          {lightboxVideo && (
            <div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${lightboxVideo.youtubeId}?autoplay=1&rel=0`}
                  title={lightboxVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-6 bg-slate-950">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <Badge variant="outline" className={`text-xs ${getDomainColor(lightboxVideo.domain).badge}`}>
                    {lightboxVideo.domain}
                  </Badge>
                  <span className="text-xs text-slate-400">HD Demonstration</span>
                </div>

                <DialogTitle className="text-xl font-bold text-white mb-2">
                  {lightboxVideo.title}
                </DialogTitle>

                {lightboxVideo.subtitle && (
                  <DialogDescription className="text-xs text-slate-400 mb-4">
                    {lightboxVideo.subtitle}
                  </DialogDescription>
                )}

                {lightboxVideo.description && (
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {lightboxVideo.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                  <div className="text-xs text-slate-400">
                    <strong className="text-slate-200">Team Members:</strong> {lightboxVideo.team}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`https://www.youtube.com/watch?v=${lightboxVideo.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-500 text-white"
                    >
                      <Youtube className="w-3.5 h-3.5" />
                      <span>Watch on YouTube</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}