import {
  ArrowRight,
  Armchair,
  Award,
  BadgeCheck,
  CalendarCheck,
  Clock,
  CircleDollarSign,
  GraduationCap,
  HeartHandshake,
  MonitorSmartphone,
  ScanFace,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Zap,
  type LucideIcon,
} from "lucide-react";
import dentalHero from "@/assets/dental-hero.jpg";
import dentalTeam from "@/assets/dental-team.jpg";

const INK = "#12203A";
const TEAL = "#1F6B5C";
const BODY = "#4A5768";
const MUTE = "#7B8698";
const SOFT_SHADOW = "0 18px 40px -22px rgba(15,35,60,0.45)";

function ToothIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 3.4c-1.9 0-2.7-1.1-5-1.1C4.1 2.3 2.6 4.8 2.6 7.9c0 3.1 1 4.5 1.7 7.3.4 1.9.6 4.6 2 5.6.9.6 1.8.2 2.1-1 .3-1.2.6-2.6 1-3.6.4-1 .9-1.7 2.6-1.7s2.2.7 2.6 1.7c.4 1 .7 2.4 1 3.6.3 1.2 1.2 1.6 2.1 1 1.4-1 1.6-3.7 2-5.6.7-2.8 1.7-4.2 1.7-7.3 0-3.1-1.5-5.6-4.4-5.6-2.3 0-3.1 1.1-5 1.1Z" />
    </svg>
  );
}

function Stars({ size = 13, color = "#F5A623" }: { size?: number; color?: string }) {
  return (
    <span className="inline-flex items-center gap-[2px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} fill={color} stroke="none" />
      ))}
    </span>
  );
}

function Header({ active }: { active?: string }) {
  const links = ["Treatments", "Doctors", "Reviews", "Contact"];
  return (
    <>
      <div className="flex h-[36px] items-center justify-between bg-[#0F1B2D] px-[52px] text-[12px] font-medium text-[#E7ECF3]">
        <div className="flex items-center gap-[9px]">
          <span className="h-[6px] w-[6px] rounded-full bg-[#34D399]" />
          Now accepting new patients — same-week appointments available
        </div>
        <div className="flex items-center gap-[14px] text-[11.5px] text-[#B9C4D4]">
          <span>Mon–Fri 8:00 AM – 6:00 PM</span>
          <span className="h-[11px] w-px bg-white/20" />
          <span>(555) 123-4567</span>
        </div>
      </div>
      <div className="flex h-[80px] items-center justify-between bg-white px-[52px] shadow-[0_1px_0_rgba(15,23,42,0.07)]">
        <div className="flex items-center gap-[12px]">
          <div className="grid h-[42px] w-[42px] place-items-center rounded-[12px] text-white" style={{ backgroundColor: TEAL }}>
            <ToothIcon className="h-[24px] w-[24px]" />
          </div>
          <div>
            <div className="text-[21px] font-bold leading-none tracking-[-0.03em]" style={{ color: INK }}>
              Vitalia <span style={{ color: TEAL }}>Dental</span>
            </div>
            <div className="mt-[5px] text-[8.5px] font-semibold tracking-[0.2em]" style={{ color: MUTE }}>
              MODERN FAMILY DENTISTRY
            </div>
          </div>
        </div>
        <nav className="flex items-center gap-[36px] text-[15px]">
          {links.map((l) => (
            <span
              key={l}
              className="relative"
              style={{ color: active === l ? TEAL : "#3E4B5E", fontWeight: active === l ? 600 : 400 }}
            >
              {l}
              {active === l && (
                <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full" style={{ backgroundColor: TEAL }} />
              )}
            </span>
          ))}
        </nav>
        <div
          className="flex h-[42px] items-center gap-[8px] rounded-full px-[22px] text-[14px] font-semibold text-white"
          style={{ backgroundColor: TEAL, boxShadow: "0 12px 24px -14px rgba(31,107,92,0.9)" }}
        >
          <CalendarCheck size={16} strokeWidth={2} /> Book Visit
        </div>
      </div>
    </>
  );
}

const PERKS: { icon: LucideIcon; title: string; sub: string }[] = [
  { icon: ShieldCheck, title: "Insurance Friendly", sub: "Most PPO plans" },
  { icon: Clock, title: "On-Time Visits", sub: "Zero long waits" },
  { icon: Sparkles, title: "Painless Tech", sub: "Gentle techniques" },
];

