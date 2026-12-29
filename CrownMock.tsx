import { ChevronDown, Crown } from "lucide-react";
import barberHero from "@/assets/barber-hero.jpg";
import barberInterior from "@/assets/barber-interior.jpg";
import barberCut from "@/assets/barber-cut.jpg";
import { cn } from "@/utils/cn";

const PAGE = "#12100E";
const PANEL = "#191614";
const CREAM = "#F5EFE4";
const SOFT = "#A79F92";
const GOLD = "#D8B15C";

function Header({ active }: { active?: string }) {
  const links = ["Services", "Barbers", "Reviews", "Location"];
  return (
    <div
      className="flex h-[78px] items-center justify-between px-[52px]"
      style={{ backgroundColor: PAGE, borderBottom: "1px solid rgba(255,255,255,0.07)" }}
    >
      <div className="flex items-center gap-[12px]">
        <Crown size={34} color={GOLD} strokeWidth={1.5} />
        <div>
          <div className="mock-serif text-[25px] font-semibold leading-none tracking-[-0.01em]" style={{ color: CREAM }}>
            Crown &amp; Blade
          </div>
          <div className="mt-[6px] text-[11.5px] font-medium" style={{ color: GOLD }}>
            Barbershop
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-[36px] text-[15.5px]">
        {links.map((l) => (
          <span
            key={l}
            className="relative"
            style={{ color: active === l ? CREAM : "#CFC7BA", fontWeight: active === l ? 600 : 400 }}
          >
            {l}
            {active === l && (
              <span className="absolute -bottom-[8px] left-0 h-[2px] w-full" style={{ backgroundColor: GOLD }} />
            )}
          </span>
        ))}
      </nav>

      <div
        className="flex h-[44px] items-center rounded-[3px] px-[28px] text-[15px] font-semibold"
        style={{ backgroundColor: GOLD, color: PAGE, boxShadow: "0 12px 26px -16px rgba(216,177,92,0.9)" }}
      >
        Book Chair
      </div>
    </div>
  );
}

function HomeSlide() {
  return (
    <div className="relative h-[722px] overflow-hidden" style={{ backgroundColor: PAGE }}>
      <img src={barberHero} alt="" className="absolute inset-0 h-full w-full object-cover object-[74%_center]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,9,7,0.97) 0%, rgba(11,9,7,0.93) 24%, rgba(11,9,7,0.62) 48%, rgba(11,9,7,0.2) 74%, rgba(11,9,7,0.08) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[180px] bg-[linear-gradient(to_top,rgba(9,8,6,0.8),transparent)]" />

      <div className="relative h-full pl-[70px] pt-[98px]">
        <h1
          className="mock-serif text-[106px] font-semibold leading-[0.86] tracking-[-0.025em]"
          style={{ color: CREAM, textShadow: "0 20px 60px rgba(0,0,0,0.45)" }}
        >
          Sharp cuts.
          <br />
          Classic craft.
        </h1>

        <p className="mt-[36px] w-[430px] text-[20px] leading-[1.55]" style={{ color: "#D9D2C6" }}>
          Precision fades, beard sculpting, and hot towel shaves in the heart of downtown.
        </p>
        <p className="mt-[6px] text-[20px] font-semibold" style={{ color: CREAM }}>
          Book your chair in 10 seconds.
        </p>

        <div className="mt-[34px] flex items-center gap-[16px]">
          <div
            className="flex h-[58px] items-center rounded-[3px] px-[36px] text-[17px] font-semibold"
            style={{ backgroundColor: GOLD, color: PAGE, boxShadow: "0 18px 34px -18px rgba(216,177,92,0.9)" }}
          >
            Book Appointment
          </div>
          <div
            className="flex h-[58px] items-center gap-[10px] rounded-[3px] border px-[22px] text-[16px]"
            style={{ borderColor: "rgba(255,255,255,0.16)", backgroundColor: "rgba(0,0,0,0.28)", color: "#E7E0D4" }}
          >
            <span className="mock-serif text-[21px] font-semibold" style={{ color: "#E6BE62" }}>
              4.9 ★
            </span>
            Google Rating (320+ Reviews)
          </div>
        </div>
      </div>
    </div>
  );
}

const SERVICES = [
  {
    name: "Classic Haircut",
    price: "$35",
    text: "Scissor or clipper cut, styled and finished with a clean neckline.",
    crown: false,
  },
  {
    name: "Skin Fade",
    price: "$40",
    text: "Blended down to the skin, with crisp edges all the way around.",
    crown: false,
  },
  {
    name: "Beard Trim & Razor Lineup",
    price: "$25",
    text: "Shaped, lined up with a straight razor, and finished with oil.",
    crown: false,
  },
  {
    name: "The Full Royal Service",
    price: "$60",
    text: "Haircut, beard sculpting, and a hot towel shave in one sitting.",
    crown: true,
  },
];

