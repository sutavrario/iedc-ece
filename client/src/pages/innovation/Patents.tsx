import { useState, useMemo } from "react";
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
  Search,
  Filter,
  Download,
  Building2,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  Share2,
  Cpu,
  Radio,
  Zap,
  HeartPulse,
  Rocket,
  Brain,
  Leaf,
  Layers,
  Award,
  Users,
  Briefcase,
  FileSpreadsheet,
  LayoutGrid,
  Table as TableIcon,
  RotateCcw,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Info,
  Globe,
  FileCheck,
  Flame,
  Wrench,
  Lock,
} from "lucide-react";

export type PatentDomain =
  | "Wearables & Healthcare"
  | "RF, Microwave & Antennas"
  | "CleanTech & Energy"
  | "IoT Security & Networks"
  | "Semiconductors & Photonics";

export type PatentJurisdiction = "International (UK IPO)" | "National (Indian Patent Office)";

export interface PatentItem {
  id: string;
  title: string;
  inventors: string;
  patentNumber?: string;
  applicationNumber?: string;
  grantDate?: string;
  filingDate?: string;
  jurisdiction: PatentJurisdiction;
  status: "Granted" | "Published" | "Under Examination";
  domain: PatentDomain;
  abstract: string;
  claimsHighlight: string;
  commercialImpact: string;
  featured?: boolean;
  supportingFiles?: string[];
}

