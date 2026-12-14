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
import { EXTRA_IN_HOUSE_GRANTS } from "@/data/inHouseGrants";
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
} from "lucide-react";

export type ProjectDomain =
  | "CleanTech & EV Mobility"
  | "HealthTech & Assistive Devices"
  | "5G, RF & Defense Tech"
  | "Space & Aerospace Tech"
  | "AI, Data Science & IoT"
  | "Sensors & Agriculture"
  | "Nano-materials & Semiconductors";

export type AgencyType = "Government" | "Industry MoU" | "Institutional";

export interface SponsoredProject {
  id: string;
  title: string;
  pi: string;
  supportingAgency: string;
  agencyType: AgencyType;
  duration: string;
  status: "Ongoing" | "Sanctioned (Govt)" | "MoU Active" | "Completed";
  domain: ProjectDomain;
  amount: string;
  amountValue: number; // in INR for computation
  sanctionRef?: string;
  abstract: string;
  impact: string;
  featured?: boolean;
}

const RESEARCH_PROJECTS: SponsoredProject[] = [
  {
    id: "grant-isro",
    title: "Co-development and fabrication of Lunar Lander Hardware Simulation Setup with 2 Quadcopters and 6 WSN nodes",
    pi: "Prof. Samiran Chattopadhyay, Prof. Subhabrata Banerjee",
    supportingAgency: "ISRO Respond project in collaboration with Jadavpur University",
    agencyType: "Government",
    duration: "Ongoing",
    status: "Sanctioned (Govt)",
    domain: "Space & Aerospace Tech",
    amount: "₹2.67 Lakhs",
    amountValue: 267000,
    abstract: "Collaborative ISRO Respond research initiative with Jadavpur University focused on co-developing and fabricating a Lunar Lander hardware simulation testbed integrating two quadcopters and six wireless sensor network (WSN) nodes.",
    impact: "Advances hardware-in-the-loop planetary descent and autonomous multi-node wireless telemetry validation for space robotics.",
    featured: true,
  },
  {
    id: "grant-01",
    title: "Next-Gen Smart Low Cost EV with Cutting-Edge Charging Technology",
    pi: "Prof. Rajib Ghosh (PI), Prof. Amit Kumar Das (Co-PI), Prof. Rintu Kumar Gayen (Co-PI), Prof. Mohidur Rahaman (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2025 to 2027",
    status: "Ongoing",
    domain: "CleanTech & EV Mobility",
    amount: "₹5.0 Lakhs",
    amountValue: 500000,
    abstract: "Design and fabrication of high-efficiency regenerative drive systems, ultra-low loss battery management architecture, and modular high-speed inductive charging circuitry tailored for affordable urban electric mobility.",
    impact: "Accelerates indigenous electric mobility adoption, drastically cuts battery degradation rates, and enables micro-grid interoperability.",
    featured: true,
  },
  {
    id: "grant-03",
    title: "Design and Fabrication of Pico-Satellite",
    pi: "Dr. Murari Shaw (PI)",
    supportingAgency: "IEM Advanced Space Research Fund",
    agencyType: "Institutional",
    duration: "2025 to 2026",
    status: "Ongoing",
    domain: "Space & Aerospace Tech",
    amount: "₹4.5 Lakhs",
    amountValue: 450000,
    abstract: "Cubesat-class miniature satellite housing sub-gigahertz telemetry, passive magnetic stabilization, solar energy harvesting modules, and environmental orbital sensor payloads for low-Earth orbit observations.",
    impact: "Establishes institutional aerospace fabrication capabilities and provides student researchers hands-on satellite payload calibration experience.",
    featured: true,
  },
  {
    id: "grant-04",
    title: "Abot AI: Root Cause Analysis of Mobility and Infrastructure KPIs with Real-Time Data and 5G Call Flow",
    pi: "Joint Collaborative Mentorship (IEM Kolkata & Rebaca Technologies)",
    supportingAgency: "Rebaca Technologies Pvt. Ltd (Industry MoU)",
    agencyType: "Industry MoU",
    duration: "2024 to Present",
    status: "MoU Active",
    domain: "5G, RF & Defense Tech",
    amount: "Industry Sponsored MoU",
    amountValue: 350000,
    abstract: "Autonomous carrier-grade telemetry analytics diagnosing 5G Core, gNodeB handover failures, and packet transmission latency bottlenecks in high-throughput telecom service networks.",
    impact: "Direct industry technology transfer improving quality-of-service diagnostics for commercial telecom operators and 5G testbeds.",
    featured: true,
  },
  {
    id: "grant-05",
    title: "IoT-Driven Electric Bike with Smart Navigation and Predictive Maintenance",
    pi: "Prof. Amit Kumar Das (PI), Prof. Rajib Ghosh (Co-PI), Prof. Rintu Kumar Gayen (Co-PI), Prof. Mohidur Rahaman (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2025 to 2027",
    status: "Ongoing",
    domain: "CleanTech & EV Mobility",
    amount: "₹3.5 Lakhs",
    amountValue: 350000,
    abstract: "Development of connected telemetry unit with edge sensor fusion for real-time motor thermal profiling, battery cell degradation tracking, and adaptive GPS route planning.",
    impact: "Reduces unexpected electric vehicle breakdowns by 40% through continuous edge telemetry and predictive component servicing alerts.",
  },
  {
    id: "grant-06",
    title: "IoT-Based Voice-Activated Smart Wheelchair with Stair-Climbing Ability for Patients Having Neurological Disorders",
    pi: "Dr. Arindam Chakraborty (PI), Prof. Arunava Mukhopadhyay (Co-PI), Prof. Samit Karmakar (Co-PI)",
    supportingAgency: "IEM-UEM R&D Grant-in-Aid",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "HealthTech & Assistive Devices",
    amount: "₹85 Thousand",
    amountValue: 85000,
    abstract: "Multi-modal assistive wheelchair combining acoustic voice phoneme classification, obstacle avoidance radar, and mechanical continuous-track articulation for multi-tier stair negotiation.",
    impact: "Restores architectural mobility and independence for individuals with severe motor impairments and neurological movement disorders.",
  },
  {
    id: "grant-07",
    title: "Smart Safety Glasses for the Visually Impaired: Integrating Object Detection, Sound Analysis and Speech Recognition",
    pi: "Prof. Amit Kumar Das (PI), Dr. Ratna Chakraborty (Co-PI)",
    supportingAgency: "IEM Grant-in-Aid Project Fund",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "HealthTech & Assistive Devices",
    amount: "₹75 Thousand",
    amountValue: 75000,
    abstract: "Wearable edge AI glasses featuring low-power neural compute vision, bone-conduction audio cues, and ultrasonic depth estimation to assist visually impaired individuals in spatial navigation.",
    impact: "Delivers an affordable, hands-free assistive vision solution that alerts users to low-hanging obstacles and approaching hazards in real time.",
  },
  {
    id: "grant-08",
    title: "Wearable Antenna Design for Defense Application",
    pi: "Prof. Malay Gangopadhyay (PI), Prof. Ardhendu Kundu (Co-PI), Prof. Sayan Sarkar (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "5G, RF & Defense Tech",
    amount: "₹1.0 Lakh",
    amountValue: 100000,
    abstract: "Conformal flexible textile antenna array operating in ultra-wideband defense frequencies with high SAR efficiency, water-repellent encapsulation, and low radar cross-section.",
    impact: "Enables covert tactical tactical body-worn telemetry communication without encumbering military personnel with rigid external antennas.",
  },
  {
    id: "grant-09",
    title: "Reconfigurable Intelligent Surfaces (RIS) Using Metasurfaces for 5G, IoT and Smart Applications",
    pi: "Prof. Malay Gangopadhyay (PI), Prof. Ardhendu Kundu (Co-PI), Prof. Sayan Sarkar (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "5G, RF & Defense Tech",
    amount: "₹1.5 Lakhs",
    amountValue: 150000,
    abstract: "Phase-tunable varactor-loaded metasurface reflectors optimizing line-of-sight signal propagation in dense urban millimeter-wave 5G environments and cellular dead zones.",
    impact: "Overcomes millimeter-wave attenuation obstacles in smart buildings and urban canyons, multiplying wireless coverage footprint by up to 3x.",
  },
  {
    id: "grant-10",
    title: "Reconfigurable Intelligent Surfaces for Next Generation Wireless Communication",
    pi: "Dr. Sutanu Ghosh (PI)",
    supportingAgency: "IEM Grant-in-Aid Project Fund",
    agencyType: "Institutional",
    duration: "Sep-24 to 2026",
    status: "Ongoing",
    domain: "5G, RF & Defense Tech",
    amount: "₹20 Thousand",
    amountValue: 20000,
    abstract: "Sub-6 GHz and mmWave dynamic beamforming algorithms leveraging digital codebook configurations for intelligent electromagnetic surface reconfiguration.",
    impact: "Reduces RF transmission energy overhead and mitigates inter-cell co-channel interference for next-generation 6G cellular trials.",
  },
  {
    id: "grant-11",
    title: "Design and Fabrication of Low-Cost Portable Microwave Sensors for Food Adulteration Detection",
    pi: "Dr. Gobinda Sen (PI), Prof. Ardhendu Kundu (Co-PI), Prof. Sayan Sarkar (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "Sensors & Agriculture",
    amount: "₹15 Thousand",
    amountValue: 15000,
    abstract: "Resonant cavity microwave perturbational sensor detecting minute dielectric permittivity shifts in edible oils and dairy products for instant on-site adulteration inspection.",
    impact: "Provides rapid, non-destructive food quality verification suitable for farmers, dairy cooperatives, and consumer safety inspectors.",
  },
  {
    id: "grant-12",
    title: "Design and Fabrication of Microwave Biosensors on Unconventional 3D Printed Substrate for Medical Diagnosis",
    pi: "Prof. Srijita Chakraborty (PI), Prof. Malay Gangopadhyay (Co-PI), Prof. Ardhendu Kundu (Co-PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2024 to 2026",
    status: "Ongoing",
    domain: "HealthTech & Assistive Devices",
    amount: "₹1.25 Lakhs",
    amountValue: 125000,
    abstract: "Additive-manufactured biocompatible polymer microfluidic chips integrated with planar microwave resonator rings for label-free biomarker concentration monitoring.",
    impact: "Enables ultra-affordable point-of-care disease diagnostics without requiring expensive clinical optical spectroscopy equipment.",
  },
  {
    id: "grant-13",
    title: "Design and Development of a Low-Cost Precise Electrometer for I-V Characterization of Carbon Thin Films",
    pi: "Prof. Samit Karmakar (PI), Dr. Mili Sarkar (Co-PI), Prof. Dr. G.S. Taki (Co-PI)",
    supportingAgency: "IEM-UEM R&D Grant-in-Aid",
    agencyType: "Institutional",
    duration: "2024 to Present",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹30 Thousand",
    amountValue: 30000,
    abstract: "Femtoampere-resolution current-voltage test instrumentation with ultra-low leakage guard rings for characterization of carbon allotrope and CVD graphene thin-film samples.",
    impact: "Substantially lowers laboratory equipment barriers for advanced nano-materials research in developing academic institutions.",
  },
  {
    id: "grant-14",
    title: "Smart Attendance System (Gen 2.0)",
    pi: "Dr. Mili Sarkar (PI), Prof. Samit Karmakar (Co-PI)",
    supportingAgency: "IEM-UEM R&D Grant-in-Aid",
    agencyType: "Institutional",
    duration: "2024 to Present",
    status: "Ongoing",
    domain: "AI, Data Science & IoT",
    amount: "₹20 Thousand",
    amountValue: 20000,
    abstract: "Edge computer vision attendance framework with anti-spoofing depth analysis and automated institutional ERP synchronization for high-density academic lecture halls.",
    impact: "Eliminates attendance proxy fraud and saves over 15 minutes of instructional class time per academic session across campus halls.",
  },
  {
    id: "grant-15",
    title: "Development of an AI-Based Stock Market Analysis Application Integrating Mood Monitoring, Geopolitics and Industry-Specific Factors",
    pi: "Prof. Soumik Kumar Kundu (PI)",
    supportingAgency: "IEM-UEM R&D Grant-in-Aid",
    agencyType: "Institutional",
    duration: "2024 to Present",
    status: "Ongoing",
    domain: "AI, Data Science & IoT",
    amount: "₹20 Thousand",
    amountValue: 20000,
    abstract: "Hybrid transformer architecture fusing multimodal financial news sentiment, macroeconomic indicators, and market order book microstructures for volatility forecasting.",
    impact: "Provides quantitative risk modeling tools empowering retail investors and academic financial analysts with institutional-grade insights.",
  },
  {
    id: "grant-16",
    title: "AI-Based Smart Farming for Enhanced Agricultural Productivity and Sustainability",
    pi: "Prof. Soumik Kumar Kundu (PI)",
    supportingAgency: "IEM-UEM R&D Grant-in-Aid",
    agencyType: "Institutional",
    duration: "2024 to Present",
    status: "Ongoing",
    domain: "Sensors & Agriculture",
    amount: "₹8.5 Thousand",
    amountValue: 8500,
    abstract: "Solar-powered LoRaWAN sensor network monitoring soil moisture, NPK gradients, and ambient microclimate with predictive precision irrigation scheduling.",
    impact: "Conserves up to 35% agricultural freshwater usage while boosting crop yield consistency across varied soil profiles.",
  },
  {
    id: "grant-17",
    title: "Deep Learning Techniques for Predictions in Complex Time-Sequence Based Dynamic Systems",
    pi: "Prof. Soumik Kumar Kundu (PI)",
    supportingAgency: "IEM R&D Project Fund",
    agencyType: "Institutional",
    duration: "2025 to Present",
    status: "Ongoing",
    domain: "AI, Data Science & IoT",
    amount: "₹50 Thousand",
    amountValue: 50000,
    abstract: "Temporal convolutional networks and state-space architectures modeling nonlinear dynamical physical systems with chaotic attractors and long memory dependencies.",
    impact: "Enhances predictive precision across complex thermodynamic, environmental, and mechanical continuous-time degradation systems.",
  },
  {
    id: "grant-18",
    title: "Design and Hardware Implementation of Light Weight Cryptographic Algorithm for Resource Constrained IoT Devices and Sensors",
    pi: "Dr. Sanghamitra Poddar (PI)",
    supportingAgency: "Institutional Major R&D Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "AI, Data Science & IoT",
    amount: "₹16.0 Lakhs",
    amountValue: 1600000,
    abstract: "VLSI hardware implementation of ultralight block cipher primitives minimizing gate count and power consumption on edge microcontrollers and FPGA nodes.",
    impact: "Secures critical smart grid and telemetry sensor networks against cyber attacks without depleting node battery life.",
  },
  {
    id: "grant-19",
    title: "Multi-Modal Data Acquisition and Analysis Using Drones for Agriculture and Environmental Preservation",
    pi: "Prof. Anindita Das Bhattacharjee (PI)",
    supportingAgency: "Institutional Major R&D Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Sensors & Agriculture",
    amount: "₹9.0 Lakhs",
    amountValue: 900000,
    abstract: "Multispectral UAV imaging pipeline with automated canopy health assessment, NDVI extraction, and localized micro-pesticide spraying telemetry.",
    impact: "Reduces agricultural chemical runoff into waterways by 60% through targeted spot application and early crop disease detection.",
  },
  {
    id: "grant-20",
    title: "Performance Enhancement of Existing Indigenous DC Magnetron Sputtering Setup Using High Vacuum System for Developing Contaminant Free Nano-Metric Metallic Thin Film",
    pi: "Prof. Soumik Kumar Kundu (PI)",
    supportingAgency: "Advanced Materials Research Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹16.0 Lakhs",
    amountValue: 1600000,
    abstract: "High-vacuum turbomolecular pumping upgrade and magnetron cathode confinement redesign for atomic-layer smooth semiconductor thin films.",
    impact: "Empowers in-house synthesis of high-purity nanometric metallic films for next-generation semiconductor device prototypes.",
  },
  {
    id: "grant-21",
    title: "Surface Profile Study of an In-House Developed Metallic and Non-Metallic Thin Films Using a Stylus-Type Surface Profilometer",
    pi: "Prof. Soumik Kumar Kundu (PI)",
    supportingAgency: "Advanced Materials Research Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹16.0 Lakhs",
    amountValue: 1600000,
    abstract: "Nanoscale topography metrology analyzing surface roughness, film stress, and thickness uniformity of magnetron-sputtered dielectric and metallic coatings.",
    impact: "Guarantees reliable structural characterization for novel semiconductor alloys and optical thin-film coatings.",
  },
  {
    id: "grant-22",
    title: "Design and Development of an Efficient ALU for High Speed and Low Power Applications",
    pi: "Dr. Mili Sarkar (PI)",
    supportingAgency: "Institutional Advanced Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹8.3 Lakhs",
    amountValue: 830000,
    abstract: "Sub-threshold CMOS and reversible logic arithmetic logic unit architectures designed for ultra-low energy edge AI compute units.",
    impact: "Reduces digital arithmetic dynamic power dissipation by 28% for wearable computing cores.",
  },
  {
    id: "grant-23",
    title: "Incorporation of 2D-Material Based Solid State Gas Sensor Devices Towards the Application of Healthcare Monitoring Systems",
    pi: "Dr. Indranil Maity (PI)",
    supportingAgency: "Institutional Advanced Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹7.0 Lakhs",
    amountValue: 700000,
    abstract: "Liquid-phase exfoliated MoS2 and transition metal dichalcogenide chemiresistive devices engineered for exhaled breath biomarker detection at room temperature.",
    impact: "Enables non-invasive metabolic and volatile biomarker screening via simple portable breath analyzers.",
  },
  {
    id: "grant-24",
    title: "Autonomous Mars Rover ODDITY",
    pi: "Dr. Malay Gangopadhyay (PI)",
    supportingAgency: "Robotics & Space Tech Grant Fund",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Space & Aerospace Tech",
    amount: "₹4.0 Lakhs",
    amountValue: 400000,
    abstract: "Rocker-bogie chassis all-terrain planetary rover featuring stereo-vision SLAM navigation, robotic sample retrieval arm, and autonomous hazard avoidance.",
    impact: "Proven competition-grade space exploration robotics platform training students in mission-critical autonomy and avionics.",
  },
  {
    id: "grant-25",
    title: "Guidance Bot for Visually Impaired People",
    pi: "Dr. Ratna Chakraborty (PI)",
    supportingAgency: "Assistive Technology Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "HealthTech & Assistive Devices",
    amount: "₹2.0 Lakhs",
    amountValue: 200000,
    abstract: "Autonomous robotic ground guide equipped with 2D LiDAR indoor mapping, tactile haptic handlebars, and natural multilingual voice navigation.",
    impact: "Facilitates seamless, safe indoor transit in complex public terminals and hospital corridors for visually impaired visitors.",
  },
  {
    id: "grant-26",
    title: "Design of a Prototype of Pyrolysis Chamber to Convert Waste Plastic into Fuel",
    pi: "Prof. Debadoti Ghosh (PI)",
    supportingAgency: "Green Energy & Circular Economy Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "CleanTech & EV Mobility",
    amount: "₹1.0 Lakh",
    amountValue: 100000,
    abstract: "Thermal catalytic pyrolysis reactor transforming non-recyclable polymer municipal solid waste into high-calorific synthetic combustible oil.",
    impact: "Diverts landfill plastic waste while producing viable alternative diesel-blend fuels for stationary generators.",
  },
  {
    id: "grant-27",
    title: "Fall Detection in Parkinson's Disease Using Wearable Sensors",
    pi: "Dr. Goutam Ghosh (PI)",
    supportingAgency: "Biomedical R&D Fund",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "HealthTech & Assistive Devices",
    amount: "₹45 Thousand",
    amountValue: 45000,
    abstract: "Tri-axial accelerometer and gyroscope body node running continuous wavelet-based gait freezing detection to trigger prompt alert mechanisms and caregiver notifications.",
    impact: "Dramatically reduces emergency response times for fall incidents among neurodegenerative patients living independently.",
  },
  {
    id: "grant-28",
    title: "Investigation of Magnetic Properties of Ion Beam Irradiated Graphene as Potential Spintronic Material",
    pi: "Dr. G.S. Taki (PI)",
    supportingAgency: "Nuclear & Advanced Physics Grant",
    agencyType: "Institutional",
    duration: "2023 to 2025",
    status: "Ongoing",
    domain: "Nano-materials & Semiconductors",
    amount: "₹1.5 Lakhs",
    amountValue: 150000,
    abstract: "Focused ion beam defect engineering in monolayer graphene inducing localized magnetic moments for spin-valve and non-volatile spintronic storage devices.",
    impact: "Contributes fundamental scientific data for room-temperature 2D spintronic logic and memory applications.",
  },
  ...EXTRA_IN_HOUSE_GRANTS,
];

