import { useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Globe,
  Heart,
  House,
  Instagram,
  LayoutGrid,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Smartphone,
  UserRound,
  X,
  ZoomIn,
} from "lucide-react";
import corpseArenaAppOne from "@/assets/corpse-arena-app-1.webp";
import corpseArenaAppTwo from "@/assets/corpse-arena-app-2.webp";
import corpseArenaAppThree from "@/assets/corpse-arena-app-3.webp";
import corpseArenaAppFour from "@/assets/corpse-arena-app-4.webp";
import corpseArenaIcon from "@/assets/corpse-arena-icon.webp";
import corpseArenaPreview from "@/assets/corpse-arena.webp";
import corpseClubPreview from "@/assets/corpse-club.webp";
import cosmopolitanPreview from "@/assets/cosmopolitan.webp";
import ellePreview from "@/assets/elle.webp";
import encodersProPreview from "@/assets/encoders-pro.webp";
import graziaPreview from "@/assets/grazia-jp.webp";
import hiveIcon from "@/assets/hive-icon.webp";
import hiveScreenOne from "@/assets/nearhive-1.webp";
import hiveScreenTwo from "@/assets/nearhive-2.webp";
import hiveScreenThree from "@/assets/nearhive-3.webp";
import modelsRealmPreview from "@/assets/models-realm.webp";
import poolmateIcon from "@/assets/poolmate-icon.webp";
import poolmateScreenOne from "@/assets/bola-1.webp";
import poolmateScreenTwo from "@/assets/bola-2.webp";
import poolmateScreenThree from "@/assets/bola-3.webp";
import uaeCeoPreview from "@/assets/uae-ceo.webp";

const websites = [
  {
    name: "COSMOPOLITAN",
    region: "SWEDEN",
    category: "Digital editorial",
    url: "https://cosmopolitansweden.com/",
    image: cosmopolitanPreview,
  },
  {
    name: "ELLE",
    region: "COLOMBIA",
    category: "Fashion & culture",
    url: "https://elle.com.co/",
    image: ellePreview,
  },
  {
    name: "CORPSE ARENA",
    region: "GLOBAL",
    category: "Gaming & esports",
    url: "https://corpsearena.com/",
    image: corpseArenaPreview,
  },
  {
    name: "GRAZIA",
    region: "JAPAN",
    category: "Fashion editorial",
    url: "https://graziajp.com/",
    image: graziaPreview,
  },
  {
    name: "MODELS REALM",
    region: "GLOBAL",
    category: "Talent & fashion",
    url: "https://modelsrealm.com/",
    image: modelsRealmPreview,
  },
  {
    name: "UAE CEO",
    region: "UNITED ARAB EMIRATES",
    category: "Business & leadership",
    url: "https://uaeceo.com/",
    image: uaeCeoPreview,
  },
  {
    name: "ENCODERSPRO",
    region: "GLOBAL",
    category: "Cybersecurity & AI",
    url: "https://encoderspro.com/",
    image: encodersProPreview,
  },
  {
    name: "CORPSE CLUB",
    region: "GLOBAL",
    category: "Gaming community",
    url: "https://corpse-club.vercel.app/",
    image: corpseClubPreview,
  },
];