function HomeSlide() {
  return (
    <div
      className="relative h-[684px] overflow-hidden"
      style={{ background: "linear-gradient(112deg,#F2F8F5 0%,#FFFFFF 52%,#E9F3EF 100%)" }}
    >
      <div className="absolute right-[-160px] top-[-160px] h-[640px] w-[640px] rounded-full bg-[#CFE7DF] opacity-70 blur-[80px]" />
      <div className="relative flex items-start gap-[34px] px-[52px] pt-[26px]">
        {/* copy */}
        <div className="w-[600px] shrink-0">
          <div className="flex items-center gap-[10px]">
            <div
              className="flex h-[34px] items-center gap-[8px] rounded-full bg-white px-[16px]"
              style={{ boxShadow: "0 6px 18px -10px rgba(15,35,60,0.35)" }}
            >
              <Stars size={12} />
              <span className="text-[12.5px] font-semibold" style={{ color: INK }}>
                4.9 ★ Google Rated (480+ Reviews)
              </span>
            </div>
            <div
              className="flex h-[34px] items-center gap-[6px] rounded-full bg-[#DDEDE6] px-[14px] text-[12.5px] font-medium"
              style={{ color: TEAL }}
            >
              <BadgeCheck size={14} /> ADA Member Clinic
            </div>
          </div>

          <h1
            className="mt-[16px] text-[66px] font-extrabold leading-[1.0] tracking-[-0.05em]"
            style={{ color: INK }}
          >
            Modern Care
            <br />
            For Your{" "}
            <span className="relative inline-block" style={{ color: TEAL }}>
              Smile
              <svg
                className="absolute left-0 top-full h-[12px] w-full"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                fill="none"
              >
                <path d="M4 8C52 3 120 3.5 216 7" stroke="#8FC4B5" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-[24px] w-[540px] text-[17.5px] leading-[1.6]" style={{ color: BODY }}>
            Gentle, transparent dentistry for individuals and families. Book your appointment online in
            seconds—no phone call needed.
          </p>

          <div className="mt-[24px] flex items-center gap-[14px]">
            <div
              className="flex h-[54px] items-center gap-[10px] rounded-full px-[28px] text-[16.5px] font-semibold text-white"
              style={{ backgroundColor: TEAL, boxShadow: "0 16px 30px -16px rgba(31,107,92,0.9)" }}
            >
              <CalendarCheck size={18} /> Book Appointment <ArrowRight size={17} />
            </div>
            <div
              className="flex h-[54px] items-center rounded-full border bg-white px-[28px] text-[16.5px] font-semibold"
              style={{ color: INK, borderColor: "#DCE3E1" }}
            >
              View Treatments
            </div>
          </div>

          <div className="mt-[30px] flex gap-[12px]">
            {PERKS.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="w-[calc((100%-24px)/3)] rounded-[16px] bg-white px-[16px] py-[14px]"
                style={{ boxShadow: "0 10px 26px -22px rgba(15,35,60,0.5)" }}
              >
                <div
                  className="grid h-[28px] w-[28px] place-items-center rounded-full bg-[#E4F0EA]"
                  style={{ color: TEAL }}
                >
                  <Icon size={15} strokeWidth={1.9} />
                </div>
                <div className="mt-[10px] text-[14px] font-semibold" style={{ color: INK }}>
                  {title}
                </div>
                <div className="mt-[3px] text-[12px]" style={{ color: MUTE }}>
                  {sub}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[18px] flex items-center gap-[8px] text-[13px]" style={{ color: BODY }}>
            <span className="h-[7px] w-[7px] rounded-full bg-[#22C55E]" />
            Next available:{" "}
            <b style={{ color: INK }}>Today at 3:30 PM</b> · No referral needed
          </div>
        </div>

        {/* visual */}
        <div className="relative h-[604px] flex-1">
          <img
            src={dentalHero}
            alt=""
            className="absolute inset-0 h-full w-full rounded-[30px] object-cover object-center"
          />
          <div
            className="absolute left-[-28px] top-[26px] flex items-center gap-[12px] rounded-[18px] bg-white px-[18px] py-[14px]"
            style={{ boxShadow: SOFT_SHADOW }}
          >
            <div
              className="grid h-[38px] w-[38px] place-items-center rounded-full text-[18px] font-bold text-white"
              style={{ backgroundColor: INK }}
            >
              G
            </div>
            <div>
              <div className="flex items-center gap-[8px] text-[16px] font-bold leading-none" style={{ color: INK }}>
                4.9 <Stars size={12} />
              </div>
              <div className="mt-[6px] text-[11.5px]" style={{ color: MUTE }}>
                480+ Google reviews
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-[112px] right-[-18px] w-[200px] rounded-[18px] bg-white px-[18px] py-[14px]"
            style={{ boxShadow: SOFT_SHADOW }}
          >
            <div className="flex items-center gap-[6px] text-[9px] font-semibold tracking-[0.16em]" style={{ color: MUTE }}>
              <span className="h-[6px] w-[6px] rounded-full bg-[#22C55E]" /> NEXT AVAILABLE
            </div>
            <div className="mt-[8px] text-[18px] font-bold" style={{ color: INK }}>
              Today · 3:30 PM
            </div>
            <div className="mt-[7px] text-[12.5px] font-semibold" style={{ color: TEAL }}>
              Reserve this slot →
            </div>
          </div>

          <div
            className="absolute bottom-[26px] left-[-28px] w-[372px] rounded-[18px] bg-white px-[18px] py-[14px]"
            style={{ boxShadow: SOFT_SHADOW }}
          >
            <div className="text-[9px] font-semibold tracking-[0.16em]" style={{ color: TEAL }}>
              PATIENT COMFORT FIRST
            </div>
            <div className="mt-[6px] text-[14.5px] font-semibold" style={{ color: INK }}>
              Warm blankets · Noise-canceling headphones
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TEAM_FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ScanFace, title: "3D Digital Scanning", text: "No messy impressions — precise, comfortable, and instant." },
  { icon: MonitorSmartphone, title: "Digital X-Rays", text: "90% less radiation with crystal-clear diagnostics." },
  { icon: Armchair, title: "Comfort-First Suites", text: "Heated chairs, warm blankets, and noise-canceling headphones." },
  { icon: HeartHandshake, title: "Gentle, Honest Care", text: "Transparent plans explained in plain language — always." },
];

function DoctorsSlide() {
  return (
    <div className="flex h-[684px] items-start gap-[46px] bg-[#FBFCFB] px-[52px] pt-[26px]">
      <div className="relative mt-[10px] h-[496px] w-[470px] shrink-0">
        <img
          src={dentalTeam}
          alt=""
          className="h-full w-full rounded-[24px] object-cover object-top"
          style={{ boxShadow: "0 26px 50px -30px rgba(15,35,60,0.55)" }}
        />
        <div
          className="absolute right-[-34px] top-[6px] flex items-center gap-[8px] rounded-full px-[18px] py-[12px] text-[13px] font-medium text-white"
          style={{ backgroundColor: "#0F1B2D", boxShadow: SOFT_SHADOW }}
        >
          <GraduationCap size={16} className="text-[#7FD1BC]" /> Board-Certified Team
        </div>
        <div
          className="absolute bottom-[-26px] left-[22px] flex w-[310px] items-center gap-[12px] rounded-[18px] bg-white px-[16px] py-[14px]"
          style={{ boxShadow: SOFT_SHADOW }}
        >
          <div className="grid h-[36px] w-[36px] shrink-0 place-items-center rounded-full bg-[#E4F0EA]" style={{ color: TEAL }}>
            <Award size={18} />
          </div>
          <div>
            <div className="text-[13.5px] font-bold" style={{ color: INK }}>
              Top Rated Clinic 2025
            </div>
            <div className="mt-[2px] text-[11.5px]" style={{ color: MUTE }}>
              Voted by local families on Google
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 pt-[6px]">
        <div
          className="inline-flex h-[32px] items-center rounded-full bg-[#EAF3EF] px-[16px] text-[11px] font-semibold tracking-[0.16em]"
          style={{ color: TEAL }}
        >
          MEET THE TEAM
        </div>
        <h2 className="mt-[16px] w-[560px] text-[46px] font-extrabold leading-[1.06] tracking-[-0.04em]" style={{ color: INK }}>
          Dentists who combine <span style={{ color: TEAL }}>modern technology</span> with genuine care
        </h2>
        <p className="mt-[14px] w-[540px] text-[16.5px] leading-[1.6]" style={{ color: BODY }}>
          At Vitalia, we believe great dentistry starts with listening. Our team invests in the latest
          technology — and in making every visit calm, clear, and comfortable.
        </p>

        <div className="mt-[20px] grid w-[580px] grid-cols-2 gap-[14px]">
          {TEAM_FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-[16px] border bg-white px-[20px] py-[18px]" style={{ borderColor: "#E4E9EC" }}>
              <div
                className="grid h-[36px] w-[36px] place-items-center rounded-[10px] bg-[#EAF3EF]"
                style={{ color: TEAL }}
              >
                <Icon size={18} strokeWidth={1.8} />
              </div>
              <div className="mt-[14px] text-[17px] font-semibold tracking-[-0.01em]" style={{ color: INK }}>
                {title}
              </div>
              <div className="mt-[6px] text-[13.5px] leading-[1.5]" style={{ color: "#647182" }}>
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const TREATMENTS: {
  icon: LucideIcon;
  tag: string;
  name: string;
  text: string;
  time: string;
  price: string;
}[] = [
  {
    icon: ShieldCheck,
    tag: "Most popular",
    name: "Routine Checkup & Cleaning",
    text: "Comprehensive exam, digital X-rays, and gentle professional cleaning to keep gums healthy and catch issues early.",
    time: "60 min",
    price: "From $129",
  },
  {
    icon: Sparkles,
    tag: "Brighten up",
    name: "Professional Teeth Whitening",
    text: "Enamel-safe laser whitening that brightens your smile up to 8 shades in a single visit — with zero sensitivity.",
    time: "45 min",
    price: "From $249",
  },
  {
    icon: Smile,
    tag: "Smile design",
    name: "Cosmetic Veneers",
    text: "Hand-crafted porcelain veneers designed digitally for a natural, confident smile that looks and feels like you.",
    time: "Consult + 2 visits",
    price: "From $899 / tooth",
  },
  {
    icon: Zap,
    tag: "Urgent",
    name: "Same-Day Emergency Care",
    text: "Toothache, chipped tooth, or lost filling? Call or book online — we reserve daily slots for urgent care.",
    time: "Same day",
    price: "Urgent slots daily",
  },
];

function TreatmentsSlide() {
  return (
    <div className="h-[684px] bg-white px-[52px] pt-[26px] text-center">
      <div
        className="inline-flex h-[30px] items-center rounded-full bg-[#E7F2ED] px-[16px] text-[11px] font-semibold tracking-[0.18em]"
        style={{ color: TEAL }}
      >
        OUR TREATMENTS
      </div>
      <h2 className="mt-[14px] text-[42px] font-extrabold leading-[1.05] tracking-[-0.04em]" style={{ color: INK }}>
        Complete care, <span style={{ color: TEAL }}>transparent pricing</span>
      </h2>
      <p className="mx-auto mt-[10px] w-[720px] text-[16px] leading-[1.55]" style={{ color: BODY }}>
        No surprises. Every treatment starts with a clear plan, upfront cost, and your comfort at every step.
      </p>

      <div className="mt-[24px] flex gap-[16px] text-left">
        {TREATMENTS.map(({ icon: Icon, tag, name, text, time, price }) => (
          <div
            key={name}
            className="flex h-[404px] w-[calc((100%-48px)/4)] flex-col rounded-[18px] border bg-white p-[20px]"
            style={{ borderColor: "#E4E9EC", boxShadow: "0 14px 30px -26px rgba(15,35,60,0.5)" }}
          >
            <div className="flex items-start justify-between">
              <div className="grid h-[46px] w-[46px] place-items-center rounded-[12px] text-white" style={{ backgroundColor: TEAL }}>
                <Icon size={22} strokeWidth={1.9} />
              </div>
              <span
                className="inline-flex h-[24px] items-center rounded-full bg-[#EEF3F5] px-[11px] text-[10.5px] font-semibold"
                style={{ color: "#4A5768" }}
              >
                {tag}
              </span>
            </div>
            <h3
              className="mt-[18px] min-h-[46px] text-[19.5px] font-bold leading-[1.18] tracking-[-0.02em]"
              style={{ color: INK }}
            >
              {name}
            </h3>
            <p className="mt-[10px] text-[13.5px] leading-[1.55]" style={{ color: "#5A6678" }}>
              {text}
            </p>
            <div className="mt-auto">
              <div className="flex items-center gap-[7px] text-[12.5px]" style={{ color: BODY }}>
                <Clock size={13.5} style={{ color: TEAL }} /> {time}
              </div>
              <div className="mt-[7px] flex items-center gap-[7px] text-[12.5px] font-medium" style={{ color: TEAL }}>
                <CircleDollarSign size={14} /> {price}
              </div>
              <div
                className="mt-[16px] flex h-[42px] items-center justify-center gap-[8px] rounded-full bg-[#EAF3EF] text-[13.5px] font-semibold"
                style={{ color: TEAL }}
              >
                Book this treatment <ArrowRight size={15} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VitaliaMock({ slide = 0 }: { slide?: number }) {
  const s = ((slide % 3) + 3) % 3;
  return (
    <div className="relative h-[800px] w-[1280px] overflow-hidden bg-white">
      <Header active={s === 1 ? "Doctors" : s === 2 ? "Treatments" : undefined} />
      {s === 0 && <HomeSlide />}
      {s === 1 && <DoctorsSlide />}
      {s === 2 && <TreatmentsSlide />}
    </div>
  );
}