function ServicesSlide() {
  return (
    <div className="flex h-[722px] gap-[56px] overflow-hidden px-[52px] pt-[28px]" style={{ backgroundColor: PAGE }}>
      <img
        src={barberCut}
        alt=""
        className="h-[690px] w-[436px] shrink-0 rounded-[6px] object-cover object-top"
        style={{ boxShadow: "0 30px 60px -30px rgba(0,0,0,0.8)" }}
      />
      <div className="flex-1 pt-[8px]">
        <h2 className="mock-serif text-[64px] font-semibold leading-[0.95] tracking-[-0.02em]" style={{ color: CREAM }}>
          Services &amp; Pricing
        </h2>
        <p className="mt-[16px] text-[16.5px]" style={{ color: SOFT }}>
          Choose a service to start your booking.
        </p>

        <div className="mt-[24px]">
          {SERVICES.map((s) => (
            <div key={s.name} className="pb-[22px]">
              <div className="flex items-end gap-[12px]">
                <div
                  className="mock-serif flex items-center gap-[10px] text-[30px] font-semibold leading-none tracking-[-0.01em]"
                  style={{ color: CREAM }}
                >
                  {s.name}
                  {s.crown && <Crown size={22} color={GOLD} strokeWidth={1.6} />}
                </div>
                <div className="mb-[8px] min-w-[24px] flex-1 border-b border-dotted border-white/15" />
                <div className="mock-serif text-[30px] font-semibold leading-none" style={{ color: GOLD }}>
                  {s.price}
                </div>
              </div>
              <div className="mt-[8px] flex items-baseline justify-between gap-[16px]">
                <p className="text-[14.5px]" style={{ color: SOFT }}>
                  {s.text}
                </p>
                <span className="shrink-0 text-[14.5px] font-semibold" style={{ color: CREAM }}>
                  Book →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <div className="text-[12.5px] font-semibold" style={{ color: "#E7E0D4" }}>
        {label}
      </div>
      <div
        className="mt-[8px] flex h-[44px] items-center justify-between rounded-[3px] border px-[14px] text-[14px]"
        style={{ borderColor: "rgba(255,255,255,0.1)", backgroundColor: "#141210", color: "#E7E0D4" }}
      >
        <span>{value}</span>
        <ChevronDown size={15} color={SOFT} />
      </div>
    </div>
  );
}

const DAYS: { label: string; date?: string; note?: string; active?: boolean }[] = [
  { label: "Today", date: "22", active: true },
  { label: "Wed", date: "23" },
  { label: "Thu", date: "24" },
  { label: "Fri", date: "25" },
  { label: "Sat", date: "26" },
  { label: "Sun", note: "Closed" },
  { label: "Mon", date: "28" },
];

const TIMES: { label: string; state: "off" | "on" | "free" }[] = [
  { label: "10:00 AM", state: "off" },
  { label: "10:45 AM", state: "off" },
  { label: "11:30 AM", state: "off" },
  { label: "12:15 PM", state: "off" },
  { label: "1:00 PM", state: "off" },
  { label: "1:45 PM", state: "off" },
  { label: "2:30 PM", state: "off" },
  { label: "3:15 PM", state: "off" },
  { label: "4:00 PM", state: "off" },
  { label: "4:45 PM", state: "on" },
  { label: "5:30 PM", state: "free" },
  { label: "6:15 PM", state: "free" },
];

function BookingSlide() {
  return (
    <div className="flex h-[722px] gap-[36px] px-[52px] pt-[24px]" style={{ backgroundColor: PAGE }}>
      {/* booking panel */}
      <div
        className="w-[602px] shrink-0 rounded-[6px] border px-[28px] pb-[22px] pt-[24px]"
        style={{ borderColor: "rgba(255,255,255,0.08)", backgroundColor: PANEL }}
      >
        <h2 className="mock-serif text-[44px] font-semibold leading-none tracking-[-0.02em]" style={{ color: CREAM }}>
          Book your chair
        </h2>
        <p className="mt-[12px] text-[14.5px]" style={{ color: SOFT }}>
          We've picked the next open chair. Change anything you like.
        </p>

        <div className="mt-[18px] flex gap-[14px]">
          <Field label="Service" value="Classic Haircut, $35" className="w-[calc(58%-7px)]" />
          <Field label="Barber" value="First available" className="w-[calc(42%-7px)]" />
        </div>

        <div className="mt-[16px] flex items-center justify-between text-[14px]">
          <span className="font-semibold" style={{ color: "#E7E0D4" }}>
            Day
          </span>
          <span style={{ color: SOFT }}>December 2026</span>
        </div>
        <div className="mt-[10px] flex gap-[7px]">
          {DAYS.map((d) => (
            <div
              key={d.label}
              className="flex h-[56px] w-[calc((100%-42px)/7)] flex-col items-center justify-center rounded-[3px]"
              style={{
                backgroundColor: d.active ? GOLD : "#131110",
                color: d.active ? PAGE : d.note ? "#5E574D" : "#E7E0D4",
              }}
            >
              <span className="text-[10.5px] opacity-80">{d.label}</span>
              {d.date ? (
                <span className="mock-serif mt-[3px] text-[21px] font-semibold leading-none">{d.date}</span>
              ) : (
                <span className="mt-[5px] text-[10px]">{d.note}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-[16px] text-[14px] font-semibold" style={{ color: "#E7E0D4" }}>
          Time
        </div>
        <div className="mt-[10px] grid grid-cols-4 gap-[7px]">
          {TIMES.map((t) => (
            <div
              key={t.label}
              className={cn(
                "flex h-[37px] items-center justify-center rounded-[3px] text-[13.5px]",
                t.state === "off" && "line-through",
              )}
              style={{
                backgroundColor: t.state === "on" ? GOLD : "#131110",
                color: t.state === "off" ? "#6B645A" : t.state === "on" ? PAGE : "#EDE6DA",
                fontWeight: t.state === "on" ? 700 : 500,
              }}
            >
              {t.label}
            </div>
          ))}
        </div>

        <div className="mt-[14px] text-[12.5px] font-semibold" style={{ color: "#E7E0D4" }}>
          Your name <span className="font-normal" style={{ color: SOFT }}>(optional)</span>
        </div>
        <div
          className="mt-[8px] h-[42px] rounded-[3px] border"
          style={{ borderColor: "rgba(255,255,255,0.1)", backgroundColor: "#141210" }}
        />

        <div className="mt-[18px] flex items-end justify-between gap-[16px]">
          <div>
            <div className="mock-serif text-[20px] font-semibold" style={{ color: CREAM }}>
              Classic Haircut with Sami
            </div>
            <div className="mt-[4px] text-[12.5px]" style={{ color: SOFT }}>
              Tuesday, December 22 at 4:45 PM,{" "}
              <span className="font-semibold" style={{ color: GOLD }}>
                $35
              </span>
            </div>
          </div>
          <div
            className="flex h-[48px] shrink-0 items-center rounded-[3px] px-[30px] text-[15px] font-semibold"
            style={{ backgroundColor: GOLD, color: PAGE }}
          >
            Confirm Booking
          </div>
        </div>
      </div>

      {/* location */}
      <div className="flex-1">
        <img
          src={barberInterior}
          alt=""
          className="h-[256px] w-full rounded-[4px] object-cover object-center"
          style={{ boxShadow: "0 24px 50px -28px rgba(0,0,0,0.9)" }}
        />
        <h2 className="mock-serif mt-[22px] text-[52px] font-semibold leading-none tracking-[-0.02em]" style={{ color: CREAM }}>
          218 Main Street
        </h2>
        <p className="mt-[10px] text-[16px]" style={{ color: SOFT }}>
          In the heart of downtown
        </p>

        <div className="mt-[22px]">
          {[
            ["Monday to Friday", "10 AM to 7 PM", true],
            ["Saturday", "9 AM to 6 PM", true],
            ["Sunday", "Closed", false],
          ].map(([day, hours, strong]) => (
            <div
              key={day as string}
              className="flex items-center justify-between border-b border-dotted py-[15px] text-[16px]"
              style={{ borderColor: "rgba(255,255,255,0.12)" }}
            >
              <span style={{ color: strong ? CREAM : "#CFC7BA", fontWeight: strong ? 700 : 400 }}>{day}</span>
              <span style={{ color: strong ? CREAM : "#CFC7BA", fontWeight: strong ? 700 : 400 }}>{hours}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CrownMock({ slide = 0 }: { slide?: number }) {
  const s = ((slide % 3) + 3) % 3;
  return (
    <div className="relative h-[800px] w-[1280px] overflow-hidden" style={{ backgroundColor: PAGE }}>
      <Header active={s === 1 ? "Services" : s === 2 ? "Location" : undefined} />
      {s === 0 && <HomeSlide />}
      {s === 1 && <ServicesSlide />}
      {s === 2 && <BookingSlide />}
    </div>
  );
}
