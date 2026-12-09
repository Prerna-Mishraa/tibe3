import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import wholesale from "../assets/wholesale.jpg";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Handshake,
  Home,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X
} from "lucide-react";

const SERVICES = [
  {
    icon: Search,
    emoji: "🔎",
    title: "Seller & Property Lead Research",
    description:
      "Targeted off-market and motivated seller list building, skip tracing, and prospect qualification."
  },
  {
    icon: Home,
    emoji: "🏠",
    title: "Property Analysis, Comps & ARV",
    description:
      "Accurate comparable sales research, ARV estimation, and deal-level data validation."
  },
  {
    icon: FileSpreadsheet,
    emoji: "📑",
    title: "Offer Preparation & Tracking",
    description:
      "Consistent offer drafting, submission logging, follow-up reminders, and pipeline reporting."
  },
  {
    icon: BarChart3,
    emoji: "📊",
    title: "CRM Management & Follow-ups",
    description:
      "Clean CRM hygiene, automated tag/status updates, and structured seller & buyer follow-up cadences."
  },
  {
    icon: Handshake,
    emoji: "🤝",
    title: "Buyer & Seller Coordination",
    description:
      "Scheduling calls, organizing property packets, and keeping communications moving smoothly."
  },
  {
    icon: Briefcase,
    emoji: "💼",
    title: "Dedicated Real Estate VA Support",
    description:
      "Reliable daily operational support tailored to your acquisition workflow and market."
  }
];

const PLATFORMS = [
  "LandAtlas",
  "Virtual Flip Leads",
  "Zillow",
  "PropStream",
  "PropWire",
  "BatchLeads",
  "Realtor.com",
  "Redfin",
  "County Assessor & Recorder Records",
  "MLS Data (Authorized Access)"
];

const YOU_FOCUS_ON = [
  "Finding opportunities",
  "Connecting with sellers",
  "Closing deals",
  "Growing your business"
];

const WE_SUPPORT = [
  "Lead research",
  "Property analysis",
  "Offer tracking",
  "CRM & follow-ups",
  "Daily operations"
];

