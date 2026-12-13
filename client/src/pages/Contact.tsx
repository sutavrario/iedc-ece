import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Clock,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  User,
  Building2,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Zap,
  HelpCircle,
  Lightbulb,
  GraduationCap,
  Briefcase,
  Users,
} from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaTwitter, FaFacebookF } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const INQUIRY_CATEGORIES = [
  { id: "general", label: "General Inquiry", icon: HelpCircle, placeholderSubject: "General inquiry regarding IEDC ECE" },
  { id: "startup", label: "Startup & Incubation", icon: RocketIcon, placeholderSubject: "Applying for project incubation & seed support" },
  { id: "research", label: "Research & Grants", icon: Lightbulb, placeholderSubject: "Research collaboration or grant consultation" },
  { id: "mentorship", label: "Student Mentorship", icon: GraduationCap, placeholderSubject: "Mentorship & student innovation program" },
  { id: "industry", label: "Industry Partnership", icon: Briefcase, placeholderSubject: "Industry tie-up & R&D sponsorship inquiry" },
];

function RocketIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 9v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

const FAQ_ITEMS = [
  {
    question: "How can students or innovators apply for project incubation?",
    answer:
      "You can submit your prototype or idea abstract directly through our incubation intake, or get in touch via this form. Our review committee screens proposals for technical feasibility, intellectual property potential, and commercial viability before inviting candidates for a pitch.",
  },
  {
    question: "Where is the physical IEDC ECE laboratory located?",
    answer:
      "Our state-of-the-art incubation center and research labs are situated on the 5th Floor of Godrej Genesis, Sector V, Salt Lake, Kolkata (West Bengal, India - 700091), within the IEM campus hub.",
  },
  {
    question: "How does IEDC support patent drafting and intellectual property filing?",
    answer:
      "We offer dedicated intellectual property support through expert faculty and patent attorneys, facilitating prior-art searches, patent draft preparations, and institutional grant assistance for patent filing fees.",
  },
  {
    question: "Can external institutions or industry partners collaborate with us?",
    answer:
      "Yes! We actively partner with corporate R&D divisions, tech enterprises, and government agencies (like DST, MSME, and AICTE) for joint research, sponsored innovation hackathons, and technology transfer.",
  },
  {
    question: "What are the visiting hours for the innovation lab?",
    answer:
      "The center is open Monday through Saturday from 9:00 AM to 6:00 PM. We recommend booking an appointment beforehand so the relevant faculty coordinator or lab engineer is available to assist you.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14,
    },
  },
};

