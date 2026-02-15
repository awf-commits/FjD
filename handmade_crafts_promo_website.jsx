import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Badge,
} from "@/components/ui/badge";
import {
  ShoppingBag,
  Sparkles,
  Leaf,
  Truck,
  Star,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Search,
  ArrowRight,
  Heart,
} from "lucide-react";

/**
 * Single-page promo website for a handmade crafts business.
 * - Replace placeholder text, images, and links in CONFIG below.
 * - Contact form uses mailto by default (no backend required).
 */

const CONFIG = {
  brand: {
    name: "FjD's handmade crafts",
    tagline: "Handmade, customized, and made to gift.",
    shortAbout:
      "FjD’s handmade crafts offers customized jewelry, scented soy candles, artisan soap, personalized paper goods, upcycled decor, and functional ceramics — made in small batches with thoughtful materials and plenty of personal touches.",
    location: "Dubai, UAE",
    email: "hello@yourcraftstudio.com",
    phone: "+971 50 000 0000",
    instagramHandle: "@_a3dhz",
    instagramUrl: "https://www.instagram.com/_a3dhz/",
  },
  hero: {
    headline: "Handmade crafts — customized, cozy, and uniquely yours",
    subheadline:
      "Customized jewelry, scented soy candles, artisan soap, personalized paper goods, upcycled decor, and functional ceramics — made in small batches and finished by hand.",
    primaryCta: { label: "Shop collections", href: "#collections" },
    secondaryCta: { label: "Custom order", href: "#custom" },
    // Add your own image URLs here. Use square/landscape images for best results.
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524594154908-edd665f5d91d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1519710887728-1c0c5c10d1e9?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  featuredBadges: [
    { icon: Sparkles, title: "Customized", desc: "Made for you." },
    { icon: Leaf, title: "Thoughtful + upcycled", desc: "Low-waste options." },
    { icon: Truck, title: "Gift-ready", desc: "Beautifully packed." },
  ],
  collections: [
    {
      name: "Customized Jewelry",
      tag: "Personalized",
      items: [
        {
          title: "Name Necklace",
          price: "Message for price",
          desc: "Custom names, initials, and finishes.",
          img: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Charm Bracelet",
          price: "Message for price",
          desc: "Build your story with meaningful charms.",
          img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Birthstone Earrings",
          price: "Message for price",
          desc: "A subtle pop of color — made to order.",
          img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
    {
      name: "Scented Soy Candles",
      tag: "Cozy",
      items: [
        {
          title: "Signature Jar Candle",
          price: "Message for price",
          desc: "Clean-burning soy wax with curated scents.",
          img: "https://images.unsplash.com/photo-1600907054108-5f1604a7fda2?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Travel Tin Candle",
          price: "Message for price",
          desc: "Perfect for gifting or small spaces.",
          img: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Custom Label Gift Set",
          price: "Message for price",
          desc: "Add names, dates, or a short message.",
          img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
    {
      name: "Artisan Soap",
      tag: "Small-batch",
      items: [
        {
          title: "Botanical Bars",
          price: "Message for price",
          desc: "Handmade bars with gentle, skin-loving ingredients.",
          img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Oat & Honey Bar",
          price: "Message for price",
          desc: "A comforting option for sensitive skin.",
          img: "https://images.unsplash.com/photo-1607006483916-57f2a3a3aad0?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Soap Gift Box",
          price: "Message for price",
          desc: "Mix-and-match scents for a ready-to-gift set.",
          img: "https://images.unsplash.com/photo-1615485500834-0f3dd0a6e2f3?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
    {
      name: "Personalized Paper Goods",
      tag: "Giftable",
      items: [
        {
          title: "Greeting Cards",
          price: "Message for price",
          desc: "Hand-finished designs for any occasion.",
          img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Event Stationery",
          price: "Message for price",
          desc: "Invites, place cards, menus, and more.",
          img: "https://images.unsplash.com/photo-1521133573892-e44906baee46?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Gift Tags & Stickers",
          price: "Message for price",
          desc: "Personalized finishing touches.",
          img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
    {
      name: "Upcycled Decor",
      tag: "Eco",
      items: [
        {
          title: "Upcycled Vases",
          price: "Message for price",
          desc: "Refreshed pieces with a new story.",
          img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Reclaimed Trays",
          price: "Message for price",
          desc: "Functional decor made from rescued materials.",
          img: "https://images.unsplash.com/photo-1582582621959-48d27397dcf0?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Small Shelf Accents",
          price: "Message for price",
          desc: "Little pieces that warm up a space.",
          img: "https://images.unsplash.com/photo-1542834369-f10ebf06d3cb?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
    {
      name: "Functional Ceramics",
      tag: "Hand-thrown",
      items: [
        {
          title: "Mugs",
          price: "Message for price",
          desc: "Comfortable handles, everyday durability.",
          img: "https://images.unsplash.com/photo-1524594154908-edd665f5d91d?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Planters",
          price: "Message for price",
          desc: "Clean silhouettes for your favorite greens.",
          img: "https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&w=1600&q=80",
        },
        {
          title: "Trinket Dishes",
          price: "Message for price",
          desc: "Perfect for rings, keys, and small treasures.",
          img: "https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?auto=format&fit=crop&w=1600&q=80",
        },
      ],
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1524594154908-edd665f5d91d?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1600&q=80",
  ],
  testimonials: [
    {
      name: "Aisha",
      quote:
        "The packaging was beautiful and the quality is even better in person. You can tell it’s handmade with care.",
      rating: 5,
    },
    {
      name: "Khalid",
      quote:
        "Fast delivery and the custom details were perfect. This made a great gift.",
      rating: 5,
    },
    {
      name: "Maya",
      quote:
        "I asked for a custom color palette and it came out exactly how I imagined — thank you!",
      rating: 5,
    },
  ],
  faqs: [
    {
      q: "Do you take custom orders?",
      a: "Yes — share your idea, preferred colors, and timeline. I’ll confirm availability and send options.",
    },
    {
      q: "How long does it take?",
      a: "Most pieces ship in 2–5 business days. Custom work may take 5–10 business days depending on complexity.",
    },
    {
      q: "Do you offer gift wrapping?",
      a: "Yes. Most orders are gift-ready, and premium wrapping is available for an additional fee.",
    },
  ],
};

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

function Stars({ rating = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={classNames(
            "h-4 w-4",
            i < rating ? "fill-current" : "opacity-30"
          )}
        />
      ))}
    </div>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="font-medium">{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {desc}
        </p>
      ) : null}
    </div>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      {children}
    </a>
  );
}

export default function HandmadeCraftsWebsite() {
  const [query, setQuery] = useState("");
  const [activeCollection, setActiveCollection] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const allItems = useMemo(() => {
    const flat = CONFIG.collections.flatMap((c) =>
      c.items.map((it) => ({ ...it, collection: c.name, tag: c.tag }))
    );
    return flat;
  }, []);

  const collectionsList = useMemo(() => {
    const names = CONFIG.collections.map((c) => c.name);
    return ["All", ...names];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((it) => {
      const matchesCollection =
        activeCollection === "All" || it.collection === activeCollection;
      const matchesQuery =
        !q ||
        it.title.toLowerCase().includes(q) ||
        it.desc.toLowerCase().includes(q) ||
        it.collection.toLowerCase().includes(q);
      return matchesCollection && matchesQuery;
    });
  }, [allItems, query, activeCollection]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Custom order inquiry — ${CONFIG.brand.name}`);
    const body = encodeURIComponent(
      `Hi ${CONFIG.brand.name},\n\nI’m interested in a custom order.\n\n• What I want:\n• Colors/materials:\n• Quantity/size:\n• When I need it by:\n• Delivery city:\n\nThanks!`
    );
    return `mailto:${CONFIG.brand.email}?subject=${subject}&body=${body}`;
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl border grid place-items-center shadow-sm">
              <Heart className="h-4.5 w-4.5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{CONFIG.brand.name}</div>
              <div className="text-[11px] text-muted-foreground">
                {CONFIG.brand.tagline}
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="#collections">Collections</NavLink>
            <NavLink href="#gallery">Gallery</NavLink>
            <NavLink href="#reviews">Reviews</NavLink>
            <NavLink href="#custom">Custom</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="secondary" className="hidden sm:inline-flex">
              <a href={CONFIG.brand.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram className="mr-2 h-4 w-4" />
                {CONFIG.brand.instagramHandle}
              </a>
            </Button>
            <Button asChild>
              <a href="#collections">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Shop
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl opacity-40 bg-muted" />
            <div className="absolute top-40 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-muted" />
            <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full blur-3xl opacity-30 bg-muted" />
          </div>

          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-medium">Small-batch • Gift-ready • Handmade</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl"
                >
                  {CONFIG.hero.headline}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {CONFIG.hero.subheadline}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="mt-7 flex flex-col gap-3 sm:flex-row"
                >
                  <Button asChild size="lg">
                    <a href={CONFIG.hero.primaryCta.href}>
                      {CONFIG.hero.primaryCta.label}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href={CONFIG.hero.secondaryCta.href}>{CONFIG.hero.secondaryCta.label}</a>
                  </Button>
                </motion.div>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {CONFIG.featuredBadges.map((b) => (
                    <Card key={b.title} className="rounded-2xl">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="h-9 w-9 rounded-2xl border grid place-items-center shadow-sm">
                            <b.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold">{b.title}</div>
                            <div className="text-xs text-muted-foreground">{b.desc}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-3">
                  {CONFIG.hero.images.map((src, idx) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55, delay: 0.08 * idx }}
                      className={classNames(
                        "relative overflow-hidden rounded-3xl border shadow-sm",
                        idx === 0 ? "col-span-12 h-56 sm:h-72" : "col-span-6 h-44 sm:h-56"
                      )}
                    >
                      <img
                        src={src}
                        alt="Handmade craft preview"
                        className="h-full w-full object-cover"
                        loading={idx === 0 ? "eager" : "lazy"}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionTitle
                  eyebrow="About"
                  title="A small studio with big attention to detail"
                  desc={CONFIG.brand.shortAbout}
                />
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2">
                  <Badge variant="secondary">Made by hand</Badge>
                  <Badge variant="secondary">Small batches</Badge>
                  <Badge variant="secondary">Gift-ready packaging</Badge>
                  <Badge variant="secondary">Local delivery</Badge>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Card className="rounded-3xl">
                  <CardHeader>
                    <CardTitle>What you can expect</CardTitle>
                    <CardDescription>
                      Clear timelines, careful finishing, and friendly communication.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm font-semibold">Quality materials</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Pieces are built to last — with finishes that feel premium.
                      </p>
                    </div>
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm font-semibold">Personal touches</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Names, dates, messages — customize without the hassle.
                      </p>
                    </div>
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm font-semibold">Gift-ready</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Most orders arrive packed beautifully, ready to give.
                      </p>
                    </div>
                    <div className="rounded-2xl border p-4">
                      <div className="text-sm font-semibold">Fast delivery</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Local drop-offs and courier options available.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Collections */}
        <section id="collections" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <SectionTitle
              eyebrow="Collections"
              title="Browse what’s available"
              desc="Pick a collection or search for something specific. Prices shown are starting prices."
            />

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {collectionsList.map((name) => (
                  <Button
                    key={name}
                    variant={name === activeCollection ? "default" : "secondary"}
                    className="rounded-2xl"
                    onClick={() => setActiveCollection(name)}
                  >
                    {name}
                  </Button>
                ))}
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search items…"
                  className="pl-9 rounded-2xl"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((it) => (
                <Card key={`${it.collection}-${it.title}`} className="overflow-hidden rounded-3xl">
                  <div className="relative h-44">
                    <img
                      src={it.img}
                      alt={it.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <Badge className="rounded-full">{it.collection}</Badge>
                      <Badge variant="secondary" className="rounded-full">
                        {it.tag}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-base font-semibold leading-tight">
                          {it.title}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
                      </div>
                      <div className="text-sm font-semibold whitespace-nowrap">{it.price}</div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button asChild className="rounded-2xl flex-1">
                        <a href={mailtoHref}>Order</a>
                      </Button>
                      <Button
                        variant="secondary"
                        className="rounded-2xl"
                        onClick={() => {
                          const text = `${it.title} (${it.collection})`;
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(text).catch(() => {});
                          }
                        }}
                        title="Copy item name"
                      >
                        Copy
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredItems.length === 0 ? (
              <div className="mt-10 text-center text-sm text-muted-foreground">
                No matches — try a different search.
              </div>
            ) : null}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <SectionTitle
              eyebrow="Gallery"
              title="A peek at recent work"
              desc="Swap these photos for your own — this grid is designed for Instagram-style images."
            />

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CONFIG.gallery.map((src, idx) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: Math.min(0.18, idx * 0.03) }}
                  className="relative overflow-hidden rounded-3xl border shadow-sm"
                >
                  <img
                    src={src}
                    alt="Craft gallery"
                    className="h-56 w-full object-cover"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Button asChild variant="secondary" size="lg" className="rounded-2xl">
                <a href={CONFIG.brand.instagramUrl} target="_blank" rel="noreferrer">
                  <Instagram className="mr-2 h-4 w-4" />
                  See more on Instagram
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <SectionTitle
              eyebrow="Reviews"
              title="Loved by customers"
              desc="Replace these with real reviews once you have them."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CONFIG.testimonials.map((t) => (
                <Card key={t.name} className="rounded-3xl">
                  <CardHeader>
                    <CardTitle className="text-base">{t.name}</CardTitle>
                    <CardDescription>
                      <Stars rating={t.rating} />
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">“{t.quote}”</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 mx-auto max-w-3xl">
              <Card className="rounded-3xl">
                <CardHeader>
                  <CardTitle>Join the list</CardTitle>
                  <CardDescription>
                    New drops, seasonal pieces, and occasional discounts. No spam.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    className="flex flex-col gap-3 sm:flex-row"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newsletterEmail.trim()) return;
                      // Placeholder: wire this to your email tool (Mailchimp, Brevo, etc.)
                      alert("Thanks! You’re on the list (demo).");
                      setNewsletterEmail("");
                    }}
                  >
                    <Input
                      className="rounded-2xl"
                      placeholder="Email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      type="email"
                      required
                    />
                    <Button className="rounded-2xl" type="submit">
                      Subscribe
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Custom Orders */}
        <section id="custom" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <SectionTitle
              eyebrow="Custom"
              title="Have something special in mind?"
              desc="Tell me what you want, and I’ll reply with options, pricing, and a timeline."
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <Card className="rounded-3xl lg:col-span-5">
                <CardHeader>
                  <CardTitle>Custom order checklist</CardTitle>
                  <CardDescription>Send these details for the fastest quote.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="rounded-2xl border p-4">
                    <div className="font-semibold text-foreground">1) What is it?</div>
                    <div className="mt-1">Type of item, size, quantity.</div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="font-semibold text-foreground">2) Style & colors</div>
                    <div className="mt-1">Palette, theme, any reference photos.</div>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <div className="font-semibold text-foreground">3) Deadline</div>
                    <div className="mt-1">When you need it by and delivery city.</div>
                  </div>
                  <Button asChild className="w-full rounded-2xl">
                    <a href={mailtoHref}>
                      Email for a custom quote <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="rounded-3xl lg:col-span-7">
                <CardHeader>
                  <CardTitle>FAQs</CardTitle>
                  <CardDescription>Quick answers to common questions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {CONFIG.faqs.map((f) => (
                    <details
                      key={f.q}
                      className="group rounded-2xl border p-4 open:bg-muted/30"
                    >
                      <summary className="cursor-pointer list-none font-semibold flex items-center justify-between">
                        <span>{f.q}</span>
                        <span className="text-muted-foreground group-open:rotate-180 transition-transform">
                          ▾
                        </span>
                      </summary>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <SectionTitle
              eyebrow="Contact"
              title="Let’s make something beautiful"
              desc="Use the form below (mailto) or reach out via Instagram." 
            />

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <Card className="rounded-3xl lg:col-span-5">
                <CardHeader>
                  <CardTitle>Details</CardTitle>
                  <CardDescription>Tap to contact.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <a
                    className="flex items-center gap-3 rounded-2xl border p-4 hover:bg-muted/30 transition-colors"
                    href={`mailto:${CONFIG.brand.email}`}
                  >
                    <div className="h-10 w-10 rounded-2xl border grid place-items-center shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-muted-foreground">{CONFIG.brand.email}</div>
                    </div>
                  </a>
                  <a
                    className="flex items-center gap-3 rounded-2xl border p-4 hover:bg-muted/30 transition-colors"
                    href={`tel:${CONFIG.brand.phone.replace(/\s/g, "")}`}
                  >
                    <div className="h-10 w-10 rounded-2xl border grid place-items-center shadow-sm">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="text-muted-foreground">{CONFIG.brand.phone}</div>
                    </div>
                  </a>
                  <a
                    className="flex items-center gap-3 rounded-2xl border p-4 hover:bg-muted/30 transition-colors"
                    href={CONFIG.brand.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="h-10 w-10 rounded-2xl border grid place-items-center shadow-sm">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold">Instagram</div>
                      <div className="text-muted-foreground">{CONFIG.brand.instagramHandle}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-2xl border p-4">
                    <div className="h-10 w-10 rounded-2xl border grid place-items-center shadow-sm">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold">Location</div>
                      <div className="text-muted-foreground">{CONFIG.brand.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl lg:col-span-7">
                <CardHeader>
                  <CardTitle>Message</CardTitle>
                  <CardDescription>
                    This sends an email from your device (no backend needed).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold">{CONFIG.brand.name}</div>
                <div className="text-xs text-muted-foreground">{CONFIG.brand.tagline}</div>
              </div>
              <div className="flex flex-wrap gap-4">
                <NavLink href="#collections">Collections</NavLink>
                <NavLink href="#gallery">Gallery</NavLink>
                <NavLink href="#custom">Custom</NavLink>
                <NavLink href="#contact">Contact</NavLink>
              </div>
            </div>
            <div className="mt-6 text-xs text-muted-foreground">
              © {new Date().getFullYear()} {CONFIG.brand.name}. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const href = useMemo(() => {
    const subject = encodeURIComponent(`Message from ${name || "a customer"}`);
    const body = encodeURIComponent(
      `Name: ${name || ""}\nEmail: ${email || ""}\n\n${message || ""}`
    );
    return `mailto:${CONFIG.brand.email}?subject=${subject}&body=${body}`;
  }, [name, email, message]);

  return (
    <form
      className="grid gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        // Open mail client.
        window.location.href = href;
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor="name">
            Name
          </label>
          <Input
            id="name"
            className="rounded-2xl"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <Input
            id="email"
            className="rounded-2xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            type="email"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium" htmlFor="message">
          Message
        </label>
        <Textarea
          id="message"
          className="rounded-2xl min-h-[120px]"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me what you’re looking for (item type, colors, quantity, deadline)…"
          required
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-muted-foreground">
          Tip: Add your real email/phone in <span className="font-medium">CONFIG</span>.
        </div>
        <Button className="rounded-2xl" type="submit">
          Send message
        </Button>
      </div>
    </form>
  );
}