const PATENTS_DATA: PatentItem[] = [
  {
    id: "pat-01",
    title: "Thermal Compress Lumbar Support Belt",
    inventors: "Suprava Jha, Mahek Khosla, Ishan Dutta, Dibyadarshi Das, Subhabrata Banerjee, Malay Gangopadhyay, Sanghamitra Poddar",
    patentNumber: "UK Design No: 6407070",
    applicationNumber: "6407070",
    filingDate: "25 November 2024",
    grantDate: "3 December 2024",
    jurisdiction: "International (UK IPO)",
    status: "Granted",
    domain: "Wearables & Healthcare",
    abstract: "An internationally registered ergonomic wearable lumbar support system combining localized therapeutic thermotherapy, flexible conformal heating elements, and biomechanical posture stabilization. Institution: Institute of Engineering & Management, Kolkata.",
    claimsHighlight: "Integrated thermoregulated lumbar contouring with flexible micro-heating channels and breathable orthopedic compression fabrics.",
    commercialImpact: "Licensed for clinical rehabilitation and occupational therapy, offering non-invasive relief for chronic lower back strain.",
    featured: true,
  },
  {
    id: "pat-02",
    title: "Smallest Isosceles Triangular Microstrip Patch Antenna for WLAN Application",
    inventors: "Patentee: Institute of Engineering and Management (Inventors not specified in certificate)",
    patentNumber: "550137 / 201931016609",
    applicationNumber: "201931016609",
    grantDate: "12 September 2024",
    jurisdiction: "National (Indian Patent Office)",
    status: "Granted",
    domain: "RF, Microwave & Antennas",
    abstract: "A high-performance miniaturized isosceles triangular microstrip patch antenna engineered for compact 2.4/5 GHz WLAN connectivity with superior gain and low return loss (Patent Certificate-1).",
    claimsHighlight: "Substantially reduced patch footprint through optimized corner truncation and coax feeding, achieving high radiation efficiency.",
    commercialImpact: "Ideal for integration in ultra-compact portable electronics, IoT hubs, and smart home wireless access points.",
    featured: true,
    supportingFiles: [
      "https://drive.google.com/file/d/1Esew30qmeX8Ax1wNWLnyOL5Bmzt6Inx5/view",
      "https://drive.google.com/file/d/1AQSgF9WV0o4yOIukH8Dijlmif8VoXtzS/view?usp=sharing",
      "https://drive.google.com/file/d/1ggpYG9saXyFOP86fwuKmKxY_KZryQAKc/view?usp=sharing",
    ],
  },
  {
    id: "pat-03",
    title: "SOLAR POWERED THERMAL JACKET",
    inventors: "Subhamoy Roy (Mentorship: IEDC ECE Faculty)",
    patentNumber: "Patent Granted (Reg: 2024)",
    grantDate: "29.05.2024",
    jurisdiction: "National (Indian Patent Office)",
    status: "Granted",
    domain: "CleanTech & Energy",
    abstract: "A climate-adaptive smart wearable garment featuring flexible photovoltaic film panels integrated on the outer fabric, powering embedded carbon nanotube heating grids with automatic thermal regulation.",
    claimsHighlight: "Autonomous solar energy harvesting with lightweight Li-ion buffering and micro-PID feedback maintaining comfortable body temperatures in sub-zero terrains.",
    commercialImpact: "Designed for high-altitude defense personnel, mountaineering, and cold-climate industrial fieldworkers.",
    featured: true,
  },
  {
    id: "pat-04",
    title: "MIMLI: A Lightweight Block Cipher for IoT Resource Constrained Devices",
    inventors: "Mihir Lal Saha, Dr. Malay Gangopadhyay, Dr. Sanghamitra Poddar, Dr. Subhabrata Banerjee, Dr. Siddhartha Roy, Sayan Chatterjee",
    applicationNumber: "Patent Journal Published",
    filingDate: "2024",
    jurisdiction: "National (Indian Patent Office)",
    status: "Published",
    domain: "IoT Security & Networks",
    abstract: "A hardware-optimized ultra-lightweight symmetric block cipher architecture specifically designed for 8-bit and 16-bit resource-constrained IoT edge sensors, RFID tags, and smart instrumentation.",
    claimsHighlight: "Minimal gate equivalent (GE) footprint with high algebraic resistance against differential and linear cryptanalysis attacks.",
    commercialImpact: "Enables bank-grade encryption on micro-power sensors without causing battery depletion or computational latency.",
    featured: true,
    supportingFiles: [
      "https://drive.google.com/file/d/1UJWijbwkG2ICHVqPGbL10mLZw17tYJil/view?usp=sharing",
    ],
  },
  {
    id: "pat-05",
    title: "PERSONALISED HEALTHCARE: MACHINE LEARNING-DRIVEN WEARABLE SENSOR MONITORING AND CLASSIFICATION",
    inventors: "Prof. Soumik Kumar Kundu, Prof. Samit Karmakar",
    applicationNumber: "202431065147 A",
    filingDate: "09.06.2024",
    jurisdiction: "National (Indian Patent Office)",
    status: "Published",
    domain: "Wearables & Healthcare",
    abstract: "A personalized physiological monitoring framework utilizing continuous wearable biosensors and lightweight edge machine learning models to detect anomalies and classify cardiac-respiratory distress patterns.",
    claimsHighlight: "Patient-specific adaptive classifier running on edge microcontroller architectures with automated cloud caregiver escalation.",
    commercialImpact: "Transforms remote geriatric care and post-operative home monitoring with early intervention alerts.",
  },
  {
    id: "pat-07",
    title: "SOLAR ENERGY DRIVEN AMMONIA SYNTHESIS IN WET NITROGEN ENVIRONMENT USING MODIFIED PEROVSKITE-NANOSTRUCTURE BASED PHOTO-CATALYTIC WATER SPLITTING",
    inventors: "Dr. G.S. Taki, Prof. Samit Karmakar, Prof. Soumik Kumar Kundu",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "CleanTech & Energy",
    abstract: "An ambient-condition green ammonia synthesis method employing engineered perovskite nanostructured photocatalysts driven purely by solar irradiation in humid nitrogen streams.",
    claimsHighlight: "Eliminates high-temperature, high-pressure Haber-Bosch requirements through photo-catalytic surface nitrogen reduction.",
    commercialImpact: "Pioneering pathway toward decentralized zero-carbon fertilizer synthesis and hydrogen carrier storage.",
  },
  {
    id: "pat-08",
    title: "IMPLEMENTATION OF SILICON-ON-INSULATOR (SOI) BASED POWER JUNCTION-LESS TRANSISTOR DEVICE SWITCHING IN SWITCH MODE POWER SUPPLY (SMPS) CIRCUIT",
    inventors: "Dr. Arindam Chakraborty, Dr. Malay Gangopadhyay",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "Semiconductors & Photonics",
    abstract: "High-efficiency power switching circuit utilizing junction-less Silicon-on-Insulator (SOI) transistors to minimize conduction losses and eliminate parasitic bipolar breakdown in compact SMPS topologies.",
    claimsHighlight: "Novel gate-drive configuration and SOI substrate topology yielding superior thermal dissipation and ultra-high frequency switching efficiency.",
    commercialImpact: "Reduces power adapter volume and heat dissipation in consumer electronics and electric vehicle onboard DC-DC converters.",
  },
  {
    id: "pat-09",
    title: "RESONANT FREQUENCY OPTIMIZATION AND FABRICATION OF COAXIALLY FED RECTANGULAR MICROSTRIP ANTENNA USING PARTICLE SWARM OPTIMIZATION ALGORITHM",
    inventors: "Dr. Malay Gangopadhyay",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "RF, Microwave & Antennas",
    abstract: "An algorithmic design methodology combining electromagnetic simulation models with Particle Swarm Optimization (PSO) to determine exact coaxial feed coordinates for maximum bandwidth and impedance matching.",
    claimsHighlight: "Automated convergence to optimal S11 return loss parameters without labor-intensive manual tuning.",
    commercialImpact: "Accelerates commercial RF front-end design cycles for 5G cellular basestations and defense telemetry receivers.",
  },
  {
    id: "pat-10",
    title: "A PERMANENT MAGNET ELECTRON CYCLOTRON RESONANCE (ECR) PLASMA ENHANCED MULTI-FACILITY NANO-METRIC FILM DEPOSITION SYSTEM",
    inventors: "Dr. G.S. Taki",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "Semiconductors & Photonics",
    abstract: "A high-density permanent magnet ECR plasma chemical vapor deposition setup capable of room-temperature, defect-free nanometric thin film growth for 2D materials and semiconductor layers.",
    claimsHighlight: "Engineered magnetic mirror confinement yielding high ion flux without requiring water-cooled electromagnetic coils.",
    commercialImpact: "Significantly lowers infrastructure costs for advanced nanotech and semiconductor research cleanrooms.",
  },
  {
    id: "pat-11",
    title: "THREE INPUT OPTICAL LOGIC GATE USING FOURIER TRANSFORM METHOD",
    inventors: "Dr. Mili Sarkar",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "Semiconductors & Photonics",
    abstract: "An all-optical three-input universal logic gate operating via spatial Fourier filtering and beam interference, processing computational bits at the speed of light.",
    claimsHighlight: "Eliminates electronic-to-optical conversion latencies and achieves ultra-low dynamic switching power in optical computing interconnects.",
    commercialImpact: "Foundational architecture for terabit-per-second optical interconnects in next-generation high-performance computing centers.",
  },
  {
    id: "pat-12",
    title: "REAL TIME LPG GAS MONITORING AND AUTOMATIC BOOKING ALERT WITH LPG LEAKAGE AND FIRE DETECTION",
    inventors: "Dr. Malay Gangopadhyay (IEDC ECE)",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "CleanTech & Energy",
    abstract: "An integrated residential and industrial LPG safety apparatus combining strain-gauge cylinder weight monitoring, MQ series gas leak detection, automated shutoff valve, and cellular alert transmission.",
    claimsHighlight: "Dual safety protocol executing instant solenoid supply cut-off while placing automatic cylinder refill orders when fuel levels fall below threshold.",
    commercialImpact: "Prevents residential kitchen fire catastrophes while automating domestic gas procurement.",
  },
  {
    id: "pat-13",
    title: "I – JAR: A SYSTEM FOR PERSONAL COOLING THROUGH COLD WATER SHOWERING",
    inventors: "Mihir Lal Saha, Dr. Malay Gangopadhyay",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "CleanTech & Energy",
    abstract: "A portable, ultra-efficient evaporative personal cooling unit engineered to provide localized microclimate temperature relief in extreme heatwave conditions without high-power compressors.",
    claimsHighlight: "Vortex-enhanced cold water atomization nozzle system maximizing latent heat absorption with minimal water consumption.",
    commercialImpact: "Provides life-saving thermal relief for outdoor laborers, traffic police, and agricultural workers facing rising summer temperatures.",
  },
  {
    id: "pat-15",
    title: "A SYSTEM ARCHITECTURE FOR BOTH SPECTRUM AND ENERGY EFFICIENT IOT NETWORK OPERATION",
    inventors: "Dr. Sutanu Ghosh, Dr. Malay Gangopadhyay",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "IoT Security & Networks",
    abstract: "A cognitive wireless protocol allocating spectrum slots dynamically while adapting transmit power based on channel fading statistics to double battery life across dense IoT mesh nodes.",
    claimsHighlight: "Cognitive spectrum sensing paired with energy-harvesting-aware packet scheduling for massive machine-type communications (mMTC).",
    commercialImpact: "Enables multi-year uninterrupted operation of agricultural and smart city environmental telemetry networks.",
  },
  {
    id: "pat-16",
    title: "SMART ALERTING SYSTEM FOR CRITICAL PATIENT",
    inventors: "Dr. Gobinda Sen, Mihir Lal Saha, Dr. Subhabrata Banerjee, Dr. Malay Gangopadhyay",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "Wearables & Healthcare",
    abstract: "An ICU and hospital bedside telemetry unit that continuously analyzes multiparametric patient telemetry and executes deterministic priority alerts to nursing staff via wireless wristbands.",
    claimsHighlight: "Multi-tiered triage classification mitigating alarm fatigue in clinical intensive care wards.",
    commercialImpact: "Dramatically improves response times to sudden hemodynamic deterioration in hospital recovery rooms.",
  },
  {
    id: "pat-17",
    title: "AQUALYNK: CONNECTED PISCICULTURE USING INTERNET OF THINGS (IOT)",
    inventors: "Dr. Subhabrata Banerjee, Dr. Malay Gangopadhyay, Dr. Sanghamitra Poddar",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "CleanTech & Energy",
    abstract: "A floating smart telemetry buoy and automated aerator controller regulating dissolved oxygen, ammonia, and water temperature in commercial aquaculture ponds.",
    claimsHighlight: "Real-time dissolved oxygen feedback activating surface aerators only when required, cutting fishery electricity bills by up to 45%.",
    commercialImpact: "Boosts aquaculture yield and fish survival rates for commercial fisheries across eastern India.",
  },
  {
    id: "pat-18",
    title: "A SYSTEM ARCHITECTURE FOR SECURED HEALTHCARE APPLICATION FOR NOMA ENABLED COGNITIVE RADIO SYSTEM",
    inventors: "Dr. Sutanu Ghosh (IEDC ECE)",
    applicationNumber: "IPO Filed / In Examination",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "IoT Security & Networks",
    abstract: "Non-Orthogonal Multiple Access (NOMA) physical layer security scheme shielding critical biomedical telemetry data against eavesdropping over shared wireless spectrum.",
    claimsHighlight: "Artificial noise injection and power allocation optimization safeguarding patient telemetry transmissions from hostile interceptors.",
    commercialImpact: "Ensures HIPAA-compliant wireless communications for connected surgical suites and wearable telemetry in smart hospitals.",
  },
  {
    id: "pat-19",
    title: "Electric Bicycle Powered by Sun Tracking Solar Panel",
    inventors: "Applicant: Institute of Engineering and Management (Inventors not specified in attached document)",
    applicationNumber: "201931024536",
    filingDate: "Published: 19 May 2023",
    jurisdiction: "National (Indian Patent Office)",
    status: "Under Examination",
    domain: "CleanTech & Energy",
    abstract: "An electric bicycle integrated with an automated sun-tracking photovoltaic panel assembly to maximize onboard solar charging efficiency during daily commutes.",
    claimsHighlight: "Dynamic solar azimuth/elevation tracking coupled with battery management circuitry for extended zero-emission pedal-assist range.",
    commercialImpact: "Supports sustainable urban micro-mobility and reduces grid charging dependency for campus and last-mile commuters.",
  },
  {
    id: "pat-20",
    title: "Solar Hybrid Scooter with Sun-Tracking Solar Panel",
    inventors: "Applicant: Institute of Engineering and Management (Inventors not specified in attached document)",
    applicationNumber: "202231054349",
    filingDate: "Published: 29 March 2024",
    jurisdiction: "National (Indian Patent Office)",
    status: "Published",
    domain: "CleanTech & Energy",
    abstract: "A solar-electric hybrid two-wheeler incorporating an active sun-tracking photovoltaic canopy to harvest solar energy both while parked and in motion.",
    claimsHighlight: "Dual-source hybrid power controller blending solar MPPT harvesting with high-efficiency brushless hub propulsion.",
    commercialImpact: "Lowers operating energy costs for everyday two-wheeler riders across sunny urban and semi-urban regions.",
  },
  {
    id: "pat-21",
    title: "Multi Voltage Power Distribution Device",
    inventors: "Sagnik Adhikary, Shrayas Mitra, Pratyush Kumar Dey, Supratim Mondal, Prasunita De, Dr. Subhabrata Banerjee, Dr. Malay Gangopadhyaya",
    patentNumber: "UK Design No: 6502043",
    applicationNumber: "6502043",
    filingDate: "28 January 2026",
    grantDate: "3 March 2026",
    jurisdiction: "International (UK IPO)",
    status: "Granted",
    domain: "CleanTech & Energy",
    abstract: "A UK IPO registered multi-voltage power distribution unit engineered at Institute of Engineering & Management, School of University of Engineering & Management for regulated multi-rail laboratory and field power delivery.",
    claimsHighlight: "Compact multi-rail output architecture with isolated protection stages and modular terminal ergonomics.",
    commercialImpact: "Streamlines prototyping benches, embedded testbeds, and field power setups requiring simultaneous multi-voltage rails.",
    featured: true,
  },
  {
    id: "pat-22",
    title: "Greywater Quality Monitoring and Filtration Device",
    inventors: "Rumani Sadhukhan, Sanga Bhattacharjee, Dr. Subhabrata Banerjee, Dr. Sutanu Ghosh, Dr. Malay Gangopadhyaya",
    patentNumber: "UK Design No: 6519502",
    applicationNumber: "6519502",
    filingDate: "13 April 2026",
    grantDate: "22 April 2026",
    jurisdiction: "International (UK IPO)",
    status: "Granted",
    domain: "CleanTech & Energy",
    abstract: "A UK IPO registered compact greywater quality monitoring and multi-stage filtration device developed at Institute of Engineering & Management, School of University of Engineering & Management.",
    claimsHighlight: "Integrated inline turbidity/pH sensing chamber paired with modular filtration cartridges for automated domestic water reuse.",
    commercialImpact: "Enables safe, decentralized household and institutional greywater recycling to conserve freshwater.",
    featured: true,
  },
  {
    id: "pat-23",
    title: "AI-Powered Cattle Health Monitoring Robot with Multi-Sensor Fusion Frameworks – FARMVITAL",
    inventors: "Kankana Karmakar, Samriddha Roy, Prajakta Ghosh, Prama Mondal, Amritangshu Das, Dr. Subhabrata Banerjee",
    patentNumber: "UK Design No: 6507098",
    applicationNumber: "6507098",
    filingDate: "14 February 2026",
    grantDate: "3 March 2026",
    jurisdiction: "International (UK IPO)",
    status: "Granted",
    domain: "IoT Security & Networks",
    abstract: "A UK IPO registered autonomous agricultural robotics design (FARMVITAL) combining multi-sensor fusion and AI analytics for continuous livestock health monitoring.",
    claimsHighlight: "Rugged mobile sensor platform fusing thermal, biometric, and behavioral telemetry for early livestock disease detection.",
    commercialImpact: "Supports precision dairy and livestock farming with automated health alerts and reduced veterinary response times.",
    featured: true,
  },
  {
    id: "pat-24",
    title: "Internet Network Hub for Agricultural Management",
    inventors: "Aparup Roychowdhury, Anu Shit, Aritra Mukherjee, Dr. Subhabrata Banerjee, Dr. Malay Gangopadhyay",
    patentNumber: "UK Design No: 6527263",
    applicationNumber: "6527263",
    filingDate: "18 May 2026",
    grantDate: "2 June 2026",
    jurisdiction: "International (UK IPO)",
    status: "Granted",
    domain: "IoT Security & Networks",
    abstract: "A UK IPO registered ruggedized field IoT gateway and internet network hub designed at Institute of Engineering & Management, School of University of Engineering & Management for smart agriculture.",
    claimsHighlight: "Weather-sealed multi-protocol agricultural hub aggregating soil, irrigation, and microclimate telemetry across remote farms.",
    commercialImpact: "Bridges rural connectivity gaps for precision irrigation and automated farm telemetry systems.",
  },
];