export default function LuxuryRealEstateVASolutions() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const openModal = () => {
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("luxuryVaConsultationData", JSON.stringify(formData));
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setFormData({ firstName: "", lastName: "", email: "" });
    setIsSubmitted(false);
    setIsModalOpen(false);
  };

  return (
    <div className="bg-[#f8fafc] text-[#0f172a] font-['Hanken_Grotesk',sans-serif] min-h-screen overflow-x-hidden selection:bg-[#2563eb]/20 selection:text-[#1d4ed8]">
      <main>
        {/* ===================================================================
            1. HERO & 90-DAY CHALLENGE SECTION
        =================================================================== */}
        <section className="relative flex items-center px-6 md:px-16 lg:px-24 pt-6 md:pt-10 pb-16 overflow-hidden bg-gradient-to-b from-[#f1f5f9] via-[#f8fafc] to-white">
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 relative z-10 items-center">
            {/* Left Column */}
            <motion.div
              className="lg:col-span-6 flex flex-col"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1d4ed8] text-xs font-extrabold uppercase tracking-wider mb-5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                TIBERIUS STRATEGIES CRACKED THE 90-DAY CHALLENGE!
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-[54px] lg:leading-[60px] font-extrabold tracking-[-0.03em] text-[#0f172a] mb-6"
              >
                50 OFFERS.{" "}
                <span className="bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#06b6d4] bg-clip-text text-transparent">
                  $3000 REFUND RECEIVED.
                </span>
              </motion.h1>

              <motion.div
                variants={fadeInUp}
                className="space-y-3 mb-7"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-base font-semibold text-[#0f172a]">
                    LUX Blueprint 90-Day Challenge completed
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-base font-semibold text-[#0f172a]">
                    50 offers submitted in record time
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-base font-semibold text-[#0f172a]">
                    Full $3000 programme refund received
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <Calendar className="w-5 h-5 text-[#2563eb] shrink-0" />
                  <span className="text-sm font-bold text-slate-600">
                    Achievement date: December 2, 2026
                  </span>
                </div>
              </motion.div>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-[#475569] max-w-xl leading-relaxed font-medium"
              >
                Now bringing that hands-on experience to US real estate investors.
              </motion.p>
            </motion.div>

            {/* Right Column: Integrated Dark Showcase Card */}
            <motion.div
              className="lg:col-span-6 relative"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
            >
              <div className="rounded-3xl bg-[#0B1324] border border-slate-800 shadow-2xl shadow-slate-900/35 overflow-hidden">
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={wholesale}
                    alt="Luxury Real Estate VA Solutions"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324] via-[#0B1324]/40 to-transparent" />
                  <div className="absolute top-4 left-5">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                      CHALLENGE COMPLETED
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-2">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    50 OFFERS.
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#ECC977] tracking-tight leading-tight mb-3">
                    $3000 REFUNDED.
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed">
                    We cracked the 90-day challenge. Now let&apos;s help you streamline your real estate operations.
                  </p>
                  <button
                    onClick={openModal}
                    className="w-full py-4 px-6 rounded-xl bg-[#ECC977] hover:bg-[#e5bc5f] text-[#0f172a] font-extrabold text-sm tracking-wide uppercase transition-all duration-200 shadow-lg cursor-pointer text-center"
                  >
                    BOOK YOUR FREE CONSULTATION
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===================================================================
            2. OUR SERVICES SECTION (Asymmetric Split + 2x3 Grid)
        =================================================================== */}
        <section className="py-24 px-6 md:px-16 max-w-[1280px] mx-auto" id="services">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Intro Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#2563eb] text-xs font-extrabold uppercase tracking-widest mb-4">
                <Briefcase className="w-3.5 h-3.5" />
                OUR SERVICES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                YOU FIND THE DEALS.{" "}
                <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                  WE HANDLE THE BACKEND.
                </span>
              </h2>
              <p className="text-[#475569] text-base leading-relaxed mb-7">
                Dedicated real estate VA &amp; operational support for US investors, wholesalers and acquisition teams.
              </p>

              <div className="rounded-2xl bg-[#0B1324] text-white p-6 border border-slate-800 shadow-lg">
                <div className="text-xs font-mono uppercase tracking-wider text-[#ECC977] mb-1.5">
                  End-to-End Execution
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  From raw seller lists to organized offers and daily CRM follow-ups, we keep your acquisition engine running.
                </p>
                <button
                  onClick={openModal}
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#ECC977] hover:text-white transition-colors cursor-pointer"
                >
                  Book Your Free Consultation <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 2-Column Service Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="group relative bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-300/80 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 overflow-hidden"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-[#2563eb] transition-colors">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0f172a] mb-1.5 tracking-tight leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#64748b] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. PLATFORMS & RESEARCH TOOLS SECTION (3-Column Categorized Layout)
        =================================================================== */}
        <section className="py-24 px-6 md:px-16 bg-[#0B1324] text-white relative overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#ECC977]/10 rounded-full blur-[130px] pointer-events-none" />

          <div className="max-w-[1280px] mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-[#ECC977] text-xs font-bold uppercase tracking-widest mb-4">
                  <Wrench className="w-3.5 h-3.5" />
                  Platforms &amp; Research Tools
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-extrabold tracking-tight">
                  WE KNOW THE TOOLS.{" "}
                  <span className="text-[#ECC977]">WE UNDERSTAND THE WORKFLOW.</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 lg:max-w-xs lg:text-right">
                Platform experience varies by service and client requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Group 1: Lead & Data Intelligence */}
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-7 hover:border-[#ECC977]/40 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#ECC977]/15 border border-[#ECC977]/30 flex items-center justify-center text-[#ECC977]">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold uppercase tracking-wider text-white">
                    Lead &amp; Data Platforms
                  </h3>
                </div>
                <div className="space-y-3">
                  {["LandAtlas", "Virtual Flip Leads", "PropStream", "BatchLeads"].map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/5 text-sm font-semibold text-slate-100"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#ECC977] shrink-0" />
                      {tool}
                    </div>
                  ))}
                </div>
              </div>

              {/* Group 2: Marketplaces & Comps */}
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-7 hover:border-cyan-400/40 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                    <Home className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold uppercase tracking-wider text-white">
                    Marketplaces &amp; Comps
                  </h3>
                </div>
                <div className="space-y-3">
                  {["Zillow", "PropWire", "Realtor.com", "Redfin"].map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/5 text-sm font-semibold text-slate-100"
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                      {tool}
                    </div>
                  ))}
                </div>
              </div>

              {/* Group 3: Public & MLS Records */}
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-7 hover:border-emerald-400/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold uppercase tracking-wider text-white">
                      Official &amp; MLS Data
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {["County Assessor & Recorder Records", "MLS Data (Authorized Access)"].map((tool) => (
                      <div
                        key={tool}
                        className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/5 text-sm font-semibold text-slate-100"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                  Seamless integration into your existing acquisition stack, spreadsheets, and CRM workflows.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. MORE DEALS. LESS BACKEND WORK. (YOU FOCUS ON vs WE SUPPORT)
        =================================================================== */}
        <section className="py-24 px-6 md:px-16 max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight mb-4">
              MORE DEALS. LESS BACKEND WORK.
            </h2>
            <p className="text-[#475569] text-base sm:text-lg">
              Let us handle the research, organization and operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* YOU FOCUS ON */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#2563eb] text-xs font-extrabold uppercase tracking-wider mb-6">
                <Building2 className="w-4 h-4" />
                YOU FOCUS ON:
              </div>
              <ul className="space-y-4">
                {YOU_FOCUS_ON.map((item) => (
                  <li key={item} className="flex items-center gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0" />
                    <span className="text-lg font-semibold text-[#0f172a]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* WE SUPPORT */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-slate-800 p-8 sm:p-10 text-white shadow-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-extrabold uppercase tracking-wider mb-6">
                <ShieldCheck className="w-4 h-4" />
                WE SUPPORT:
              </div>
              <ul className="space-y-4">
                {WE_SUPPORT.map((item) => (
                  <li key={item} className="flex items-center gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-lg font-semibold text-slate-100">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. READY TO SCALE YOUR REAL ESTATE BUSINESS? (CLOSING CTA)
        =================================================================== */}
        <section className="py-16 px-6 md:px-16">
          <div className="max-w-[1280px] mx-auto bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl border border-slate-800">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-5">
                READY TO SCALE YOUR REAL ESTATE BUSINESS?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg mb-9 leading-relaxed">
                Let&apos;s discuss your business and how we can support your growth.
              </p>

              <div className="flex justify-center">
                <button
                  onClick={openModal}
                  className="px-10 py-4 rounded-xl bg-[#ECC977] hover:bg-[#e5bc5f] text-[#0f172a] font-extrabold text-sm tracking-wide uppercase transition-all duration-200 shadow-lg cursor-pointer text-center"
                >
                  BOOK YOUR FREE CONSULTATION
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. TIBERIUS STRATEGIES LLC CONTACT & DISCLAIMER
        =================================================================== */}
        <section className="py-16 px-6 md:px-16 border-t border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#2563eb] mb-1.5">
                  YOUR REAL ESTATE. OUR OPERATIONAL SUPPORT.
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                  TIBERIUS STRATEGIES LLC
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Dedicated US Real Estate VA &amp; Operational Support
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <a
                href="mailto:Support@tiberiusstrategies.com"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-blue-300/80 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Email Us
                  </div>
                  <div className="text-sm font-bold text-[#0f172a] break-all">
                    Support@tiberiusstrategies.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+14143994809"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-blue-300/80 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Call Us
                  </div>
                  <div className="text-sm font-bold text-[#0f172a]">
                    +1 (414) 399-4809
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Office Address
                  </div>
                  <div className="text-sm font-bold text-[#0f172a]">
                    600 1st Ave, STE 102
                  </div>
                  <div className="text-xs text-slate-500">
                    Seattle, WA 98104, USA
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed text-center max-w-3xl mx-auto">
              Independent LUX Blueprint community member experience. Tiberius Strategies is not affiliated with, sponsored or endorsed by LUX Blueprint, Tyson Smith or Matthew Tooker.
            </p>
          </div>
        </section>
      </main>

      {/* ===================================================================
          CONSULTATION POPUP MODAL
      =================================================================== */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 relative"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close consultation form"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSubmitted ? (
                <>
                  <div className="mb-6 pr-8">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563eb] block mb-1">
                      Free Consultation
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0f172a]">
                      Book Your Free Consultation
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Enter your details below and our team will reach out shortly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="va-first-name"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        First Name
                      </label>
                      <input
                        id="va-first-name"
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your first name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="va-last-name"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="va-last-name"
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your last name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="va-email"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Email ID
                      </label>
                      <input
                        id="va-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-200 cursor-pointer mt-2"
                    >
                      Submit
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0f172a] mb-2">
                    Request Received!
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                    Thank you,{" "}
                    <span className="font-semibold text-[#0f172a]">
                      {formData.firstName} {formData.lastName}
                    </span>
                    . We&apos;ll contact you at{" "}
                    <span className="font-semibold text-[#2563eb]">
                      {formData.email}
                    </span>{" "}
                    to schedule your free consultation.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full py-3 px-6 bg-[#0f172a] hover:bg-slate-800 text-white font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
