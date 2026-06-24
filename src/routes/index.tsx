import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Flame, MapPin, Phone, Clock, Star, UtensilsCrossed, Car, Bike,
  ChevronLeft, ChevronRight, Instagram, Trash2, Plus,
} from "lucide-react";
import pizzaHero from "@/assets/pizza-hero.jpg";
import pizzaLogo from "@/assets/pizza-logo.jpg";
import mocktail from "@/assets/cranberry-mocktail.jpg";
import storefrontNight from "@/assets/storefront-night.jpg";
import storefrontDay from "@/assets/storefront-day.jpg";
import menuFood from "@/assets/menu-food.jpg";
import menuOpen from "@/assets/menu-open.jpg";
import menuDrinks from "@/assets/menu-drinks.jpg";

const GALLERY_PHOTOS = [
  { src: pizzaHero, alt: "Signature loaded pizza on wooden board" },
  { src: storefrontNight, alt: "Flaming Bites storefront at night" },
  { src: mocktail, alt: "Cranberry mocktail in the café" },
  { src: pizzaLogo, alt: "Pizza with Flaming Bites logo" },
  { src: storefrontDay, alt: "Flaming Bites storefront by day" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flaming Bites Caffeteria — Where Flavour Begins to Sizzle" },
      { name: "description", content: "Fiery street-food-meets-grill café in Masab Tank, Hyderabad. Wood-fired pizza, sizzlers, mocktails and more. Open till 11 pm." },
      { property: "og:title", content: "Flaming Bites Caffeteria — Hyderabad" },
      { property: "og:description", content: "Where Flavour Begins to Sizzle. Wood-fired pizza, sizzlers & mocktails in Masab Tank, Hyderabad." },
      { property: "og:image", content: pizzaHero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: pizzaHero },
    ],
  }),
  component: Index,
});


type Review = { id: string; name: string; stars: number; text: string; isNew?: boolean };

const SEED_REVIEWS: Review[] = [
  { id: "seed-1", name: "Megdad Assairy",    stars: 5, isNew: true,  text: "The pizza was perfectly baked, loaded with fresh toppings, and full of flavor." },
  { id: "seed-2", name: "Syed Abdul Rahman", stars: 5, isNew: true,  text: "Really it's a place where flavour begins to take the yummy bites." },
  { id: "seed-3", name: "Syed Fareed",       stars: 5, isNew: false, text: "Prices were reasonable for the quality offered. Will visit again." },
];

const STORAGE_KEY = "flaming-bites-reviews";

function Embers() {
  const particles = useMemo(
    () => Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 2 + Math.random() * 4,
      dur: 6 + Math.random() * 8,
      delay: -Math.random() * 10,
      drift: (Math.random() - 0.5) * 120,
      hue: Math.random() > 0.5 ? "#ff7a2a" : "#ffb347",
    })),
    []
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ember-particle absolute bottom-0 rounded-full"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.hue,
            boxShadow: `0 0 ${p.size * 3}px ${p.hue}`,
            // @ts-expect-error css vars
            "--dur": `${p.dur}s`,
            "--drift": `${p.drift}px`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function FlameSVG() {
  return (
    <svg viewBox="0 0 200 280" className="flicker absolute inset-0 m-auto h-full w-full opacity-70" aria-hidden>
      <defs>
        <radialGradient id="fg" cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="#ffe28a" stopOpacity="1" />
          <stop offset="35%" stopColor="#ff8a2a" stopOpacity=".95" />
          <stop offset="70%" stopColor="#e23a16" stopOpacity=".7" />
          <stop offset="100%" stopColor="#7a1303" stopOpacity="0" />
        </radialGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <path
        filter="url(#blur)"
        fill="url(#fg)"
        d="M100 270c-55 0-85-40-85-85 0-40 25-55 35-90 5-18 8-40 0-60 30 18 40 45 42 70 8-22 22-38 40-50-6 28 4 48 18 70 14 22 35 38 35 70 0 45-30 75-85 75z"
      />
    </svg>
  );
}

function Smoke() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2">
      {[0, 1.5, 3, 4.5].map((d) => (
        <span
          key={d}
          className="smoke absolute block h-24 w-24 rounded-full bg-white/10 blur-2xl"
          style={{ animationDelay: `${d}s`, left: `${(d - 2) * 20}px` }}
        />
      ))}
    </div>
  );
}