const DOMAINS_LIST: { id: PatentDomain | "all"; label: string; icon: any }[] = [
  { id: "all", label: "All Patents", icon: Layers },
  { id: "Wearables & Healthcare", label: "Wearables & HealthTech", icon: HeartPulse },
  { id: "RF, Microwave & Antennas", label: "RF & Antennas", icon: Radio },
  { id: "CleanTech & Energy", label: "CleanTech & Energy", icon: Zap },
  { id: "IoT Security & Networks", label: "IoT Security & Crypto", icon: Lock },
  { id: "Semiconductors & Photonics", label: "Semiconductors & VLSI", icon: Cpu },
];

export default function InnovationPatents() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<PatentDomain | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedPatent, setSelectedPatent] = useState<PatentItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered patents
  const filteredPatents = useMemo(() => {
    return PATENTS_DATA.filter((patent) => {
      const matchesSearch =
        searchQuery === "" ||
        patent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patent.inventors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (patent.patentNumber && patent.patentNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (patent.applicationNumber && patent.applicationNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
        patent.domain.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDomain = selectedDomain === "all" || patent.domain === selectedDomain;

      const matchesStatus =
        selectedStatus === "all" ||
        (selectedStatus === "granted" && patent.status === "Granted") ||
        (selectedStatus === "published" && patent.status === "Published") ||
        (selectedStatus === "examination" && patent.status === "Under Examination");

      const matchesJurisdiction =
        selectedJurisdiction === "all" ||
        (selectedJurisdiction === "uk" && patent.jurisdiction.includes("UK")) ||
        (selectedJurisdiction === "in" && patent.jurisdiction.includes("Indian"));

      return matchesSearch && matchesDomain && matchesStatus && matchesJurisdiction;
    });
  }, [searchQuery, selectedDomain, selectedStatus, selectedJurisdiction]);

  const grantedCount = useMemo(() => PATENTS_DATA.filter((p) => p.status === "Granted").length, []);
  const publishedCount = useMemo(() => PATENTS_DATA.filter((p) => p.status === "Published").length, []);
  const examinationCount = useMemo(() => PATENTS_DATA.filter((p) => p.status === "Under Examination").length, []);

  const handleCopyCitation = (patent: PatentItem) => {
    const citation = `Patent Disclosure: "${patent.title}". Inventors: ${patent.inventors}. Registration: ${patent.patentNumber || patent.applicationNumber || "Filed"}. Jurisdiction: ${patent.jurisdiction}. Status: ${patent.status}. IEDC ECE IEM Salt Lake.`;
    navigator.clipboard.writeText(citation);
    setCopiedId(patent.id);
    toast({
      title: "Patent Citation Copied!",
      description: "Standard patent citation copied to clipboard.",
    });
    setTimeout(() => setCopiedId(null), 3000);
  };

  const handleExportCSV = () => {
    const headers = [
      "Patent ID",
      "Title",
      "Inventors",
      "Patent / Application Number",
      "Jurisdiction",
      "Status",
      "Domain",
      "Grant Date",
    ];

    const rows = filteredPatents.map((p) => [
      `"${p.id}"`,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.inventors.replace(/"/g, '""')}"`,
      `"${(p.patentNumber || p.applicationNumber || "Filed").replace(/"/g, '""')}"`,
      `"${p.jurisdiction}"`,
      `"${p.status}"`,
      `"${p.domain}"`,
      `"${p.grantDate || "-"}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IEDC_ECE_Patents_Registry_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export Successful",
      description: `Exported ${filteredPatents.length} patent records to CSV.`,
    });
  };

  const getDomainStyle = (domain: PatentDomain) => {
    switch (domain) {
      case "Wearables & Healthcare":
        return {
          badge: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
          accent: "from-rose-500 to-pink-600",
          icon: HeartPulse,
        };
      case "RF, Microwave & Antennas":
        return {
          badge: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30",
          accent: "from-purple-500 to-indigo-600",
          icon: Radio,
        };
      case "CleanTech & Energy":
        return {
          badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
          accent: "from-emerald-500 to-teal-600",
          icon: Zap,
        };
      case "IoT Security & Networks":
        return {
          badge: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
          accent: "from-cyan-500 to-blue-600",
          icon: Lock,
        };
      case "Semiconductors & Photonics":
        return {
          badge: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
          accent: "from-amber-500 to-orange-600",
          icon: Cpu,
        };
      default:
        return {
          badge: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
          accent: "from-blue-500 to-indigo-600",
          icon: Layers,
        };
    }
  };

  const getStatusBadge = (status: PatentItem["status"], jurisdiction: PatentJurisdiction) => {
    if (status === "Granted") {
      const isUK = jurisdiction.includes("UK");
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
          isUK
            ? "bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300 border-amber-400/50 shadow-sm"
            : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300/50"
        }`}>
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isUK ? "UK Design Granted" : "Patent Granted"}
        </span>
      );
    }
    if (status === "Published") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-300/50">
          <Clock className="w-3.5 h-3.5" />
          Published
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300/50">
        <Clock className="w-3.5 h-3.5" />
        Under Examination
      </span>
    );
  };

  const flagshipPatents = useMemo(() => {
    return PATENTS_DATA.filter((p) => p.featured);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* ========================================================================= */}
      {/* 1. PRESTIGIOUS HERO SECTION (IPR DIRECTORATE) */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-slate-950 via-[#0a1128] to-slate-900 text-white">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Top Shield Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-amber-500/10 border border-amber-400/30 text-amber-300 backdrop-blur-md mb-6 shadow-inner">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>IEDC ECE Intellectual Property Rights (IPR) Cell</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-300 font-semibold">UK IPO & Indian Patent Office</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Intellectual Property &{" "}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-sky-300 bg-clip-text text-transparent">
                Protected Inventions
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-10">
              Transforming laboratory breakthroughs into legally protected intellectual property. Featuring international registered designs with the <strong>UK Intellectual Property Office (UK IPO)</strong> and granted inventions filed with the <strong>Indian Patent Office (IPO)</strong>.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#patents-register"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Search className="w-4 h-4" />
                Browse Patent Register
              </a>

              <button
                onClick={handleExportCSV}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-sky-400" />
                Export Patent Registry (CSV)
              </button>

              <Link
                href="/contact?subject=Patent%20Licensing%20Inquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-transparent hover:bg-white/5 border border-white/20 text-white transition-all"
              >
                <span>License a Patent</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16 max-w-5xl mx-auto"
          >
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Total Disclosures</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{PATENTS_DATA.length}+</div>
              <p className="text-xs text-slate-300 mt-1">International & National patents</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Granted</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-400">{grantedCount} Patents</div>
              <p className="text-xs text-slate-300 mt-1">UK Design & Indian IPO Granted</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Jurisdictions</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">UK & India</div>
              <p className="text-xs text-slate-300 mt-1">UKIPO & Patent Office India</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Disciplines</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">5 Domains</div>
              <p className="text-xs text-slate-300 mt-1">Wearables, RF, IoT & VLSI</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. FLAGSHIP PATENT SPOTLIGHTS */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 mb-2">
                <Sparkles className="w-4 h-4" />
                Crown Jewels of IEDC IPR
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Flagship Protected Inventions
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              High-profile granted international and national patents protecting critical technologies across thermal medical support, RF antennas, and IoT cryptography.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {flagshipPatents.map((patent, idx) => {
              const domainMeta = getDomainStyle(patent.domain);
              const DomainIcon = domainMeta.icon;
              return (
                <motion.div
                  key={patent.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 dark:hover:border-amber-500/50 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    {/* Top status */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${domainMeta.badge}`}>
                        <DomainIcon className="w-3.5 h-3.5" />
                        {patent.domain.split(" ")[0]}
                      </span>
                      {getStatusBadge(patent.status, patent.jurisdiction)}
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2 mb-3">
                      {patent.title}
                    </h3>

                    {/* Abstract snippet */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                      {patent.abstract}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Registration:</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] truncate max-w-[150px]">
                        {patent.patentNumber || patent.applicationNumber}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                      <span>{patent.jurisdiction.split(" ")[0]}</span>
                      {patent.grantDate && <span>Granted: {patent.grantDate}</span>}
                    </div>

                    <Button
                      onClick={() => setSelectedPatent(patent)}
                      variant="outline"
                      size="sm"
                      className="w-full mt-2 text-xs font-semibold justify-between border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      <span>View Patent Dossier</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MAIN INTERACTIVE PATENT REGISTER WITH SEARCH & FILTERS */}
      {/* ========================================================================= */}
      <section id="patents-register" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Comprehensive Patent & IP Register
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Search, filter, and audit intellectual property disclosures filed by the faculty and researchers of the Department of Electronics & Communication Engineering.
          </p>
        </div>

        {/* Filter Control Center */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by patent title, inventor, number, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 py-2.5 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus-visible:ring-amber-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Status:
              </span>
              {[
                { id: "all", label: "All Statuses" },
                { id: "granted", label: `Granted (${grantedCount})` },
                { id: "published", label: `Published (${publishedCount})` },
                { id: "examination", label: `Examination (${examinationCount})` },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setSelectedStatus(st.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedStatus === st.id
                      ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* View Mode & Export Actions */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setViewMode("grid")}
                  title="Grid View"
                  aria-label="Grid View"
                  className={`p-1.5 rounded-md text-xs font-medium transition-colors ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-sm"
                      : "text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  title="Audited Table View"
                  aria-label="Audited Table View"
                  className={`p-1.5 rounded-md text-xs font-medium transition-colors ${
                    viewMode === "table"
                      ? "bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-sm"
                      : "text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  <TableIcon className="w-4 h-4" />
                </button>
              </div>

              <Button
                onClick={handleExportCSV}
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs font-semibold rounded-lg border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>CSV</span>
              </Button>
            </div>
          </div>

          {/* Domain Filter Pills */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Domain:
            </span>
            {DOMAINS_LIST.map((domain) => {
              const Icon = domain.icon;
              const isSelected = selectedDomain === domain.id;
              const count =
                domain.id === "all"
                  ? PATENTS_DATA.length
                  : PATENTS_DATA.filter((p) => p.domain === domain.id).length;

              return (
                <button
                  key={domain.id}
                  onClick={() => setSelectedDomain(domain.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                    isSelected
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{domain.label}</span>
                  <span
                    className={`ml-1 text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isSelected
                        ? "bg-slate-700 text-white dark:bg-slate-200 dark:text-slate-900"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Result Count and Quick Reset */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <div>
              Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredPatents.length}</strong> of{" "}
              {PATENTS_DATA.length} patent disclosures
            </div>
            {(searchQuery || selectedDomain !== "all" || selectedStatus !== "all" || selectedJurisdiction !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDomain("all");
                  setSelectedStatus("all");
                  setSelectedJurisdiction("all");
                }}
                className="inline-flex items-center gap-1 text-amber-800 dark:text-amber-400 hover:underline font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. VIEW MODES: GRID CARDS VIEW */}
        {/* ========================================================================= */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredPatents.map((patent) => {
                const domainMeta = getDomainStyle(patent.domain);
                const DomainIcon = domainMeta.icon;

                return (
                  <motion.div
                    key={patent.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex flex-col justify-between bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 dark:hover:border-amber-500/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    {/* Top Accent Bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${domainMeta.accent}`} />

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Domain Tag & Status */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="outline" className={`text-xs font-medium ${domainMeta.badge}`}>
                            <DomainIcon className="w-3 h-3 mr-1.5" />
                            {patent.domain}
                          </Badge>
                          {getStatusBadge(patent.status, patent.jurisdiction)}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-3 mb-4 leading-snug">
                          {patent.title}
                        </h3>

                        {/* Registration Number Strip */}
                        <div className="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-400">Registration / App No.</div>
                            <div className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px] sm:max-w-[180px]">
                              {patent.patentNumber || patent.applicationNumber || "Filed in IPO"}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-400">Jurisdiction</div>
                            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              {patent.jurisdiction.includes("UK") ? "UK IPO (Intl)" : "Indian IPO"}
                            </div>
                          </div>
                        </div>

                        {/* Inventors */}
                        <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 mb-4">
                          <div className="flex items-start gap-2">
                            <Users className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-slate-800 dark:text-slate-200">Inventor(s): </span>
                              <span className="line-clamp-2">{patent.inventors}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Bottom Actions */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                        <Button
                          onClick={() => setSelectedPatent(patent)}
                          variant="default"
                          size="sm"
                          className="flex-1 text-xs font-semibold bg-slate-900 hover:bg-amber-600 text-white dark:bg-slate-800 dark:hover:bg-amber-600 shadow-sm"
                        >
                          View Patent Dossier
                        </Button>

                        <Button
                          onClick={() => handleCopyCitation(patent)}
                          variant="outline"
                          size="icon"
                          title="Copy Citation"
                          aria-label="Copy Citation"
                          className="h-8 w-8 rounded-lg shrink-0 border-slate-200 dark:border-slate-700"
                        >
                          {copiedId === patent.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* ========================================================================= */
          /* 5. VIEW MODES: AUDITED REGISTER TABLE VIEW */
          /* ========================================================================= */
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Patent Title</th>
                    <th className="py-3.5 px-4">Inventors</th>
                    <th className="py-3.5 px-4">Patent / Application No.</th>
                    <th className="py-3.5 px-4">Jurisdiction</th>
                    <th className="py-3.5 px-4">Domain</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredPatents.map((patent) => {
                    const domainMeta = getDomainStyle(patent.domain);
                    return (
                      <tr
                        key={patent.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-xs">
                          <button
                            onClick={() => setSelectedPatent(patent)}
                            className="text-left hover:text-amber-600 dark:hover:text-amber-400 font-semibold line-clamp-2"
                          >
                            {patent.title}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[200px]">
                          <div className="line-clamp-2">{patent.inventors}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {patent.patentNumber || patent.applicationNumber || "Filed"}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                          {patent.jurisdiction.includes("UK") ? "UK IPO" : "Indian IPO"}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${domainMeta.badge}`}>
                            {patent.domain.split(" ")[0]}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {getStatusBadge(patent.status, patent.jurisdiction)}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Button
                            onClick={() => setSelectedPatent(patent)}
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5 text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40"
                          >
                            Dossier
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {filteredPatents.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
            <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No matching patent records found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-4">
              Try adjusting your search terms or resetting the domain and status filters.
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedDomain("all");
                setSelectedStatus("all");
                setSelectedJurisdiction("all");
              }}
              variant="outline"
              size="sm"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 6. IPR SUPPORT & FILING LIFECYCLE (4 STEPS) */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 mb-2">
              <ShieldCheck className="w-4 h-4" />
              Institutional Patent Support
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              The IEDC Patenting & IP Commercialization Flow
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              How student and faculty innovations are evaluated, protected, and legally filed through institutional grant sponsorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Invention Disclosure Form (IDF)",
                desc: "Innovators submit technical abstracts, block diagrams, and claims. The IPR Cell initiates exhaustive international prior-art novelty searches.",
                icon: FileCheck,
              },
              {
                step: "02",
                title: "Scrutiny & Patentability Review",
                desc: "The IPR Advisory Board examines patent eligibility, non-obviousness, and industrial applicability before clearing filing budgets.",
                icon: Users,
              },
              {
                step: "03",
                title: "Drafting & Official Filing",
                desc: "Patent attorneys prepare provisional or complete patent specifications, filing with the Indian Patent Office (IPO) or foreign patent authorities (UK IPO).",
                icon: ShieldCheck,
              },
              {
                step: "04",
                title: "Grant & Commercial Licensing",
                desc: "Following publication and examination, granted patents are registered and offered to industry partners for commercial technology licensing.",
                icon: Award,
              },
            ].map((item, idx) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-slate-500 dark:text-slate-400">{item.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CALL TO ACTION: PATENT LICENSING & TECH TRANSFER */}
      {/* ========================================================================= */}
      <section className="py-20 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-amber-500/20 text-amber-300 border-amber-400/30 px-3.5 py-1">
            Technology Transfer & Licensing
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Interested in Licensing Our Patented Inventions?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 font-light">
            We partner with industry leaders, startups, and manufacturing enterprises for commercial technology transfers, joint patent commercialization, and spin-off ventures.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?subject=Patent%20Licensing%20Inquiry"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:from-amber-300 hover:to-yellow-400 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Initiate Tech Transfer Inquiry
            </Link>
            <Link
              href="/innovation/startups"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-white transition-all"
            >
              Explore Incubated Startups
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. DETAILED PATENT DOSSIER DIALOG (MODAL) */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedPatent} onOpenChange={(open) => !open && setSelectedPatent(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {selectedPatent && (
            <div>
              <DialogHeader className="mb-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="outline" className={`text-xs ${getDomainStyle(selectedPatent.domain).badge}`}>
                    {selectedPatent.domain}
                  </Badge>
                  {getStatusBadge(selectedPatent.status, selectedPatent.jurisdiction)}
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {selectedPatent.jurisdiction}
                  </span>
                </div>
                <DialogTitle className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {selectedPatent.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500 mt-1">
                  Official IPR Registry Dossier • Ref: {selectedPatent.id}
                </DialogDescription>
              </DialogHeader>

              {/* Legal Number & Status Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 mb-6 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400 font-medium uppercase text-[10px] block">Patent / Application No.</span>
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {selectedPatent.patentNumber || selectedPatent.applicationNumber || "Filed in Patent Office"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 font-medium uppercase text-[10px] block">Legal Status</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedPatent.status}</span>
                </div>
                {selectedPatent.grantDate && (
                  <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400 font-semibold">Official Grant Date: </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{selectedPatent.grantDate}</span>
                  </div>
                )}
              </div>

              {/* Inventors Section */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  Inventor(s) & Faculty Leadership
                </h4>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {selectedPatent.inventors}
                </div>
              </div>

              {/* Abstract */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-amber-500" />
                  Invention Abstract & Novelty
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  {selectedPatent.abstract}
                </p>
              </div>

              {/* Claims & Commercial Impact */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                  Key Technological Claims & Commercial Impact
                </h4>
                <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200">Claim Highlights: </strong>
                    <span className="text-slate-600 dark:text-slate-300">{selectedPatent.claimsHighlight}</span>
                  </div>
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200">Commercial Value: </strong>
                    <span className="text-slate-600 dark:text-slate-300">{selectedPatent.commercialImpact}</span>
                  </div>
                </div>
              </div>

              {/* Supporting Files (if any) */}
              {selectedPatent.supportingFiles && selectedPatent.supportingFiles.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
                    Official Supporting Documents
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatent.supportingFiles.map((file, i) => (
                      <a
                        key={i}
                        href={file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Patent Certificate / Gazette {i + 1}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <Button
                  onClick={() => handleCopyCitation(selectedPatent)}
                  variant="outline"
                  size="sm"
                  className="gap-2 text-xs font-semibold"
                >
                  {copiedId === selectedPatent.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy Patent Citation</span>
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setSelectedPatent(null)}
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    Close
                  </Button>
                  <Link
                    href={`/contact?subject=${encodeURIComponent("Inquiry regarding licensing patent: " + selectedPatent.title)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-sm transition-all"
                  >
                    <span>License / Collaborate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}