const apps = [
  {
    name: "Corpse Arena",
    category: "ESPORTS · COMPANION APP",
    summary:
      "Player stats, competitive arenas, and a closer connection to the game.",
    icon: corpseArenaIcon,
    storeLinks: [
      {
        name: "App Store",
        url: "https://apps.apple.com/sg/app/corpse-arena/id6762157008",
      },
      {
        name: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.corpsearena.app&pcampaignid=web_share",
      },
    ],
    screens: [
      corpseArenaAppOne,
      corpseArenaAppTwo,
      corpseArenaAppThree,
      corpseArenaAppFour,
    ],
  },
  {
    name: "Nearhive",
    category: "FOOD & DRINK · DELIVERY",
    summary:
      "A lively way to discover local favourites and enjoy the food-ordering experience.",
    icon: hiveIcon,
    storeLinks: [
      {
        name: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.deliverybuzz.hive&pcampaignid=web_share",
      },
    ],
    screens: [hiveScreenOne, hiveScreenTwo, hiveScreenThree],
  },
  {
    name: "Bola",
    category: "TRAVEL · COMMUNITY",
    summary:
      "Connect drivers and riders heading in the same direction to share a journey.",
    icon: poolmateIcon,
    storeLinks: [
      {
        name: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.alok.poolmate&pcampaignid=web_share",
      },
    ],
    screens: [poolmateScreenOne, poolmateScreenTwo, poolmateScreenThree],
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Flutter",
  "Node.js",
  "HTML & CSS",
  "GSAP",
  "Tailwind CSS",
  "REST APIs",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alok Dey — Mobile App & Web Developer" },
      {
        name: "description",
        content:
          "Selected digital experiences by Alok Dey. Mobile apps and thoughtful websites, built for the people who use them.",
      },
      {
        property: "og:title",
        content: "Alok Dey — Mobile App & Web Developer",
      },
      {
        property: "og:description",
        content:
          "Selected digital experiences by Alok Dey. Mobile apps and thoughtful websites, built for the people who use them.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const sections = [
  { id: "home", name: "Home", icon: House },
  { id: "about", name: "About", icon: UserRound },
  { id: "work", name: "Websites", icon: LayoutGrid },
  { id: "apps", name: "Mobile apps", icon: Smartphone },
];

const email = "alokkumardey.kxj@gmail.com";
const channels = [
  { name: "Email", icon: Mail, url: "mailto:" + email, text: email },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/itsalok.exe/",
    text: "@itsalok.exe",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    url: "https://wa.me/917086652716",
    text: "WhatsApp",
  },
];

function Flower() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="flower"
      fill="currentColor"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          rx="6.5"
          ry="15"
          cx="32"
          cy="15"
          transform={`rotate(${i * 30} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="20" />
      <g
        fill="none"
        stroke="var(--ink)"
        strokeLinecap="round"
        strokeWidth="3.5"
        transform="rotate(12 32 32)"
      >
        <path d="M26 25v6m12-6v6M21 37q11 14 22-1" />
      </g>
    </svg>
  );
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    );
    function update() {
      const current = blocks
        .filter(
          (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.38,
        )
        .at(-1);
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? "contact"
          : (current?.id ?? "home"),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          setMenu(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setMenu(false);
      }}
    >
      <a
        className="brand"
        href="#home"
        onClick={() => setMenu(false)}
        aria-label="Alok Dey, home"
      >
        <Flower />
      </a>
      <button
        className="toggle"
        aria-label="Toggle navigation"
        aria-expanded={menu}
        aria-controls="sections"
        ref={toggle}
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <nav id="sections" data-open={menu} aria-label="Main navigation">
        {sections.map(({ id, name, icon: Icon }) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setMenu(false)}
          >
            <Icon size={15} aria-hidden="true" />
            {name}
          </a>
        ))}
      </nav>
      <div className="socials">
        {channels.map(({ name, url, icon: Icon }) => (
          <a
            key={name}
            href={url}
            target={url.startsWith("https") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={name}
            title={name}
          >
            <Icon aria-hidden="true" size={16} />
          </a>
        ))}
      </div>
      <a
        className="contact-tab"
        href="#contact"
        onClick={() => setMenu(false)}
        aria-current={active === "contact" ? "location" : undefined}
      >
        <Heart size={15} fill="currentColor" aria-hidden="true" />
        Contact
      </a>
    </header>
  );
}

function Pointer({ children }: { children: string }) {
  return (
    <span className="pointer" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path
          d="M2 2 22 10 13 13 10 22Z"
          fill="currentColor"
          stroke="white"
          strokeWidth="1.2"
        />
      </svg>
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="intro">
        <div className="greeting">
          Hey, my name is
          <svg viewBox="0 0 108 10" aria-hidden="true">
            <path
              d="M2 6Q60 -2 106 4Q69 3 43 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </div>
        <div className="name-frame">
          <h1>Alok Dey</h1>
          <i />
          <i />
          <i />
          <i />
          <Pointer>Web dev</Pointer>
          <Pointer>App dev</Pointer>
        </div>
        <a href="#contact" className="availability">
          <span />
          Available for projects
        </a>
        <p className="statement">
          I build websites <Globe aria-hidden="true" />
          <br />
          and mobile apps. <Flower />
        </p>
        <a className="ink-button" href="#contact">
          <ArrowUpRight size={24} aria-hidden="true" />
          Contact me
        </a>
      </div>
      <a
        href="#work"
        className="sticker computer"
        aria-label="Browse website projects"
      >
        <img src="/desktop.svg" alt="" />
        <svg className="sparks" aria-hidden="true" viewBox="0 0 50 50">
          <path d="M7 29l14 3M17 9l12 14m12-21-1 15" />
        </svg>
      </a>
      <a
        href="#apps"
        className="sticker handheld"
        aria-label="Browse mobile apps"
      >
        <img src="/handheld.svg" alt="" />
        <svg className="sparkles" aria-hidden="true" viewBox="0 0 55 62">
          <path d="M18 1Q19 22 34 23Q19 25 18 45Q16 25 2 23Q16 21 18 1ZM44 36Q45 47 53 48Q45 49 44 60Q43 49 35 48Q43 47 44 36Z" />
        </svg>
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="sheet about">
      <h2 id="about-title">About me</h2>
      <div className="about-body">
        <a className="print" href="#apps">
          <span>
            <img
              loading="lazy"
              src={poolmateScreenTwo}
              alt="Bola ride sharing app"
            />
          </span>
          Bola, on mobile
        </a>
        <div>
          <p className="hand">
            I’m Alok, a developer who loves the little details. I build websites
            and mobile apps, from the first sketch to the last pixel.
          </p>
          <p>
            My work ranges from fashion magazines to esports platforms. On
            mobile, I’ve built tools for checking game stats, ordering dinner
            and sharing rides.
          </p>
          <ul className="skills" aria-label="Tools I use">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <a className="print" href="#work">
          <span>
            <img
              loading="lazy"
              src={corpseClubPreview}
              alt="Corpse Club website"
            />
          </span>
          Corpse Club, on web
        </a>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="sheet work" aria-labelledby="work-title">
      <p className="hand">Selected websites</p>
      <h2 id="work-title">Featured works</h2>
      <div className="web-grid">
        {websites.map((project, i) => (
          <a
            className="project"
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="folder">
              <span>
                ✦ 0{i + 1} &nbsp; {project.region}
              </span>
              <div>
                <img
                  src={project.image}
                  loading="lazy"
                  alt={project.name + " website preview"}
                />
              </div>
            </div>
            <h3>
              {project.name}
              <ArrowUpRight size={21} aria-hidden="true" />
            </h3>
            <p>{project.category}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Apps() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<{ src: string; alt: string }>();
  return (
    <section id="apps" className="sheet apps" aria-labelledby="apps-title">
      <p className="hand">For the small screen</p>
      <h2 id="apps-title">Mobile apps</h2>
      {apps.map((app, i) => (
        <article key={app.name}>
          <span className="tab">✦ Project 0{i + 1}</span>
          <div className="app-details">
            <img className="app-icon" src={app.icon} loading="lazy" alt="" />
            <h3>{app.name}</h3>
            <small>{app.category}</small>
            <p>{app.summary}</p>
            <div className="stores">
              {app.storeLinks.map((store) => (
                <a
                  key={store.url}
                  href={store.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {store.name}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="screens">
            {app.screens.map((src, n) => {
              const alt = app.name + " screenshot " + (n + 1);
              return (
                <button
                  key={src}
                  aria-label={"Enlarge " + alt}
                  onClick={() => {
                    setPreview({ src, alt });
                    viewer.current?.showModal();
                  }}
                >
                  <img src={src} alt={alt} loading="lazy" />
                  <ZoomIn aria-hidden="true" size={22} />
                </button>
              );
            })}
          </div>
        </article>
      ))}
      <dialog
        ref={viewer}
        aria-label="App screenshot"
        onClick={() => viewer.current?.close()}
      >
        <button aria-label="Close preview">
          <X />
        </button>
        {preview && <img src={preview.src} alt={preview.alt} />}
      </dialog>
    </section>
  );
}

function Contact() {
  return (
    <section
      className="sheet contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="smile" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <path d="M33 33v14m34-14v14" strokeWidth="9" strokeLinecap="round" />
          <path d="M18 57Q49 96 82 57" fill="none" strokeWidth="5" />
        </svg>
      </div>
      <h2 id="contact-title">Let’s talk</h2>
      <p className="hand">Got a project in mind? Tell me about it.</p>
      <a
        className="ink-button"
        href={
          "mailto:" + email + "?subject=Project%20inquiry%20for%20Alok%20Dey"
        }
      >
        <ArrowUpRight aria-hidden="true" />
        Email me
      </a>
      <div className="channels">
        {channels.map(({ text, url, icon: Icon }) => (
          <a key={url} href={url}>
            <Icon aria-hidden="true" size={18} />
            {text}
          </a>
        ))}
        <a href="tel:+917086652716">
          <Phone aria-hidden="true" size={18} />
          +91 70866 52716
        </a>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Apps />
        <Contact />
      </main>
      <footer>
        © 2026 Alok Dey
        <a href="#home">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
