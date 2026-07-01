// REFINEMENTS (2024-06):
// 1. Hero: Editorial composition, max-w-3xl, whitespace, large heading, tight line, eyebrow label.
// 2. Women's/Men's Inspiration: Asymmetrical editorial image grids (large first image).
// 3. Color Palette: More vertical spacing, larger swatches, cleaner rhythm, narrow intro.
// 4. Rhythm: Increased spacing between sections, refined heading/section spacing, consistent vertical padding.
// leilani & gerson wedding style guide page
"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, type Variants } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Feather,
  Gift,
  Heart,
  Star,
  Sun,
  Moon,
} from "lucide-react";

const REGISTRY_URL = "https://example.com";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "dress-code", label: "Dress Code" },
  { id: "palette", label: "Color Palette" },
  { id: "women", label: "Women's Inspiration" },
  { id: "men", label: "Men's Inspiration" },
  { id: "avoid", label: "Kindly Avoid" },
  { id: "registry", label: "Registry" },
  { id: "faq", label: "FAQ" },
];

const COLOR_PALETTE = {
  women: [
    {
      title: "Soft Greens",
      description: "Inspired by Mediterranean olive groves.",
      colors: [
        { name: "Olive", hex: "#6F7552" },
        { name: "Forest Green", hex: "#3F5B3A" },
        { name: "Deep Forest", hex: "#2F4A32" },
        { name: "Juniper", hex: "#67745F" },
        { name: "Eucalyptus", hex: "#7C8C79" },
      ],
    },
    {
      title: "Soft Earth Neutrals",
      description: "Warm earthy neutrals that stay well away from ivory-inspired tones.",
      colors: [
        { name: "Taupe", hex: "#9B8B80" },
        { name: "Stone Taupe", hex: "#8E8175" },
        { name: "Terracotta", hex: "#B2643C" },
        { name: "Mustard", hex: "#B38A2E" },
        { name: "Clay", hex: "#A06F54" },
      ],
    },
    {
      title: "Earth Browns",
      description: "Rich, understated luxury.",
      colors: [
        { name: "Camel", hex: "#B38B5E" },
        { name: "Caramel", hex: "#A97142" },
        { name: "Hazelnut", hex: "#8B6848" },
        { name: "Walnut", hex: "#6A4F3B" },
        { name: "Chestnut", hex: "#8A5A44" },
      ],
    },
    {
      title: "Editorial Accents",
      description: "Muted statement colors.",
      colors: [
        { name: "Muted Teal", hex: "#5F7D78" },
        { name: "Agave", hex: "#7B9589" },
        { name: "Merlot", hex: "#6A2E3B" },
        { name: "Burgundy", hex: "#6E2735" },
        { name: "Dusty Plum", hex: "#7C6878" },
      ],
    },
  ],

  men: [
    {
      title: "Tailored Greens",
      description: "Relaxed Mediterranean suiting.",
      colors: [
        { name: "Olive", hex: "#6F7552" },
        { name: "Sage", hex: "#8D9A7A" },
        { name: "Laurel", hex: "#7D8A6A" },
        { name: "Juniper", hex: "#67745F" },
        { name: "Sea Pine", hex: "#5B6E63" },
      ],
    },
    {
      title: "Classic Neutrals",
      description: "Tailoring foundations.",
      colors: [
        { name: "Mushroom", hex: "#8B7B70" },
        { name: "Taupe", hex: "#9B8B80" },
        { name: "Warm Sand", hex: "#C2B39C" },
        { name: "Driftwood", hex: "#A78F76" },
        { name: "Smoke", hex: "#9A9690" },
      ],
    },
    {
      title: "Rich Browns",
      description: "Perfect for suits and separates.",
      colors: [
        { name: "Mocha", hex: "#7A5E4B" },
        { name: "Chestnut", hex: "#8A5A44" },
        { name: "Coffee", hex: "#6B4A34" },
        { name: "Walnut", hex: "#6A4F3B" },
        { name: "Espresso", hex: "#3D2C24" },
      ],
    },
    {
      title: "Accent Colors",
      description: "For shirts, ties, and accessories.",
      colors: [
        { name: "Muted Teal", hex: "#5F7D78" },
        { name: "Agave", hex: "#7B9589" },
        { name: "Merlot", hex: "#6A2E3B" },
      ],
    },
  ],
};