function Index() {
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [r, setR] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", stars: 5, text: "" });

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Review[];
        if (Array.isArray(parsed) && parsed.length) setReviews(parsed);
      }
    } catch {}
  }, []);

  // Persist
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews)); } catch {}
  }, [reviews]);

  const review = reviews[Math.min(r, reviews.length - 1)] ?? SEED_REVIEWS[0];

  const addReview = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim().slice(0, 60);
    const text = form.text.trim().slice(0, 500);
    if (!name || !text) return;
    const newReview: Review = {
      id: `r-${Date.now()}`,
      name,
      stars: Math.min(5, Math.max(1, form.stars)),
      text,
      isNew: true,
    };
    setReviews((prev) => [newReview, ...prev]);
    setR(0);
    setForm({ name: "", stars: 5, text: "" });
    setShowForm(false);
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => {
      const next = prev.filter((rev) => rev.id !== id);
      return next.length ? next : SEED_REVIEWS;
    });
    setR(0);
  };

  return (
    <div className="dark min-h-screen bg-charcoal-grad text-foreground">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-background/60 border-b border-ember/30">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-[color:var(--flame)]" />
            <span className="font-display text-2xl tracking-widest">FLAMING BITES</span>
          </a>
          <div className="hidden gap-8 md:flex">
            {["Menu", "About", "Visit", "Gallery"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm uppercase tracking-widest text-muted-foreground hover:text-[color:var(--flame)] transition">
                {l}
              </a>
            ))}
          </div>
          <a href="#menu" className="btn-ember inline-flex items-center gap-2 rounded-full bg-[color:var(--flame)] px-5 py-2 text-sm font-semibold text-[color:var(--primary-foreground)]">
            <Flame className="h-4 w-4" /> See the Menu
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        <Embers />
        <div className="absolute inset-0 -z-10 heat-shimmer">
          <img src={pizzaHero} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ember bg-card/60 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[color:var(--amber-glow)]">
              <Flame className="h-3.5 w-3.5" /> Hyderabad · Masab Tank
            </div>
            <h1 className="font-display text-6xl leading-[0.9] md:text-8xl lg:text-9xl">
              <span className="text-flame-gradient">FLAMING</span>
              <br />
              <span className="text-flame-gradient">BITES</span>
            </h1>
            <p className="mt-4 text-sm uppercase tracking-[0.4em] text-[color:var(--amber-glow)]">Caffeteria</p>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Where flavour begins to sizzle. <span className="text-[color:var(--flame)]">🔥</span> Wood-fired pizza,
              hand-built sizzlers and smoky mocktails — straight from the embers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJ_U5NcLiXyzsRhOmwJ_LVu7Q"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ember inline-flex items-center gap-2 rounded-full bg-[color:var(--flame)] px-7 py-3 font-semibold text-[color:var(--primary-foreground)]"
              >
                <Star className="h-4 w-4" /> Write your Review
              </a>
              <a href="#visit" className="rounded-full px-5 py-3 text-sm text-muted-foreground hover:text-foreground transition">
                Get Directions →
              </a>
            </div>

            <div className="mt-6 rounded-2xl border-2 border-[color:var(--flame)] bg-[color:var(--flame)]/10 px-5 py-4 text-base font-bold text-foreground shadow-[0_0_20px_rgba(255,120,40,0.25)]">
              <span className="text-[color:var(--amber-glow)]">🔥 Bulk &amp; Party Orders:</span>{" "}
              We happily accept bulk and party orders! Please inform us 1–2 days in advance to ensure timely preparation.
            </div>


            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[color:var(--amber-glow)] text-[color:var(--amber-glow)]" />
                  ))}
                </div>
                <span className="font-semibold">5.0</span>
                <span className="text-muted-foreground">({reviews.length} reviews)</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <span className="text-muted-foreground">₹200–400 / person</span>
              <div className="h-4 w-px bg-border" />
              <span className="flex items-center gap-1.5 text-[color:var(--flame)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[color:var(--flame)]" /> Open · Closes 11 pm
              </span>
            </div>
          </div>

          {/* Real pizza hero */}
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,120,40,0.45),transparent_60%)] blur-2xl" />
            <Smoke />
            <FlameSVG />
            <img
              src={pizzaHero}
              alt="Flaming Bites signature loaded pizza under the logo"
              width={800}
              height={800}
              className="relative z-10 mx-auto h-full w-full rounded-full object-cover glow-ember"
              style={{ clipPath: "circle(48% at 50% 50%)" }}
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative border-t border-ember/30 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--amber-glow)]">About</p>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">Born from the <span className="text-flame-gradient">embers</span>.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              We slow-fire every bite over real wood and coal — the way street-food was meant to be.
              From bubbling cheese pulls to sizzlers that arrive still talking, Flaming Bites is the
              corner of Hyderabad where flavour gets loud.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: UtensilsCrossed, label: "Dine-in" },
              { icon: Car, label: "Drive-through" },
              { icon: Bike, label: "No-contact delivery" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="card-sizzle flex flex-col items-center justify-center rounded-2xl border border-ember/40 bg-card p-6 text-center">
                <Icon className="h-8 w-8 text-[color:var(--flame)]" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU — real menu photos only */}
      <section id="menu" className="relative border-t border-ember/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--amber-glow)]">Menu</p>
              <h2 className="mt-3 font-display text-5xl md:text-6xl">The full <span className="text-flame-gradient">card</span></h2>
            </div>
            <p className="max-w-sm text-muted-foreground">Straight from the café — every bite, every sip, every price.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { src: menuFood, label: "Food — Appetizers, Wraps, Burgers, Pizzas, Sandwiches & Salads" },
              { src: menuDrinks, label: "Drinks — Ice Coffees, Hot Coffees, Thickshakes, Mocktails & Shakes" },
            ].map((m) => (
              <div key={m.label} className="card-sizzle overflow-hidden rounded-3xl border border-ember/40 glow-ember">
                <div className="flex items-center justify-between gap-4 border-b border-ember/30 bg-card/60 px-6 py-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--amber-glow)]">{m.label}</p>
                  <Flame className="h-5 w-5 text-[color:var(--flame)] flicker" />
                </div>
                <img src={m.src} alt={m.label} loading="lazy" className="w-full object-cover" />
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* VISIT */}
      <section id="visit" className="relative border-t border-ember/30 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--amber-glow)]">Find us</p>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">Come <span className="text-flame-gradient">closer</span> to the fire.</h2>

            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-[color:var(--flame)]" />
                <p className="text-lg">Shop No 10, 4-771/82, beside Alfa Sweets,<br />Ahmed Nagar, Masab Tank,<br />Hyderabad, Telangana 500028</p>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-6 w-6 shrink-0 text-[color:var(--flame)]" />
                <a href="tel:09100023551" className="text-lg hover:text-[color:var(--flame)]">091000 23551</a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-[color:var(--flame)]" />
                <p className="text-lg"><span className="text-[color:var(--flame)] font-semibold">Open now</span> · Closes 11 pm</p>
              </li>
            </ul>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Flaming+Bites+Caffeteria+Masab+Tank+Hyderabad"
              target="_blank" rel="noreferrer"
              className="btn-ember mt-10 inline-flex items-center gap-2 rounded-full bg-[color:var(--flame)] px-7 py-3 font-semibold text-[color:var(--primary-foreground)]"
            >
              <MapPin className="h-4 w-4" /> Get Directions
            </a>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-ember/40 glow-ember">
            <iframe
              title="Flaming Bites map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7614.319939509851!2d78.4441001!3d17.404109!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97b8704d4efd%3A0xb4bbd5f227b0e984!2sFLAMING%20BITES%20CAFFETERIA!5e0!3m2!1sen!2sin!4v1782041756279!5m2!1sen!2sin"
              className="h-full min-h-[400px] w-full grayscale-[20%] contrast-110"
              style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(0.6)" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>


      {/* GALLERY — real café photos */}
      <section id="gallery" className="relative border-t border-ember/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--amber-glow)]">Gallery</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl">Caught in the <span className="text-flame-gradient">flame</span></h2>
          <p className="mt-3 max-w-xl text-muted-foreground">Real shots from Flaming Bites — the storefront, the bar, the bites.</p>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:auto-rows-[220px]">
            {GALLERY_PHOTOS.map((p, i) => (
              <div key={i} className={`card-sizzle overflow-hidden rounded-xl border border-ember/30 ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
                <img src={p.src} alt={p.alt} loading="lazy"
                     className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="relative border-t border-ember/30 bg-charcoal-grad py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="h-6 w-6 text-[color:var(--flame)]" />
              <span className="font-display text-2xl tracking-widest">FLAMING BITES</span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[color:var(--amber-glow)]">Caffeteria</p>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">Where flavour begins to sizzle. Hyderabad's grill-meets-street-food café.</p>
          </div>
          <div className="text-sm">
            <p className="mb-4 font-display text-lg tracking-widest text-[color:var(--amber-glow)]">CONTACT</p>
            <p className="text-muted-foreground">Masab Tank, Hyderabad</p>
            <a href="tel:09100023551" className="block mt-1 hover:text-[color:var(--flame)]">091000 23551</a>
            <p className="mt-1 text-muted-foreground">Open till 11 pm</p>
          </div>
          <div>
            <p className="mb-4 font-display text-lg tracking-widest text-[color:var(--amber-glow)]">FOLLOW THE SMOKE</p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/flamingbite?igsh=MW9iMDd0dXMxM2w5dA==", label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={label} className="rounded-full border border-ember/40 p-2.5 hover:bg-[color:var(--flame)] hover:text-[color:var(--primary-foreground)] transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-12 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
          © {new Date().getFullYear()} Flaming Bites Caffeteria · Hyderabad
        </p>
      </footer>
    </div>
  );
}
