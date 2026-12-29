import { Flame, MapPin, ShoppingBag } from "lucide-react";
import oven from "@/assets/oven.jpg";
import dough from "@/assets/dough.jpg";
import pizza1 from "@/assets/pizza-1.jpg";
import pizza2 from "@/assets/pizza-2.jpg";
import pizza3 from "@/assets/pizza-3.jpg";
import pizza4 from "@/assets/pizza-4.jpg";
import pizza5 from "@/assets/pizza-5.jpg";
import pizza6 from "@/assets/pizza-6.jpg";

const INK = "#16130F";
const BODY = "#4A453D";
const MUTE = "#8B8377";
const ORANGE = "#D9541E";
const CREAM_BG = "#F4EFE7";
const SOFT_SHADOW = "0 22px 46px -22px rgba(22,19,15,0.45)";

function Header({ active }: { active?: string }) {
  const links = ["Menu", "Our Story", "Reviews", "Hours & Map"];
  return (
    <div
      className="flex h-[74px] items-center justify-between bg-[#FBF9F4] px-[52px]"
      style={{ boxShadow: "0 1px 0 rgba(22,19,15,0.08)" }}
    >
      <div className="flex items-center gap-[12px]">
        <div className="grid h-[38px] w-[38px] place-items-center rounded-full text-white" style={{ backgroundColor: ORANGE }}>
          <Flame size={19} strokeWidth={2} />
        </div>
        <div>
          <div className="mock-serif text-[23px] font-semibold leading-none tracking-[-0.01em]" style={{ color: INK }}>
            Forno Vivo
          </div>
          <div className="mt-[6px] text-[8.5px] font-semibold tracking-[0.26em]" style={{ color: MUTE }}>
            PIZZERIA
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-[32px] text-[14.5px]">
        {links.map((l) => (
          <span
            key={l}
            className="relative"
            style={{ color: active === l ? ORANGE : BODY, fontWeight: active === l ? 600 : 400 }}
          >
            {l}
            {active === l && (
              <span className="absolute -bottom-[8px] left-0 h-[2px] w-full" style={{ backgroundColor: ORANGE }} />
            )}
          </span>
        ))}
      </nav>

      <div className="flex items-center gap-[10px]">
        <div
          className="flex h-[44px] items-center rounded-full px-[26px] text-[14.5px] font-semibold text-white"
          style={{ backgroundColor: ORANGE, boxShadow: "0 14px 28px -16px rgba(217,84,30,0.95)" }}
        >
          Order Online
        </div>
        <div
          className="grid h-[44px] w-[44px] place-items-center rounded-full border bg-white"
          style={{ borderColor: "#E1D9CE", color: INK }}
        >
          <ShoppingBag size={18} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  01 — Home                                                          */
/* ------------------------------------------------------------------ */
function HomeSlide() {
  return (
    <div
      className="relative h-[726px] overflow-hidden"
      style={{ background: "linear-gradient(105deg,#F7F2EA 0%,#F4EFE6 48%,#F8F3EB 100%)" }}
    >
      <div className="absolute left-[-120px] top-[-140px] h-[520px] w-[520px] rounded-full bg-[#F6DCC6] opacity-60 blur-[90px]" />

      <div className="absolute left-[56px] top-[38px] w-[560px]">
        <div
          className="inline-flex h-[32px] items-center gap-[7px] rounded-full px-[16px] text-[12px] font-semibold"
          style={{ backgroundColor: INK, color: "#F7F2E9" }}
        >
          4.9 <span style={{ color: "#F0A05A" }}>★</span> Local Favorite
        </div>

        <h1 className="mock-serif mt-[18px] text-[74px] font-semibold leading-[0.97] tracking-[-0.03em]" style={{ color: INK }}>
          Crafted Daily
          <br />
          <em style={{ color: ORANGE }}>For Perfect</em>
          <br />
          Flavor
        </h1>

        <p className="mt-[20px] w-[476px] text-[16.5px] leading-[1.62]" style={{ color: BODY }}>
          Authentic 72-hour fermented sourdough pizza baked in a 900°F wood-fired oven. Fresh, hot, and
          ready for pickup or delivery.
        </p>

        <div className="mt-[26px] flex items-center gap-[12px]">
          <div
            className="flex h-[50px] items-center rounded-full px-[28px] text-[15.5px] font-semibold text-white"
            style={{ backgroundColor: ORANGE, boxShadow: "0 16px 30px -16px rgba(217,84,30,0.95)" }}
          >
            Order Now
          </div>
          <div
            className="flex h-[50px] items-center rounded-full border px-[28px] text-[15.5px] font-semibold"
            style={{ borderColor: "#DCD3C7", backgroundColor: "rgba(255,255,255,0.7)", color: INK }}
          >
            Our Story
          </div>
        </div>

        <div className="mt-[18px] flex items-center gap-[8px] text-[12.5px]" style={{ color: "#6C655B" }}>
          <span className="h-[7px] w-[7px] rounded-full" style={{ backgroundColor: ORANGE }} />
          Open now · Pickup in about 30 minutes · Delivery within 3 miles
        </div>

        <div className="mt-[24px] flex gap-[54px] border-t pt-[18px]" style={{ borderColor: "#DFD6CA" }}>
          {[
            ["72 hr", "COLD FERMENT"],
            ["900°F", "OAK & MAPLE"],
            ["90 sec", "IN THE DOME"],
          ].map(([big, small]) => (
            <div key={small}>
              <div className="mock-serif text-[32px] font-semibold leading-none" style={{ color: INK }}>
                {big}
              </div>
              <div className="mt-[8px] text-[9px] font-semibold tracking-[0.18em]" style={{ color: MUTE }}>
                {small}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* oven visual */}
      <div className="absolute right-[52px] top-[34px] h-[560px] w-[584px]">
        <div
          className="absolute inset-0 rounded-[30px] border-[6px]"
          style={{ borderColor: ORANGE, transform: "translate(14px, 14px)" }}
        />
        <img
          src={oven}
          alt=""
          className="absolute inset-0 h-full w-full rounded-[26px] object-cover object-center"
          style={{ boxShadow: "0 30px 64px -30px rgba(22,19,15,0.6)" }}
        />
        <div
          className="absolute right-[22px] top-[22px] w-[128px] rounded-[14px] px-[16px] py-[12px] text-right"
          style={{ backgroundColor: "rgba(22,19,15,0.94)" }}
        >
          <div className="text-[9px] font-semibold tracking-[0.16em]" style={{ color: "#C9C0B2" }}>
            LIVE OVEN
          </div>
          <div className="mock-serif mt-[2px] text-[28px] font-semibold leading-none text-white">907°F</div>
        </div>

        <div
          className="absolute bottom-[-34px] left-[-44px] w-[200px] overflow-hidden rounded-[16px] bg-white"
          style={{ boxShadow: SOFT_SHADOW }}
        >
          <img src={pizza1} alt="" className="h-[90px] w-full object-cover" />
          <div className="px-[16px] pb-[14px] pt-[12px]">
            <div className="text-[8.5px] font-semibold tracking-[0.18em]" style={{ color: ORANGE }}>
              JUST FIRED
            </div>
            <div className="mock-serif mt-[5px] text-[17px] font-semibold leading-none" style={{ color: INK }}>
              Margherita Viva
            </div>
            <div className="mt-[6px] text-[12px]" style={{ color: MUTE }}>
              $18
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  02 — Menu                                                          */
/* ------------------------------------------------------------------ */
const PIZZAS = [
  {
    img: pizza1,
    tag: "HOUSE CLASSIC",
    name: "Margherita Viva",
    price: "$18.00",
    text: "San Marzano tomato, fior di latte, basil torn at the pass, and olive oil. The pie we judge the oven by.",
  },
  {
    img: pizza2,
    tag: "SPICY",
    name: "Diavola",
    price: "$21.00",
    text: "Cupping pepperoni, pickled jalapeño, chili honey, and mozzarella. Heat with a sweet, sticky finish.",
  },
  {
    img: pizza3,
    tag: "VEGETARIAN",
    name: "Funghi",
    price: "$22.00",
    text: "Roasted mushrooms, fontina, garlic cream, and a ribbon of basil. Earthy, lush, and vegetarian.",
  },
  {
    img: pizza4,
    tag: "GUEST FAVORITE",
    name: "Toscana",
    price: "$24.00",
    text: "Prosciutto, black olive, roasted cherry tomato, and oregano. Salty, bright, and built for sharing.",
  },
  {
    img: pizza5,
    tag: "NO CHEESE",
    name: "Marinara",
    price: "$16.00",
    text: "Tomato, garlic, oregano, and a generous pour of olive oil. No cheese — just the dough and the fire.",
  },
  {
    img: pizza6,
    tag: "SIGNATURE",
    name: "Salmone",
    price: "$25.00",
    text: "Crème fraîche, smoked salmon, shaved zucchini, chive, and lemon. Finished after the bake so it stays silky.",
  },
];

function MenuSlide() {
  return (
    <div className="h-[726px] px-[52px] pt-[24px]" style={{ backgroundColor: "#FBF8F3" }}>
      <div className="flex items-start gap-[40px]">
        <h2
          className="mock-serif w-[430px] shrink-0 text-[52px] font-semibold leading-[0.98] tracking-[-0.025em]"
          style={{ color: INK }}
        >
          Wood-Fired Menu
        </h2>
        <p className="w-[390px] pt-[8px] text-[13.5px] leading-[1.6]" style={{ color: "#6C655B" }}>
          Twelve-inch pies, a few cool plates, and drinks that can keep up. Add anything — the cart
          updates as you go.
        </p>
      </div>

      <div
        className="mt-[14px] flex h-[38px] w-fit items-center gap-[4px] rounded-full border bg-white px-[5px]"
        style={{ borderColor: "#E4DCCF" }}
      >
        <span
          className="flex h-[28px] items-center gap-[6px] rounded-full px-[16px] text-[12.5px] font-semibold text-white"
          style={{ backgroundColor: INK }}
        >
          Pizzas <span className="opacity-60">6</span>
        </span>
        <span className="px-[16px] text-[12.5px]" style={{ color: "#6C655B" }}>
          Salads <span className="opacity-60">3</span>
        </span>
        <span className="px-[16px] text-[12.5px]" style={{ color: "#6C655B" }}>
          Drinks <span className="opacity-60">4</span>
        </span>
      </div>

      <div className="mt-[14px] grid grid-cols-3 gap-[16px]">
        {PIZZAS.map((p) => (
          <div
            key={p.name}
            className="overflow-hidden rounded-[16px] border bg-white"
            style={{ borderColor: "#E9E1D6", boxShadow: "0 16px 34px -28px rgba(22,19,15,0.55)" }}
          >
            <div className="relative h-[128px]">
              <img src={p.img} alt="" className="h-full w-full object-cover" />
              <span
                className="absolute left-[10px] top-[10px] inline-flex h-[24px] items-center rounded-full px-[11px] text-[9px] font-bold tracking-[0.12em]"
                style={{ backgroundColor: "rgba(255,255,255,0.96)", color: INK }}
              >
                {p.tag}
              </span>
            </div>
            <div className="px-[16px] pb-[14px] pt-[12px]">
              <div className="flex items-baseline justify-between gap-[8px]">
                <h3 className="mock-serif text-[22px] font-semibold leading-none tracking-[-0.01em]" style={{ color: INK }}>
                  {p.name}
                </h3>
                <span className="text-[13px] font-semibold" style={{ color: ORANGE }}>
                  {p.price}
                </span>
              </div>
              <p className="mt-[9px] min-h-[38px] text-[12.5px] leading-[1.5]" style={{ color: "#6C655B" }}>
                {p.text}
              </p>
              <div
                className="mt-[11px] flex h-[34px] items-center justify-center rounded-full text-[12.5px] font-semibold text-white"
                style={{ backgroundColor: INK }}
              >
                Add to Order
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  03 — Our Story                                                     */
/* ------------------------------------------------------------------ */
const STEPS = [
  { n: "01", title: "Ferment", text: "A natural sourdough rests 72 hours. The crust tastes like bread, not a vehicle." },
  { n: "02", title: "Fire", text: "Oak and maple hold the dome at 900°F. A pie is done in about ninety seconds." },
  { n: "03", title: "Finish", text: "Oil, salt, and herbs go on at the pass — while the cornicione is still singing." },
];

function StorySlide() {
  return (
    <div className="relative h-[726px] overflow-hidden px-[52px] pt-[40px]" style={{ backgroundColor: "#14120F" }}>
      <div
        className="mock-serif pointer-events-none absolute right-[26px] top-[6px] select-none text-[300px] font-semibold leading-none"
        style={{ color: "rgba(255,255,255,0.035)" }}
      >
        72
      </div>

      <div className="relative flex gap-[56px]">
        <div className="relative h-[560px] w-[470px] shrink-0">
          <img
            src={dough}
            alt=""
            className="h-full w-full rounded-[18px] object-cover object-center"
            style={{ boxShadow: "0 30px 60px -30px rgba(0,0,0,0.8)" }}
          />
          <div
            className="absolute right-[20px] top-[20px] w-[126px] rounded-[14px] bg-white px-[16px] py-[12px] text-center"
            style={{ boxShadow: SOFT_SHADOW }}
          >
            <div className="text-[9px] font-semibold tracking-[0.16em]" style={{ color: MUTE }}>
              THE DOUGH
            </div>
            <div className="mock-serif mt-[3px] text-[30px] font-semibold leading-none" style={{ color: INK }}>
              72h
            </div>
          </div>
          <div
            className="absolute bottom-[-26px] left-[-22px] h-[152px] w-[130px] overflow-hidden rounded-[16px] border-[5px] border-white"
            style={{ boxShadow: SOFT_SHADOW }}
          >
            <img src={oven} alt="" className="h-full w-full object-cover object-left" />
          </div>
        </div>

        <div className="w-[566px] pt-[8px]">
          <div className="text-[10.5px] font-semibold tracking-[0.24em]" style={{ color: ORANGE }}>
            OUR STORY
          </div>
          <h2 className="mock-serif mt-[14px] text-[58px] font-semibold leading-[0.98] tracking-[-0.025em]" style={{ color: "#F6F1E9" }}>
            Slow dough. <em style={{ color: "#E4682E" }}>Violent heat.</em>
          </h2>
          <p className="mt-[22px] w-[530px] text-[15px] leading-[1.7]" style={{ color: "#C3BBB0" }}>
            Forno Vivo is a wood-fired room on Main Street, built around one stubborn idea:{" "}
            <span style={{ color: "#F0EAE1" }}>flavor is a function of time and fire.</span>
          </p>
          <p className="mt-[14px] w-[530px] text-[15px] leading-[1.7]" style={{ color: "#C3BBB0" }}>
            Every morning the bakers fold a naturally leavened dough and leave it alone. San Marzano
            tomatoes. Fior di latte. Olive oil we actually like. Basil cut to order. Nothing hidden in the
            sauce.
          </p>

          <div className="mt-[28px] flex gap-[14px]">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="w-[calc((100%-28px)/3)] rounded-[14px] border px-[18px] py-[16px]"
                style={{ borderColor: "rgba(255,255,255,0.07)", backgroundColor: "rgba(255,255,255,0.035)" }}
              >
                <div className="mock-serif text-[22px] font-semibold leading-none" style={{ color: "#E4682E" }}>
                  {s.n}
                </div>
                <div className="mt-[10px] text-[14.5px] font-semibold" style={{ color: "#F6F1E9" }}>
                  {s.title}
                </div>
                <div className="mt-[6px] text-[12.5px] leading-[1.55]" style={{ color: "#A39B90" }}>
                  {s.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  04 — Hours & Map                                                   */
/* ------------------------------------------------------------------ */
const HOURS: [string, string, "closed" | "today" | "open"][] = [
  ["Monday", "Closed", "closed"],
  ["Tuesday", "11:30 AM – 9:30 PM", "today"],
  ["Wednesday", "11:30 AM – 9:30 PM", "open"],
  ["Thursday", "11:30 AM – 9:30 PM", "open"],
  ["Friday", "11:30 AM – 10:30 PM", "open"],
  ["Saturday", "11:30 AM – 10:30 PM", "open"],
  ["Sunday", "12:00 PM – 9:00 PM", "open"],
];

const BLOCKS: [number, number, number, number][] = [
  [196, 44, 120, 78],
  [336, 52, 108, 64],
  [196, 144, 116, 74],
  [332, 136, 112, 82],
  [66, 190, 104, 84],
  [196, 246, 120, 84],
  [336, 246, 126, 84],
  [78, 306, 108, 74],
  [200, 356, 128, 80],
  [74, 388, 104, 76],
];

function MapArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[22px]" style={{ backgroundColor: "#EFE6D8" }}>
      <svg viewBox="0 0 600 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* river */}
        <path d="M534 0 C 500 90, 566 160, 546 250 C 530 330, 590 410, 566 520 L 600 520 L 600 0 Z" fill="#C6DCE4" />
        {/* park */}
        <path d="M0 366 C 84 336, 156 384, 176 462 L 176 520 L 0 520 Z" fill="#CFE0C4" />
        <circle cx="62" cy="428" r="17" fill="#B9D1AB" />
        <circle cx="112" cy="470" r="12" fill="#B9D1AB" />
        <circle cx="96" cy="396" r="9" fill="#B9D1AB" />
        {/* streets */}
        <g stroke="#F6F0E4" strokeWidth="9" fill="none">
          <path d="M0 160 L 600 120" />
          <path d="M0 306 L 600 270" />
          <path d="M178 0 L 178 520" />
          <path d="M322 0 L 322 520" />
          <path d="M478 0 L 478 520" />
        </g>
        {/* blocks */}
        <g fill="#DFD2BF">
          {BLOCKS.map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="11" />
          ))}
        </g>
        {/* route */}
        <path d="M218 188 L 462 392" stroke={ORANGE} strokeWidth="2.5" strokeDasharray="8 7" fill="none" opacity="0.85" />
      </svg>

      {/* map labels */}
      <span className="absolute left-[15%] top-[33%] -translate-x-1/2 -rotate-90 text-[10.5px] font-medium tracking-[0.22em]" style={{ color: "#9C9284" }}>
        OAK AVE
      </span>
      <span className="absolute left-[47%] top-[27%] text-[10.5px] font-medium tracking-[0.22em]" style={{ color: "#9C9284" }}>
        MAIN STREET
      </span>
      <span className="absolute left-[62%] top-[21%] text-[10.5px] font-medium tracking-[0.22em]" style={{ color: "#9C9284" }}>
        VINE ST
      </span>
      <span className="absolute left-[68%] top-[68%] text-[10.5px] font-medium tracking-[0.22em]" style={{ color: "#9C9284" }}>
        STATION
      </span>
      <span className="absolute left-[7%] top-[86%] text-[10.5px] font-medium tracking-[0.22em]" style={{ color: "#6F8B63" }}>
        OAK PARK
      </span>

      {/* pin */}
      <div className="absolute left-[36.3%] top-[36%] -translate-x-1/2 -translate-y-1/2">
        <div
          className="grid h-[40px] w-[40px] place-items-center rounded-full border-[3px] border-white text-white"
          style={{ backgroundColor: ORANGE, boxShadow: "0 10px 22px -8px rgba(217,84,30,0.9)" }}
        >
          <Flame size={17} strokeWidth={2.2} />
        </div>
        <div
          className="absolute left-1/2 top-[44px] flex h-[26px] -translate-x-1/2 items-center rounded-full px-[12px] text-[11px] font-semibold text-white"
          style={{ backgroundColor: INK }}
        >
          Forno Vivo
        </div>
      </div>

      {/* compass */}
      <div
        className="absolute right-[18px] top-[18px] grid h-[40px] w-[40px] place-items-center rounded-full border bg-white/90 text-[10px] font-bold"
        style={{ borderColor: "#E2DACE", color: INK }}
      >
        N
      </div>

      {/* find us */}
      <div
        className="absolute left-[16px] top-[16px] w-[252px] rounded-[16px] bg-white px-[18px] py-[16px]"
        style={{ boxShadow: SOFT_SHADOW }}
      >
        <div className="text-[9px] font-semibold tracking-[0.18em]" style={{ color: ORANGE }}>
          FIND US
        </div>
        <div className="mock-serif mt-[6px] text-[25px] font-semibold leading-none" style={{ color: INK }}>
          124 Main Street
        </div>
        <div className="mt-[9px] text-[12px] leading-[1.5]" style={{ color: MUTE }}>
          Harbor District · corner of Main &amp; Oak
        </div>
        <div className="mt-[10px] text-[12.5px] font-semibold" style={{ color: ORANGE }}>
          Get directions →
        </div>
      </div>

      <div
        className="absolute bottom-[16px] right-[16px] flex h-[32px] items-center rounded-full px-[16px] text-[12px] font-semibold text-white"
        style={{ backgroundColor: INK }}
      >
        4 min from the station
      </div>
    </div>
  );
}

function HoursSlide() {
  return (
    <div className="flex h-[726px] gap-[44px] px-[52px] pt-[26px]" style={{ backgroundColor: CREAM_BG }}>
      <div className="w-[504px] shrink-0">
        <div className="text-[10.5px] font-semibold tracking-[0.24em]" style={{ color: ORANGE }}>
          HOURS &amp; MAP
        </div>
        <h2 className="mock-serif mt-[10px] text-[46px] font-semibold leading-[0.98] tracking-[-0.025em]" style={{ color: INK }}>
          Come hungry. Leave warm.
        </h2>
        <p className="mt-[12px] w-[430px] text-[14px] leading-[1.62]" style={{ color: BODY }}>
          The pickup window faces Main Street. Walk-ins are welcome whenever the dome is lit. Last pie
          goes in 30 minutes before close.
        </p>

        <div className="mt-[14px] flex items-center gap-[8px] text-[13px] font-semibold" style={{ color: INK }}>
          <span className="h-[10px] w-[10px] rounded-full border-[3px] bg-white" style={{ borderColor: ORANGE }} />
          Open now
        </div>

        <div className="mock-serif mt-[8px] text-[40px] font-semibold leading-none tracking-[-0.02em]" style={{ color: INK }}>
          124 Main Street
        </div>
        <div className="mt-[9px] text-[12.5px]" style={{ color: MUTE }}>
          Harbor District · Forno Vivo Pizzeria
        </div>

        <div className="mt-[14px] flex items-center gap-[10px]">
          <div
            className="flex h-[42px] items-center gap-[8px] rounded-full px-[22px] text-[13.5px] font-semibold text-white"
            style={{ backgroundColor: INK }}
          >
            <MapPin size={14} /> (415) 555-0190
          </div>
          <div
            className="flex h-[42px] items-center rounded-full border bg-white px-[22px] text-[13.5px] font-semibold"
            style={{ borderColor: "#DCD3C7", color: INK }}
          >
            Get directions
          </div>
        </div>

        <div
          className="mt-[14px] overflow-hidden rounded-[16px] bg-white"
          style={{ boxShadow: "0 16px 34px -28px rgba(22,19,15,0.55)" }}
        >
          {HOURS.map(([day, time, state]) => (
            <div
              key={day}
              className="flex h-[31px] items-center justify-between px-[16px] text-[12.5px]"
              style={{
                backgroundColor: state === "today" ? ORANGE : "transparent",
                color: state === "today" ? "#fff" : state === "closed" ? "#B4ABA0" : INK,
              }}
            >
              <span className="flex items-center gap-[8px] font-medium">
                {day}
                {state === "today" && (
                  <span className="rounded-full bg-white/25 px-[8px] py-[2px] text-[8.5px] font-bold tracking-[0.12em]">
                    TODAY
                  </span>
                )}
              </span>
              <span>{time}</span>
            </div>
          ))}
        </div>

        <div className="mt-[12px] text-[11.5px] leading-[1.8]" style={{ color: MUTE }}>
          Street parking on Oak Ave after 6 PM.
          <br />
          Delivery within 3 miles. Free over $40.
          <br />
          Bike rack by the pickup window.
        </div>
      </div>

      <div className="relative h-[520px] flex-1">
        <MapArt />
      </div>
    </div>
  );
}

export function FornoMock({ slide = 0 }: { slide?: number }) {
  const s = ((slide % 4) + 4) % 4;
  const active = s === 1 ? "Menu" : s === 2 ? "Our Story" : s === 3 ? "Hours & Map" : undefined;
  return (
    <div className="relative h-[800px] w-[1280px] overflow-hidden" style={{ backgroundColor: CREAM_BG }}>
      <Header active={active} />
      {s === 0 && <HomeSlide />}
      {s === 1 && <MenuSlide />}
      {s === 2 && <StorySlide />}
      {s === 3 && <HoursSlide />}
    </div>
  );
}