const WOMEN_IMAGES = [
  {
    src: "https://www.lulus.com/images/product/xlarge/12143701_2519291.jpg",
    alt: "Olive satin evening dress",
  
  },
  {
    src: "https://images.urbndata.com/is/image/Anthropologie/92420991_037_b?$redesign-zoom-5x$",
    alt: "Forest green formal dress",
  
  },
  {
    src: "https://di2ponv0v5otw.cloudfront.net/posts/2026/06/11/6a2b823221b801448853f2ec/l_wp_6a2b823221b801448853f2ed.webp",
    alt: "Terracotta satin gown",
   
  },
  {
    src: "https://cdn-1.azazie.com/upimg/h65/bf/11/b555f3e57a09a27ab828d68cbb62bf11.jpg.webp",
    alt: "Warm earth-tone gown",
    caption: "Warm Earth Tones",
  },
];
const MEN_IMAGES = [
  {
    src: "https://images.quince.com/463JyEAR8hsXW6iLUEGQwr/4623682ad0a7b226791c18f1b0412a34/M-JKT-46-BAYOLI-01_EDITED.jpg?w=200&q=50&h=250&fm=webp&reqOrigin=website-ssr",
    alt: "Olive linen suit",
    caption: "Olive Tailoring",
  },
  {
    src: "https://image.josbank.com/is/image/JosBank/3BN6_16_JOSEPH_A_BANK_TAN_MAIN?imPolicy=pdp2",
    alt: "Camel tailored suit",
    caption: "Camel Suit",
  },
  {
    src: "https://parkavenuegents.com/cdn/shop/files/s2_2274d790-ad3b-4223-bdc7-883b92fb8645.jpg?v=1774069950&width=1080",
    alt: "Stone Mediterranean tailoring",
    caption: "Stone Separates",
  },
];

const WOMEN_LIST = [
  "Elegant, modest silhouettes",
  "Satin or crepe midi and maxi dresses",
  "Soft draping with refined tailoring",
  "Olive, forest green, terracotta, mustard, taupe, camel and warm earth tones",
  "Tasteful necklines and graceful sleeves",
  "Minimal jewelry with refined heels or sandals",
];
const MEN_LIST = [
  "Relaxed linen suits",
  "Suit separates in earthy tones",
  "Olive, cocoa, mushroom, taupe, mocha, walnut",
  "Open-collar or crisp dress shirts",
  "Leather loafers or refined dress shoes",
  "Mediterranean-inspired tailoring",
];
const AVOID_LIST = [
  "Anything close to White",
  "Ivory",
  "Cream",
  "Champagne",
  "Solid Black",
  "Emerald Green",
  "Bright Jewel Tones",
  "Neon Colors",
  "Loud Prints",
  "Athletic Wear",
  "Distressed Denim",
  "Graphic Tees",
  "Baseball Caps",
  "Casual Sneakers",
  "Overly Revealing Attire",
];
const REGISTRY_LIST = [
  {
    icon: <Gift className="w-6 h-6 text-mutedgold" aria-hidden="true" />,
    title: "Our Registry",
    description:
      "Your presence is the greatest gift. If you wish, a registry is available.",
    url: REGISTRY_URL,
  },
];
const FAQ_LIST = [
  {
    question: "Can I wear earthy dark colors?",
    answer:
      "Yes. Rich shades like cocoa, espresso, olive, taupe and mushroom are encouraged. Please avoid solid black attire.",
  },
  {
    question: "Can I wear a hat?",
    answer:
      "We kindly ask guests to avoid hats so the overall aesthetic remains timeless and cohesive.",
  },
  {
    question: "Is there a dress code for accessories?",
    answer:
      "Subtle, minimalist accessories in warm metallics or natural textures complement the dress code best.",
  },
  {
    question: "Can I bring a plus one?",
    answer:
      "Please refer to your invitation or contact us directly if unsure.",
  },
];

// Grain texture as inline style
const grainTexture = {
  backgroundImage:
    "radial-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.025) 1px, transparent 1px)",
  backgroundPosition: "0 0, 5px 5px",
  backgroundSize: "10px 10px",
};


// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.13, duration: 0.6, ease: "easeOut" },
  }),
};
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.25,
    },
  },
};

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [selectedPalette, setSelectedPalette] = useState<"women" | "men">("women");
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({});
  const { scrollYProgress } = useScroll();

  // Scroll spy for nav highlight
  useEffect(() => {
    function onScroll() {
      const scrollPos = window.scrollY + window.innerHeight / 4;
      let current = "hero";
      for (const item of NAV_ITEMS) {
        const el = sectionsRef.current[item.id];
        if (el && el.offsetTop <= scrollPos) current = item.id;
      }
      setActiveSection(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll for nav
  function handleNavClick(id: string) {
    setMenuOpen(false);
    const el = sectionsRef.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 origin-left h-1 bg-olive z-[9999]"
        aria-hidden="true"
      />
      {/* Floating Glass Navigation */}
      <nav
        aria-label="Primary"
        className="fixed top-6 right-6 z-50 flex flex-col items-end"
        style={grainTexture}
      >
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-full bg-stone/80 shadow-lg ring-1 ring-espresso/10 p-2 hover:bg-olive hover:text-stone transition-colors focus:outline-none focus:ring-2 focus:ring-olive"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-3 flex flex-col gap-2 bg-stone/90 backdrop-blur-lg rounded-2xl shadow-xl px-4 py-3 ring-1 ring-espresso/10"
              role="menu"
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    className={`block w-full text-left px-3 py-1.5 rounded-full font-medium text-base transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-olive ${
                      activeSection === item.id
                        ? "bg-olive text-stone"
                        : "hover:bg-olive/80 hover:text-stone text-espresso"
                    }`}
                    onClick={() => handleNavClick(item.id)}
                    role="menuitem"
                    aria-current={activeSection === item.id ? "page" : undefined}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
      <main
        className="relative bg-stone text-espresso font-serif min-h-screen"
        style={grainTexture}
      >
        {/* Hero Section */}
        <section
          id="hero"
         ref={(el) => {

  sectionsRef.current["hero"] = el;

}}
          className="relative min-h-[70vh] flex flex-col justify-center items-center bg-gradient-to-b from-stone via-stone/60 to-stone overflow-hidden py-24 sm:py-32"
          aria-label="Hero"
        >
          <motion.div
            className="z-10 max-w-3xl mx-auto px-6 text-left md:text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="mb-6"
            >
              <span className="block text-xs md:text-sm uppercase tracking-[0.35em] text-mutedgold font-semibold mb-2 md:mb-3 letter-spacing-wide"
                style={{ letterSpacing: "0.35em" }}
              >
                WEDDING STYLE GUIDE
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-7xl lg:text-[6rem] font-extralight tracking-tight leading-[0.95] drop-shadow-lg mb-4"
            >
              <span className="block text-olive font-serif">Leilani &amp; Gerson</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-2 max-w-xl mx-0 md:mx-auto text-lg sm:text-2xl font-light text-cocoa/90 leading-tight"
            >
              Wedding Guest Guide<br />
              <span className="text-base block mt-2 max-w-md mx-0 md:mx-auto leading-snug">
                An editorial guide inspired by timeless Mediterranean luxury and understated elegance.
              </span>
            </motion.p>
            <div className="mt-14 flex flex-wrap justify-start md:justify-center gap-4">
              <button
                className="px-8 py-3 rounded-full bg-olive text-stone font-semibold shadow-lg ring-1 ring-olive transition-colors hover:bg-olive/80 focus:outline-none focus:ring-2 focus:ring-olive"
                onClick={() => handleNavClick('dress-code')}
              >
                View Dress Code
              </button>
              <button
                className="px-8 py-3 rounded-full bg-transparent border border-espresso text-espresso font-semibold shadow-lg ring-1 ring-espresso/10 transition-colors hover:bg-espresso hover:text-stone focus:outline-none focus:ring-2 focus:ring-olive"
                onClick={() => handleNavClick('registry')}
              >
                View Registry
              </button>
            </div>
          </motion.div>
        </section>
        {/* Dress Code */}
        <section
          id="dress-code"
          ref={(el) => {
  sectionsRef.current["dress-code"] = el;
}}
          className="max-w-4xl mx-auto px-6 py-20 sm:py-28"
          aria-labelledby="dress-code-title"
        >
          <motion.h2
            id="dress-code-title"
            className="text-3xl font-light tracking-wide mb-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Dress Code
          </motion.h2>
          <motion.p
            className="max-w-2xl mx-auto text-lg font-light text-cocoa text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            Cocktail to Semi-Formal. We invite our guests to embrace refined Mediterranean elegance through modest silhouettes, luxurious fabrics, and rich earthy tones. To preserve the atmosphere we've envisioned, we kindly ask guests to avoid white-inspired shades, black, bright or neon colors, and instead embrace muted earth tones inspired by Mediterranean landscapes.
          </motion.p>
        </section>
        {/* Color Palette */}
        <section
          id="palette"
          ref={(el) => {
  sectionsRef.current["palette"] = el;
}}
          className="bg-stone/40 py-24 px-6"
          aria-labelledby="palette-title"
        >
          <motion.div
            className="max-w-7xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              id="palette-title"
              className="text-3xl font-light mb-14 text-center"
              variants={fadeInUp}
            >
              Color Palette
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto mb-14 text-center text-cocoa font-light"
              variants={fadeInUp}
            >
              Think olive groves, weathered stone, Mediterranean villas, warm clay, aged wood, and coastal landscapes. Explore curated palettes for women and men featuring refined greens, earthy neutrals, warm browns, and muted accents chosen to complement the celebration.
            </motion.p>
            <div className="flex justify-center mb-14">
              <div className="inline-flex rounded-full border border-espresso/10 bg-white/40 p-1">
                <button
                  onClick={() => setSelectedPalette("women")}
                  className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all ${selectedPalette === "women" ? "bg-olive text-stone" : "text-espresso"}`}
                >
                  Women
                </button>
                <button
                  onClick={() => setSelectedPalette("men")}
                  className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all ${selectedPalette === "men" ? "bg-olive text-stone" : "text-espresso"}`}
                >
                  Men
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPalette}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-24"
              >
                {COLOR_PALETTE[selectedPalette].map((group) => (
                  <div key={group.title}>
                    <div className="max-w-md mb-12">
                      <h3 className="text-3xl tracking-wide font-light mb-2">{group.title}</h3>
                      <p className="text-cocoa/80 font-light leading-8 max-w-sm">{group.description}</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-14">
                      {group.colors.map((color) => (
                        <motion.div key={color.name} whileHover={{ y: -6, scale: 1.02 }} className="flex flex-col items-start">
                          <div className="h-44 w-full rounded-2xl shadow-xl ring-1 ring-espresso/10 mb-5 transition-transform duration-500" style={{ backgroundColor: color.hex }} />
                          <span className="text-lg font-light tracking-[0.08em]">{color.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </section>
        {/* Women's Inspiration */}
        <section
          id="women"
          ref={(el) => {
            sectionsRef.current["women"] = el;
          }}
          className="max-w-6xl mx-auto px-6 py-24"
          aria-labelledby="women-title"
        >
          <motion.h2
            id="women-title"
            className="text-3xl font-light mb-14 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Women's Inspiration
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.ul
              className="space-y-3 text-lg font-light"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {WOMEN_LIST.map((item, i) => (
                <motion.li
                  key={`women-list-${i}`}
                  variants={fadeInUp}
                  custom={i}
                  className="flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-mutedgold" aria-hidden="true" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
            {/* Editorial Asymmetrical Image Grid */}
            <motion.div
              className="grid grid-cols-2 grid-rows-2 gap-6 md:gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {/* Large image left, two stacked right on desktop */}
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="col-span-2 md:col-span-1 md:row-span-2 rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={WOMEN_IMAGES[0].alt}
              >
                <Image
                  src={WOMEN_IMAGES[0].src}
                  alt={WOMEN_IMAGES[0].alt}
                  width={480}
                  height={720}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {WOMEN_IMAGES[0].caption}
                </span>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                custom={1}
                className="rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={WOMEN_IMAGES[1].alt}
              >
                <Image
                  src={WOMEN_IMAGES[1].src}
                  alt={WOMEN_IMAGES[1].alt}
                  width={400}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {WOMEN_IMAGES[1].caption}
                </span>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                custom={2}
                className="rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={WOMEN_IMAGES[2].alt}
              >
                <Image
                  src={WOMEN_IMAGES[2].src}
                  alt={WOMEN_IMAGES[2].alt}
                  width={400}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {WOMEN_IMAGES[2].caption}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>
        {/* Men's Inspiration */}
        <section
          id="men"
          ref={(el) => {
            sectionsRef.current["men"] = el;
          }}
          className="max-w-6xl mx-auto px-6 py-24"
          aria-labelledby="men-title"
        >
          <motion.h2
            id="men-title"
            className="text-3xl font-light mb-14 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Men's Inspiration
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.ul
              className="space-y-3 text-lg font-light"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {MEN_LIST.map((item, i) => (
                <motion.li
                  key={`men-list-${i}`}
                  variants={fadeInUp}
                  custom={i}
                  className="flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-mutedgold" aria-hidden="true" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
            {/* Editorial Asymmetrical Image Grid */}
            <motion.div
              className="grid grid-cols-2 grid-rows-2 gap-6 md:gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {/* Large image left, two stacked right on desktop */}
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="col-span-2 md:col-span-1 md:row-span-2 rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={MEN_IMAGES[0].alt}
              >
                <Image
                  src={MEN_IMAGES[0].src}
                  alt={MEN_IMAGES[0].alt}
                  width={480}
                  height={720}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {MEN_IMAGES[0].caption}
                </span>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                custom={1}
                className="rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={MEN_IMAGES[1].alt}
              >
                <Image
                  src={MEN_IMAGES[1].src}
                  alt={MEN_IMAGES[1].alt}
                  width={400}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {MEN_IMAGES[1].caption}
                </span>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                custom={2}
                className="rounded-xl overflow-hidden shadow-lg group relative"
                style={{ aspectRatio: "2/3" }}
                tabIndex={0}
                aria-label={MEN_IMAGES[2].alt}
              >
                <Image
                  src={MEN_IMAGES[2].src}
                  alt={MEN_IMAGES[2].alt}
                  width={400}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-[#E7DED1]/90 text-espresso text-sm tracking-wide uppercase px-2 py-1 rounded shadow font-light">
                  {MEN_IMAGES[2].caption}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>
        {/* Kindly Avoid */}
        <section
          id="avoid"
          ref={(el) => {
            sectionsRef.current["avoid"] = el;
          }}
          className="bg-stone/80 py-20 px-6"
          aria-labelledby="avoid-title"
        >
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              id="avoid-title"
              className="text-3xl font-light mb-10 text-center"
              variants={fadeInUp}
            >
              Kindly Avoid
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto mb-8 text-center text-cocoa/90 font-light"
              variants={fadeInUp}
            >
              To help create the warm, timeless atmosphere we've envisioned, we warmly welcome Mediterranean earth tones including terracotta, burnt orange, rust, clay, mustard, olive, forest green, rich browns, and other muted natural hues. We simply ask guests to avoid white-inspired shades, solid black attire, highly saturated jewel tones, neon colors, and styles that distract from the overall aesthetic.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
              {[
                { label: "Whites & Ivory", colors: ["#FFFFFF", "#F8F5EC", "#FFF4DE", "#E8DDD0"] },
                { label: "Solid Black", colors: ["#1F1F1F"] },
                { label: "Emerald Green", colors: ["#0F8B5F"] },
                { label: "Bright Jewel Tones", colors: ["#C2185B", "#2563EB", "#7C3AED"] },
                { label: "Neon Colors", colors: ["#39FF14", "#00E5FF", "#FF00FF", "#F9FF00"] },
              ].map((group) => (
                <div
                  key={group.label}
                  className="rounded-3xl border border-espresso/10 bg-white/25 backdrop-blur-xl p-7"
                >
                  <div className="flex gap-2 flex-wrap justify-center mb-4">
                    {group.colors.map((color) => (
                      <span
                        key={color}
                        className="w-12 h-12 rounded-full ring-1 ring-espresso/10 shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs uppercase tracking-[0.2em] text-cocoa font-medium">
                    {group.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="max-w-3xl mx-auto mb-10 rounded-3xl border border-espresso/10 bg-white/30 backdrop-blur-xl p-6 text-center">
              <p className="text-cocoa font-light leading-8">
                Warm Mediterranean shades such as terracotta, burnt orange, rust, clay, mustard, olive, forest green, deep forest, juniper, eucalyptus, camel, caramel, walnut, chestnut, taupe, muted teal, agave, burgundy, and merlot are warmly encouraged. We kindly ask guests to avoid anything close to white, ivory, cream, champagne, solid black attire, emerald green, bright jewel tones, neon colors, and loud prints.
              </p>
            </div>
            <motion.ul
              className="max-w-2xl mx-auto list-disc list-inside text-lg font-light space-y-2"
              aria-label="What not to wear"
            >
              {AVOID_LIST.map((item, i) => (
                <motion.li key={`avoid-${i}`} variants={fadeInUp} custom={i}>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </section>
        {/* Registry */}
        <section
          id="registry"
          ref={(el) => {
            sectionsRef.current["registry"] = el;
          }}
          className="bg-stone/40 py-20 px-6"
          aria-labelledby="registry-title"
        >
          <motion.div
            className="surface-card max-w-xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              id="registry-title"
              className="text-3xl font-light mb-8"
              variants={fadeInUp}
            >
              Registry
            </motion.h2>
            {REGISTRY_LIST.map((item, i) => (
              <motion.div
                key={`registry-${i}`}
                className="flex flex-col items-center gap-4 surface-card rounded-xl shadow-lg p-8"
                variants={fadeInUp}
                custom={i}
              >
                <div>{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-cocoa font-light mb-4">{item.description}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-olive px-6 py-2 text-stone font-semibold shadow ring-1 ring-olive transition-colors hover:bg-olive/80 hover:text-stone focus:outline-none focus:ring-2 focus:ring-olive"
                >
                  View Registry <Gift className="w-4 h-4" aria-hidden="true" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </section>
        {/* FAQ */}
        <section
          id="faq"
          ref={(el) => {
            sectionsRef.current["faq"] = el;
          }}
          className="surface-card overflow-hidden max-w-4xl mx-auto px-6 py-20"
          aria-labelledby="faq-title"
        >
          <motion.h2
            id="faq-title"
            className="text-3xl font-light mb-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            FAQ
          </motion.h2>
          <dl className="space-y-6" role="list">
            {FAQ_LIST.map((faq, i) => {
              const isOpen = faqOpen === i;
              return (
                <motion.div
                  key={`faq-${i}`}
                  className="border border-espresso/10 rounded-xl shadow bg-stone/80"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <dt>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-desc-${i}`}
                      id={`faq-btn-${i}`}
                      onClick={() => setFaqOpen(isOpen ? null : i)}
                      className="flex items-center justify-between w-full p-5 text-left font-semibold text-espresso text-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-olive"
                    >
                      {faq.question}
                      <span className="ml-4">
                        {isOpen ? (
                          <ChevronUp aria-hidden="true" className="w-5 h-5 text-olive" />
                        ) : (
                          <ChevronDown aria-hidden="true" className="w-5 h-5 text-olive" />
                        )}
                      </span>
                    </button>
                  </dt>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.dd
                        key="content"
                        id={`faq-desc-${i}`}
                        aria-labelledby={`faq-btn-${i}`}
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { opacity: 1, height: "auto" },
                          collapsed: { opacity: 0, height: 0 },
                        }}
                        transition={{ duration: 0.32, ease: "easeInOut" }}
                        className="px-5 pb-5 text-cocoa font-light overflow-hidden"
                      >
                        <p>{faq.answer}</p>
                      </motion.dd>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </dl>
        </section>
        {/* Thank You / Back to Top */}
        <section
          className="bg-taupe/15 py-24 px-6 flex flex-col items-center text-center relative"
          aria-label="Thank you"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl mx-auto"
          >
            <Sun className="mx-auto mb-6 w-12 h-12 text-olive" aria-hidden="true" />
            <h2 className="text-4xl font-light mb-4">
              Thank You for Celebrating with Us
            </h2>
            <p className="text-lg font-light text-cocoa mb-8">
              Thank you for celebrating with us. We can't wait to share this unforgettable day surrounded by the people we love most.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-olive px-8 py-3 text-stone font-semibold shadow-lg ring-1 ring-olive transition-colors focus:outline-none focus:ring-2 focus:ring-olive"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
            >
              Back to Top <Moon className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </section>
      </main>
    </>
  );
}