const DOMAINS_LIST: { id: ProjectDomain | "all"; label: string; icon: any; color: string }[] = [
  { id: "all", label: "All Domains", icon: Layers, color: "text-blue-500" },
  { id: "CleanTech & EV Mobility", label: "CleanTech & EV", icon: Zap, color: "text-emerald-500" },
  { id: "HealthTech & Assistive Devices", label: "HealthTech & Assistive", icon: HeartPulse, color: "text-rose-500" },
  { id: "5G, RF & Defense Tech", label: "5G, RF & Defense", icon: Radio, color: "text-purple-500" },
  { id: "Space & Aerospace Tech", label: "Space & Aerospace", icon: Rocket, color: "text-amber-500" },
  { id: "AI, Data Science & IoT", label: "AI & Data Systems", icon: Brain, color: "text-cyan-500" },
  { id: "Sensors & Agriculture", label: "Sensors & AgriTech", icon: Leaf, color: "text-teal-500" },
  { id: "Nano-materials & Semiconductors", label: "Nano-materials & VLSI", icon: Cpu, color: "text-indigo-500" },
];

export default function InnovationGrants() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<ProjectDomain | "all">("all");
  const [selectedAgency, setSelectedAgency] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedProject, setSelectedProject] = useState<SponsoredProject | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return RESEARCH_PROJECTS.filter((project) => {
      // Search filter
      const matchesSearch =
        searchQuery === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.pi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.supportingAgency.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.sanctionRef && project.sanctionRef.toLowerCase().includes(searchQuery.toLowerCase()));

      // Domain filter
      const matchesDomain = selectedDomain === "all" || project.domain === selectedDomain;

      // Genre filter (Govt. vs In-house)
      const matchesAgency =
        selectedAgency === "all" ||
        (selectedAgency === "govt" && project.agencyType === "Government") ||
        (selectedAgency === "inhouse" && project.agencyType !== "Government");

      return matchesSearch && matchesDomain && matchesAgency;
    });
  }, [searchQuery, selectedDomain, selectedAgency]);

  // Total valuation calculation
  const totalValuation = useMemo(() => {
    const totalINR = RESEARCH_PROJECTS.reduce((sum, p) => sum + p.amountValue, 0);
    return (totalINR / 100000).toFixed(1); // in Lakhs
  }, []);

  const handleCopyCitation = (project: SponsoredProject) => {
    const citation = `IEDC ECE Sponsored Research: "${project.title}". Principal Investigator(s): ${project.pi}. Sponsored by: ${project.supportingAgency}. Project Tenure: ${project.duration}. Grant Allocation: ${project.amount}.`;
    navigator.clipboard.writeText(citation);
    setCopiedId(project.id);
    toast({
      title: "Citation Copied!",
      description: "Project details copied to your clipboard in standard academic format.",
    });
    setTimeout(() => setCopiedId(null), 3000);
  };

  const handleExportCSV = () => {
    const headers = [
      "Project ID",
      "Title",
      "Principal Investigator(s)",
      "Supporting Agency",
      "Agency Type",
      "Domain",
      "Duration",
      "Status",
      "Funding Amount",
      "Sanction Ref",
    ];

    const rows = filteredProjects.map((p) => [
      `"${p.id}"`,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.pi.replace(/"/g, '""')}"`,
      `"${p.supportingAgency.replace(/"/g, '""')}"`,
      `"${p.agencyType}"`,
      `"${p.domain}"`,
      `"${p.duration}"`,
      `"${p.status}"`,
      `"${p.amount}"`,
      `"${(p.sanctionRef || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IEDC_ECE_Sponsored_Research_Registry_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export Successful",
      description: `Downloaded record for ${filteredProjects.length} sponsored research projects.`,
    });
  };

  const getDomainStyle = (domain: ProjectDomain) => {
    switch (domain) {
      case "CleanTech & EV Mobility":
        return {
          badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
          accent: "from-emerald-500 to-teal-600",
          icon: Zap,
        };
      case "HealthTech & Assistive Devices":
        return {
          badge: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
          accent: "from-rose-500 to-pink-600",
          icon: HeartPulse,
        };
      case "5G, RF & Defense Tech":
        return {
          badge: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30",
          accent: "from-purple-500 to-indigo-600",
          icon: Radio,
        };
      case "Space & Aerospace Tech":
        return {
          badge: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
          accent: "from-amber-500 to-orange-600",
          icon: Rocket,
        };
      case "AI, Data Science & IoT":
        return {
          badge: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
          accent: "from-cyan-500 to-blue-600",
          icon: Brain,
        };
      case "Sensors & Agriculture":
        return {
          badge: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30",
          accent: "from-teal-500 to-emerald-600",
          icon: Leaf,
        };
      case "Nano-materials & Semiconductors":
        return {
          badge: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
          accent: "from-indigo-500 to-blue-700",
          icon: Cpu,
        };
      default:
        return {
          badge: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
          accent: "from-blue-500 to-cyan-600",
          icon: Layers,
        };
    }
  };

  const getStatusBadge = (status: SponsoredProject["status"]) => {
    switch (status) {
      case "Sanctioned (Govt)":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Govt Sanctioned
          </span>
        );
      case "MoU Active":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-300/50">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Industry MoU
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-300/50">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Active Grant
          </span>
        );
    }
  };

  const flagshipProjects = useMemo(() => {
    return RESEARCH_PROJECTS.filter((p) => p.featured);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION WITH LUXURIOUS GRADIENTS & MATRIX OVERLAY */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-slate-950 via-[#0a1128] to-slate-900 text-white">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-400/30 text-blue-300 backdrop-blur-md mb-6 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>IEDC ECE • Research & Sponsored Projects Directorate</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-300 font-semibold">FY 2024 - 2027</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Sponsored Research &{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                Funded Breakthroughs
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-10">
              Fueling transformative innovations across <strong>Space Systems, 5G Metasurfaces, Clean Electric Mobility, and Health Diagnostics</strong>. Backed by state government scientific boards, industry corporate MoUs, and premier institutional grant endowments.
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#projects-catalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Search className="w-4 h-4" />
                Browse Grants Catalog
              </a>

              <button
                onClick={handleExportCSV}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 backdrop-blur-md shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-sky-400" />
                Export Registry (CSV)
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-transparent hover:bg-white/5 border border-white/20 text-white transition-all"
              >
                <span>Partner with IEDC R&D</span>
                <ArrowRight className="w-4 h-4 text-blue-400" />
              </Link>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 2. STATS & METRICS STRIP */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16 max-w-5xl mx-auto"
          >
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Total Funding</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">₹{totalValuation}+ Lakhs</div>
              <p className="text-xs text-slate-300 mt-1">Cumulated active project grants</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl hover:border-emerald-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Projects</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{RESEARCH_PROJECTS.length}+</div>
              <p className="text-xs text-slate-300 mt-1">Active & sanctioned grants</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl hover:border-purple-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Core Verticals</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">7 Domains</div>
              <p className="text-xs text-slate-300 mt-1">Interdisciplinary lab verticals</p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl hover:border-amber-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-xs uppercase tracking-wider text-slate-300 font-medium">Sponsors</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">2 Genres</div>
              <p className="text-xs text-slate-300 mt-1">Govt. (ISRO Respond) &amp; In-house R&amp;D</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CURATED FLAGSHIP HIGHLIGHT SPOTLIGHTS */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                <Sparkles className="w-4 h-4" />
                High-Impact Research Spotlights
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Flagship Sponsored Innovations
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Selected key initiatives representing breakthroughs with multi-institutional funding and direct national & industry impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {flagshipProjects.map((project, idx) => {
              const domainMeta = getDomainStyle(project.domain);
              const DomainIcon = domainMeta.icon;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    {/* Header tags */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${domainMeta.badge}`}>
                        <DomainIcon className="w-3.5 h-3.5" />
                        {project.domain.split(" ")[0]}
                      </span>
                      {getStatusBadge(project.status)}
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mb-3">
                      {project.title}
                    </h3>

                    {/* Abstract snippet */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                      {project.abstract}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Grant Valuation:</span>
                      <span className="font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {project.amount}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                      <span className="truncate max-w-[130px] font-medium">{project.supportingAgency.split("(")[0]}</span>
                      <span className="text-slate-600 dark:text-slate-400">{project.duration}</span>
                    </div>

                    <Button
                      onClick={() => setSelectedProject(project)}
                      variant="outline"
                      size="sm"
                      className="w-full mt-2 text-xs font-semibold justify-between border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      <span>Deep Dive Dossier</span>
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
      {/* 4. MAIN INTERACTIVE GRANTS CATALOG WITH SEARCH & FILTERS */}
      {/* ========================================================================= */}
      <section id="projects-catalog" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Comprehensive Sponsored R&D Registry
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Filter, inspect, and evaluate sponsored research undertakings across faculties, funding agencies, and technical domains.
          </p>
        </div>

        {/* Filter & Search Bar Container */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 space-y-5">
          {/* Search + Agency Type + View Toggle */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by project, investigator, agency, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 py-2.5 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus-visible:ring-blue-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Genre Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
                <Building2 className="w-3.5 h-3.5" /> Genre:
              </span>
              {[
                { id: "all", label: "All Projects" },
                { id: "govt", label: "Govt." },
                { id: "inhouse", label: "In-house" },
              ].map((agency) => (
                <button
                  key={agency.id}
                  onClick={() => setSelectedAgency(agency.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedAgency === agency.id
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {agency.label}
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
                      ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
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
                      ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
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
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>CSV</span>
              </Button>
            </div>
          </div>

          {/* Domain Category Filter Tabs */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Domain:
            </span>
            {DOMAINS_LIST.map((domain) => {
              const Icon = domain.icon;
              const isSelected = selectedDomain === domain.id;
              const count =
                domain.id === "all"
                  ? RESEARCH_PROJECTS.length
                  : RESEARCH_PROJECTS.filter((p) => p.domain === domain.id).length;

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
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? "" : domain.color}`} />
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

          {/* Active Filtering Info & Quick Reset */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <div>
              Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredProjects.length}</strong> of{" "}
              {RESEARCH_PROJECTS.length} funded research programs
            </div>
            {(searchQuery || selectedDomain !== "all" || selectedAgency !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDomain("all");
                  setSelectedAgency("all");
                }}
                className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. VIEW MODES: CARDS GRID VIEW (GOVT. & IN-HOUSE GENRES) */}
        {/* ========================================================================= */}
        {viewMode === "grid" ? (
          (() => {
            const govtProjects = filteredProjects.filter((p) => p.agencyType === "Government");
            const inHouseProjects = filteredProjects.filter((p) => p.agencyType !== "Government");

            const renderProjectCard = (project: SponsoredProject) => {
              const domainMeta = getDomainStyle(project.domain);
              const DomainIcon = domainMeta.icon;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex flex-col justify-between bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Top Accent Strip */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${domainMeta.accent}`} />

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Domain Tag & Status */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant="outline" className={`text-xs font-medium ${domainMeta.badge}`}>
                          <DomainIcon className="w-3 h-3 mr-1.5" />
                          {project.domain}
                        </Badge>
                        {getStatusBadge(project.status)}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-3 mb-4 leading-snug">
                        {project.title}
                      </h3>

                      {/* Valuation Banner */}
                      <div className="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-sm">
                            ₹
                          </div>
                          <div>
                            <div className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-400">Grant Valuation</div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white">{project.amount}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-400">Tenure</div>
                          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{project.duration}</div>
                        </div>
                      </div>

                      {/* Investigators & Agency */}
                      <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 mb-4">
                        <div className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">Investigators: </span>
                            <span className="line-clamp-2">{project.pi}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Building2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">Sponsor: </span>
                            <span className="line-clamp-1">{project.supportingAgency}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Bottom Actions */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <Button
                        onClick={() => setSelectedProject(project)}
                        variant="default"
                        size="sm"
                        className="flex-1 text-xs font-semibold bg-slate-900 hover:bg-blue-600 text-white dark:bg-slate-800 dark:hover:bg-blue-600 shadow-sm"
                      >
                        View Full Dossier
                      </Button>

                      <Button
                        onClick={() => handleCopyCitation(project)}
                        variant="outline"
                        size="icon"
                        title="Copy Academic Citation"
                        aria-label="Copy Academic Citation"
                        className="h-8 w-8 rounded-lg shrink-0 border-slate-200 dark:border-slate-700"
                      >
                        {copiedId === project.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                        )}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            };

            return (
              <div className="space-y-12">
                {govtProjects.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-700 text-white text-xs font-bold">
                          1
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                          Govt. Sponsored Research
                        </h3>
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-xs font-bold">
                          {govtProjects.length} {govtProjects.length === 1 ? "Project" : "Projects"}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <AnimatePresence>
                        {govtProjects.map(renderProjectCard)}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {inHouseProjects.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-900 text-white text-xs font-bold">
                          2
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                          In-house Sponsored Research
                        </h3>
                        <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs font-bold">
                          {inHouseProjects.length} {inHouseProjects.length === 1 ? "Project" : "Projects"}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <AnimatePresence>
                        {inHouseProjects.map(renderProjectCard)}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            );
          })()
        ) : (
          /* ========================================================================= */
          /* 6. VIEW MODES: AUDITED DATA TABLE VIEW */
          /* ========================================================================= */
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4">Project Title</th>
                    <th className="py-3.5 px-4">Principal Investigator(s)</th>
                    <th className="py-3.5 px-4">Sponsoring Agency</th>
                    <th className="py-3.5 px-4">Domain</th>
                    <th className="py-3.5 px-4">Grant Amount</th>
                    <th className="py-3.5 px-4">Duration</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredProjects.map((project) => {
                    const domainMeta = getDomainStyle(project.domain);
                    return (
                      <tr
                        key={project.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-xs">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="text-left hover:text-blue-600 dark:hover:text-blue-400 font-semibold line-clamp-2"
                          >
                            {project.title}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[200px]">
                          <div className="line-clamp-2">{project.pi}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[180px]">
                          <div className="line-clamp-1">{project.supportingAgency}</div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${domainMeta.badge}`}>
                            {project.domain.split(" ")[0]}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {project.amount}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-slate-500">{project.duration}</td>
                        <td className="py-3.5 px-4 whitespace-nowrap">{getStatusBadge(project.status)}</td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Button
                            onClick={() => setSelectedProject(project)}
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5 text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50"
                          >
                            Details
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

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
            <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No matching research grants found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-4">
              Try adjusting your search terms or resetting the domain and agency filters to view all sponsored research.
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedDomain("all");
                setSelectedAgency("all");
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
      {/* 7. GRANT PIPELINE & TECHNOLOGY TRANSFER ROADMAP */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              <ShieldCheck className="w-4 h-4" />
              Institutional Research Governance
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              The IEDC Sponsored Grant Lifecycle
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              How research proposals progress from initial scientific concept to funded prototypes and intellectual property filing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Proposal Formulation",
                desc: "Investigators define state-of-the-art problem statements, conduct comprehensive patent prior-art searches, and formulate technical milestones.",
                icon: FileSpreadsheet,
              },
              {
                step: "02",
                title: "Peer & Ethics Review",
                desc: "Rigorous appraisal by the IEDC Scientific Advisory Council assessing technological readiness (TRL), budgetary breakdown, and commercial viability.",
                icon: Users,
              },
              {
                step: "03",
                title: "Grant Sanction & Seed Funding",
                desc: "Disbursement of project capital via institutional R&D funds, governmental bodies (DST/WBDST), or corporate sponsor MoUs.",
                icon: Award,
              },
              {
                step: "04",
                title: "Fabrication & IP Transfer",
                desc: "Bench prototyping, hardware validation in cleanrooms/laboratories, followed by patent filing and commercial licensing to industry partners.",
                icon: Rocket,
              },
            ].map((item, idx) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={idx}
                  className="relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-slate-500 dark:text-slate-400">{item.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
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
      {/* 8. CALL TO ACTION: SPONSOR RESEARCH / INDUSTRY COLLABORATION */}
      {/* ========================================================================= */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-400/30 px-3.5 py-1">
            Corporate & Faculty Collaboration
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Looking to Sponsor Applied R&D or Commission Custom Prototypes?
          </h2>
          <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl mx-auto mb-8 font-light">
            Our multi-disciplinary engineering laboratories partner with enterprises, defense bodies, and government ministries for joint research, hackathons, and technology incubation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-white text-blue-900 hover:bg-blue-50 shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Consult Research Office
            </Link>
            <Link
              href="/research-verticals"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-blue-800/80 hover:bg-blue-700/80 border border-blue-600/50 text-white transition-all"
            >
              Explore Research Verticals
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. DETAILED PROJECT DOSSIER MODAL DIALOG */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {selectedProject && (
            <div>
              <DialogHeader className="mb-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="outline" className={`text-xs ${getDomainStyle(selectedProject.domain).badge}`}>
                    {selectedProject.domain}
                  </Badge>
                  {getStatusBadge(selectedProject.status)}
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    Tenure: {selectedProject.duration}
                  </span>
                </div>
                <DialogTitle className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500 mt-1">
                  IEDC ECE Project Reference Dossier • ID: {selectedProject.id}
                </DialogDescription>
              </DialogHeader>

              {/* Funding & Agency Quick Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 mb-6 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400 font-medium uppercase text-[10px] block">Grant Valuation</span>
                  <span className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {selectedProject.amount}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 font-medium uppercase text-[10px] block">Supporting Agency</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedProject.supportingAgency}</span>
                </div>
                {selectedProject.sanctionRef && (
                  <div className="col-span-1 sm:col-span-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px]">
                    <span className="text-slate-600 dark:text-slate-400 font-semibold">Sanction Order Reference: </span>
                    <span className="font-mono text-slate-700 dark:text-slate-300">{selectedProject.sanctionRef}</span>
                  </div>
                )}
              </div>

              {/* Investigators Section */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  Investigators & Faculty Leadership
                </h4>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {selectedProject.pi}
                </div>
              </div>

              {/* Research Abstract */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-indigo-500" />
                  Technical Abstract & Scientific Objectives
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  {selectedProject.abstract}
                </p>
              </div>

              {/* Target Impact */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Anticipated Impact & Real-World Translation
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  {selectedProject.impact}
                </p>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <Button
                  onClick={() => handleCopyCitation(selectedProject)}
                  variant="outline"
                  size="sm"
                  className="gap-2 text-xs font-semibold"
                >
                  {copiedId === selectedProject.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setSelectedProject(null)}
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    Close
                  </Button>
                  <Link
                    href={`/contact?subject=${encodeURIComponent("Inquiry regarding sponsored project: " + selectedProject.title)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                  >
                    <span>Collaborate on Project</span>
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