export default function Contact() {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: INQUIRY_CATEGORIES[0].placeholderSubject,
    message: "",
  });

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const cat = INQUIRY_CATEGORIES.find((c) => c.id === categoryId);
    if (cat && (!formData.subject || INQUIRY_CATEGORIES.some((c) => c.placeholderSubject === formData.subject))) {
      setFormData((prev) => ({ ...prev, subject: cat.placeholderSubject }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast({
      title: "Copied to clipboard",
      description: `${text} is ready to paste.`,
    });
    setTimeout(() => {
      setCopiedField(null);
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Required fields missing",
        description: "Please provide your first name, email address, and a message.",
        variant: "destructive",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid email",
        description: "Please provide a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate polished API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: "Message successfully transmitted",
        description: "Thank you for reaching out! Our team will respond within 24 hours.",
      });
    }, 1100);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: INQUIRY_CATEGORIES.find((c) => c.id === selectedCategory)?.placeholderSubject || "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 relative overflow-hidden">
      {/* Dynamic Animated Ambient Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-blue-500/20 to-cyan-400/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute top-10 right-1/4 w-[450px] h-[450px] bg-gradient-to-br from-indigo-500/15 to-blue-600/20 rounded-full blur-[130px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/[0.04] via-transparent to-transparent" />
      </div>

      {/* Hero Header Section */}
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-blue-200/60 shadow-[0_4px_20px_rgba(30,58,138,0.08)] mb-6"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs uppercase tracking-widest font-bold text-blue-900">
            CONNECT & INNOVATE • IEDC ECE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6"
        >
          Let's Build The{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500">
            Future Together
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed mb-8"
        >
          Have an innovative breakthrough to incubate, looking for faculty mentorship, or seeking corporate R&D collaboration?
          Our doors and labs are always open.
        </motion.p>

        {/* Quick Trust / Highlights Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm font-medium text-slate-700"
        >
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/70 shadow-sm">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>&lt; 24h Response Guarantee</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/70 shadow-sm">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>Godrej Genesis, 5th Floor</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200/70 shadow-sm">
            <Users className="w-4 h-4 text-indigo-600" />
            <span>Open to Students, Faculty & Industry</span>
          </div>
        </motion.div>
      </section>

      {/* Inquiry Topic Selection Pill Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="bg-white/80 backdrop-blur-xl border border-blue-100/80 p-2 sm:p-2.5 rounded-2xl shadow-sm"
        >
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-600 px-3 pt-1 pb-2">
            Select Your Inquiry Topic:
          </div>
          <div className="flex flex-wrap gap-2">
            {INQUIRY_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white shadow-md shadow-blue-900/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 ${isActive ? "text-cyan-300" : "text-slate-500"}`} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Main Grid: Info Hub (Left) + Smart Form (Right) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Connect Hub */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <motion.div variants={itemVariants}>
              <Card className="border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(30,58,138,0.08)] transition-all duration-300 group rounded-2xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-600/30 shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-slate-900 text-lg">Innovation Headquarters</h3>
                        <Badge variant="outline" className="text-[10px] text-blue-700 border-blue-200 bg-blue-50/50">
                          Physical Hub
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Street Number 18, Block EP&GP, Sector V<br />
                        <span className="font-semibold text-slate-800">IEM IEDC ECE, Godrej Genesis, 5th Floor</span><br />
                        Bidhannagar, Kolkata, West Bengal, India — 700091
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href="https://maps.google.com/?q=Godrej+Genesis+Sector+V+Kolkata"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100/80 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              "IEM IEDC ECE, Godrej Genesis 5th Floor, Block EP&GP, Sector V, Bidhannagar, Kolkata 700091",
                              "address"
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          {copiedField === "address" ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-700 font-semibold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>Copy Address</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Direct Contact Channels Card */}
            <motion.div variants={itemVariants}>
              <Card className="border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(30,58,138,0.08)] transition-all duration-300 rounded-2xl overflow-hidden">
                <CardContent className="p-6 space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/25 shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm mb-1">Direct Telephones</h4>
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <a
                            href="tel:+919433569949"
                            className="font-mono text-slate-700 hover:text-blue-600 transition-colors font-medium"
                          >
                            +91 94335 69949
                          </a>
                          <button
                            onClick={() => copyToClipboard("+919433569949", "phone1")}
                            aria-label="Copy primary phone number"
                            className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1 rounded"
                          >
                            {copiedField === "phone1" ? <Check className="w-3.5 h-3.5 text-emerald-600 inline" /> : <Copy className="w-3.5 h-3.5 inline" />}
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <a
                            href="tel:+919831357968"
                            className="font-mono text-slate-700 hover:text-blue-600 transition-colors font-medium"
                          >
                            +91 98313 57968
                          </a>
                          <button
                            onClick={() => copyToClipboard("+919831357968", "phone2")}
                            aria-label="Copy secondary phone number"
                            className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1 rounded"
                          >
                            {copiedField === "phone2" ? <Check className="w-3.5 h-3.5 text-emerald-600 inline" /> : <Copy className="w-3.5 h-3.5 inline" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Email */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/25 shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm mb-1">Official Electronic Mail</h4>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href="mailto:iedc.ece@iem.edu.in"
                          className="text-sm font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 break-all"
                        >
                          iedc.ece@iem.edu.in
                        </a>
                        <button
                          onClick={() => copyToClipboard("iedc.ece@iem.edu.in", "email")}
                          aria-label="Copy official email address"
                          className="text-xs text-slate-700 hover:text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md shrink-0 flex items-center gap-1 font-medium"
                        >
                          {copiedField === "email" ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>Copy</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Hours */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-amber-500/25 shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-slate-900 text-sm">Lab & Facility Hours</h4>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Visiting Open
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        <span className="font-medium text-slate-800">Monday – Saturday:</span> 9:00 AM – 6:00 PM IST<br />
                        <span className="font-medium text-slate-800">Sunday:</span> Closed (Prior lab access by approval)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Social Media Connect Hub */}
            <motion.div variants={itemVariants}>
              <Card className="border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-2xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900 text-base">Community & Social Ecosystem</h3>
                    <span className="text-xs text-slate-600 font-medium">@iedc_ece</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <a
                      href="https://www.instagram.com/iedc_ece/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center p-3 rounded-xl border border-pink-100 bg-gradient-to-b from-pink-50/50 to-white hover:border-pink-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <FaInstagram className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-pink-600">Instagram</span>
                    </a>

                    <a
                      href="https://www.linkedin.com/company/iem-iedc/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center p-3 rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/50 to-white hover:border-blue-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#0077b5] text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <FaLinkedinIn className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-[#0077b5]">LinkedIn</span>
                    </a>

                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 bg-gradient-to-b from-slate-50/50 to-white hover:border-slate-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <FaTwitter className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900">Twitter / X</span>
                    </a>

                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center justify-center p-3 rounded-xl border border-indigo-100 bg-gradient-to-b from-indigo-50/50 to-white hover:border-indigo-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#1877f2] text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                        <FaFacebookF className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877f2]">Facebook</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Embedded Interactive Map Preview */}
            <motion.div variants={itemVariants}>
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-md bg-white relative">
                <div className="p-3 bg-slate-900 text-white flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    Godrej Genesis, Sector V, Kolkata
                  </span>
                  <a
                    href="https://maps.google.com/?q=Godrej+Genesis+Sector+V+Kolkata"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                  >
                    View Map <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <iframe
                  title="IEDC ECE Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.0927827829765!2d88.4312061!3d22.5756345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275af1400e99d%3A0xe54261899a19c595!2sGodrej%20Genesis!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="190"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Premium Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="relative">
              {/* Decorative Subtle Glowing Border Aura */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 rounded-3xl blur-xl opacity-20 -z-10" />

              <Card className="border border-slate-200/90 bg-white/95 backdrop-blur-2xl shadow-[0_20px_60px_rgba(30,58,138,0.08)] rounded-3xl overflow-hidden">
                <CardContent className="p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="p-1.5 rounded-lg bg-blue-100 text-blue-800">
                                <Sparkles className="w-4 h-4" />
                              </span>
                              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                Send a Message
                              </h2>
                            </div>
                            <p className="text-sm text-slate-500">
                              Fill in your details below and our team will get in touch directly.
                            </p>
                          </div>
                          <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 text-xs py-1 px-3 hidden sm:inline-flex">
                            Direct Channel
                          </Badge>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                          {/* Name Fields */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-blue-600" />
                                First Name <span className="text-rose-500">*</span>
                              </Label>
                              <Input
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                placeholder="e.g. Sagnik"
                                required
                                className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl py-5 transition-all text-sm font-medium"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-blue-600" />
                                Last Name
                              </Label>
                              <Input
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                placeholder="e.g. Chakraborty"
                                className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl py-5 transition-all text-sm font-medium"
                              />
                            </div>
                          </div>

                          {/* Email & Phone */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 text-blue-600" />
                                Email Address <span className="text-rose-500">*</span>
                              </Label>
                              <Input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="sagnik@example.com"
                                required
                                className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl py-5 transition-all text-sm font-medium"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-blue-600" />
                                Phone Number <span className="text-slate-600 font-normal">(Optional)</span>
                              </Label>
                              <Input
                                id="phone"
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                placeholder="+91 98765 43210"
                                className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl py-5 transition-all text-sm font-medium"
                              />
                            </div>
                          </div>

                          {/* Subject */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                                Subject / Purpose
                              </Label>
                              <span className="text-[11px] text-blue-600 font-medium">
                                Topic: {INQUIRY_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                              </span>
                            </div>
                            <Input
                              id="subject"
                              name="subject"
                              value={formData.subject}
                              onChange={handleInputChange}
                              placeholder="Inquiry Subject"
                              className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl py-5 transition-all text-sm font-medium"
                            />
                          </div>

                          {/* Message */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                                Your Message <span className="text-rose-500">*</span>
                              </Label>
                              <span className="text-xs text-slate-600">
                                {formData.message.length} chars
                              </span>
                            </div>
                            <Textarea
                              id="message"
                              name="message"
                              rows={5}
                              value={formData.message}
                              onChange={handleInputChange}
                              placeholder="Describe your inquiry, project proposal, incubation query, or collaboration concept in detail..."
                              required
                              className="bg-slate-50/80 border-slate-200/90 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 rounded-xl resize-none transition-all text-sm font-medium leading-relaxed"
                            />
                          </div>

                          {/* Submit Button */}
                          <div className="pt-2">
                            <motion.button
                              whileHover={{ scale: 1.015 }}
                              whileTap={{ scale: 0.985 }}
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full relative group overflow-hidden bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-900/25 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                              <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-[-20deg] -translate-x-[200%] group-hover:translate-x-[400%] transition-transform duration-1000 ease-out pointer-events-none" />

                              {isSubmitting ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin text-cyan-300" />
                                  <span>Transmitting Message...</span>
                                </>
                              ) : (
                                <>
                                  <span>Transmit Inquiry</span>
                                  <Send className="w-4 h-4 text-cyan-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                                </>
                              )}
                            </motion.button>
                          </div>

                          {/* Privacy & Trust Notice */}
                          <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-1">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            <span>Your communication is private and handled strictly by IEDC administrators.</span>
                          </div>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="py-12 px-4 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                          className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20"
                        >
                          <CheckCircle2 className="w-10 h-10" />
                        </motion.div>

                        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                          Message Received!
                        </h3>
                        <p className="text-slate-600 max-w-md mx-auto mb-8 text-sm sm:text-base leading-relaxed">
                          Thank you for connecting with <span className="font-semibold text-blue-900">IEDC ECE</span>.
                          Our coordination cell will review your message and reply back to{" "}
                          <span className="font-mono text-slate-800 font-semibold">{formData.email}</span> within 24 hours.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                          <Button
                            onClick={resetForm}
                            variant="outline"
                            className="rounded-xl border-slate-300 text-slate-700 hover:bg-slate-100"
                          >
                            Send Another Message
                          </Button>
                          <Link href="/about">
                            <Button className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white gap-2">
                              <span>Explore About Us</span>
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Section */}
      <section className="py-16 bg-white border-t border-slate-200/80 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              Assistance & Clarifications
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Common questions from student innovators, research scholars, and industry partners.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border border-slate-200 rounded-2xl px-6 bg-slate-50/50 data-[state=open]:bg-white data-[state=open]:shadow-md data-[state=open]:border-blue-200 transition-all duration-200"
              >
                <AccordionTrigger className="text-left font-bold text-slate-800 hover:text-blue-700 text-base py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5 pt-1">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Bottom Inspiration CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            Ready to Turn Your Innovation into Reality?
          </h2>
          <p className="text-blue-200/80 max-w-2xl mx-auto text-base sm:text-lg mb-8 leading-relaxed font-light">
            Whether you want to file a patent, launch a hardware startup, or apply for research grants,
            IEDC ECE is your launchpad.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/innovation/startups">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all">
                Discover Incubation & Startups
              </Button>
            </Link>
            <Link href="/research-verticals">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-medium rounded-xl">
                Explore Research Verticals
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
