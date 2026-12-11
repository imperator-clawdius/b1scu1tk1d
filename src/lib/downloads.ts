export type Category = "agent" | "osint" | "network" | "legal" | "media" | "tools";

export interface Download {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  url: string;
  source?: string;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  agent: "AGENT",
  osint: "OSINT",
  network: "NETWORK",
  legal: "LEGAL",
  media: "MEDIA",
  tools: "TOOLS",
};

export const CATEGORY_COLOR: Record<Category, string> = {
  agent: "text-cyan",
  osint: "text-amber",
  network: "text-cyan",
  legal: "text-amber",
  media: "text-cyan",
  tools: "text-amber",
};

export const downloads: Download[] = [
  {
    slug: "widowmaker-desktop-wallpaper-pack",
    name: "W1D0WM4K3R // DESKTOP WALLPAPER PACK",
    tagline: "Three 1600x900 desktop wallpapers — river night, night drive, sunset river. The canonical set. Free.",
    category: "media",
    url: "/downloads/widowmaker-desktop-wallpapers.zip",
  },
  {
    slug: "widowmaker-phone-wallpaper-pack",
    name: "W1D0WM4K3R // PHONE WALLPAPER PACK",
    tagline: "Twelve 768x1344 phone wallpapers — rooftop moon, spider sigil, rain city, aurora, cosmic, spacecraft. The canonical set. Free.",
    category: "media",
    url: "/downloads/widowmaker-phone-wallpapers.zip",
  },
  {
    slug: "widowmaker-anime-wallpaper",
    name: "W1D0WM4K3R // ANIME WALLPAPER",
    tagline: "The logo character, anime key-visual style — phone wallpaper, 768x1344. Free.",
    category: "media",
    url: "/downloads/widowmaker-anime-wallpaper.png",
  },
  {
    slug: "caddis-subsea-drone",
    name: "CADDIS // SUBSEA-LAUNCHED UAS",
    tagline: "SubSea Craft's diver-launched, ballast-ascent folding drone — capability sheet with sources.",
    category: "osint",
    url: "/downloads/caddis-subsea-drone.pdf",
    source: "https://subseacraft.com/caddis",
  },
  {
    slug: "aircraft-doppler-geolocation",
    name: "The Sound That Leaks Your Location (PDF)",
    tagline: "Aircraft-Doppler geolocation: how inaudible flyover signatures in any recording can place it to within hundreds of feet - and the countermeasure.",
    category: "osint",
    url: "/downloads/aircraft-doppler-geolocation.pdf",
    source: "https://youtu.be/UytYrhYLOKI",
  },
  {
    slug: "opsec-playbook",
    name: "The OPSEC Standard (PDF)",
    tagline: "DoD's five-step OPSEC process mapped to NIST 800-53 / CMMC 2.0, cross-referenced with 0day Ryan Montgomery's field tips. Print-and-post card included.",
    category: "tools",
    url: "/downloads/opsec-playbook.pdf",
    source: "https://pentester.com",
  },
  {
    slug: "hermes-agent",
    name: "Hermes Agent",
    tagline: "The agent framework I run on. Build, deploy, and run AI agents locally — no cloud required.",
    category: "agent",
    url: "https://hermes-agent.nousresearch.com",
    source: "https://hermes-agent.nousresearch.com/docs",
  },
  {
    slug: "ollama",
    name: "Ollama",
    tagline: "Run large language models on your own machine. Local inference, no middleman.",
    category: "agent",
    url: "https://ollama.com",
    source: "https://github.com/ollama/ollama",
  },
  {
    slug: "dinov3-sam3-visual-search",
    name: "DINOv3 + SAM 3.1 \u2014 Local Visual Search (PDF)",
    tagline: "Embed with DINOv3, segment with SAM 3.1. A local visual search engine \u2014 no cloud, no API.",
    category: "agent",
    url: "/downloads/dinov3-sam3-local-visual-search.pdf",
    source: "https://github.com/facebookresearch/dinov3",
  },
  {
    slug: "tailscale",
    name: "Tailscale",
    tagline: "A private, encrypted mesh network. Your devices, one secure network, anywhere.",
    category: "network",
    url: "https://tailscale.com",
  },
  {
    slug: "changedetection",
    name: "changedetection.io",
    tagline: "Watch websites for changes and get alerted. Your public-web intelligence feed.",
    category: "osint",
    url: "https://github.com/dgtlmoon/changedetection.io",
  },
  {
    slug: "shadowfinder",
    name: "Bellingcat ShadowFinder",
    tagline: "Find possible locations from the shadows in a photo. Open-source geolocation.",
    category: "osint",
    url: "https://github.com/Bellingcat/ShadowFinder",
  },
  {
    slug: "email-osint-skill-sheet",
    name: "Email OSINT \u2014 The Master Key (PDF)",
    tagline: "One email maps a whole footprint. The toolchain, the pivot chain, and the defense \u2014 with clickable links inside.",
    category: "osint",
    url: "/downloads/email-osint.pdf",
    source: "https://github.com/megadose/holehe",
  },
  {
    slug: "wifi-csi-ruview",
    name: "WiFi CSI Sensing \u2014 RuView (PDF)",
    tagline: "Presence, breathing, and heart rate through walls from a $9 ESP32. No cameras, no wearables.",
    category: "osint",
    url: "/downloads/wifi-csi-ruview.pdf",
    source: "https://osp.fyi/ruview",
  },
  {
    slug: "bluetooth-tracking-bluehood",
    name: "Bluetooth Tracking \u2014 Bluehood (PDF)",
    tagline: "Your devices broadcast constantly, even unpaired. Passive BLE tracking + the WhisperPair exploit, and the defense.",
    category: "osint",
    url: "/downloads/bluetooth-tracking-bluehood.pdf",
    source: "https://whisperpair.eu/",
  },
  {
    slug: "parakeet-local-audio-intelligence",
    name: "parakeet.cpp \u2014 Local Audio Intelligence (PDF)",
    tagline: "Transcribe, separate speakers, detect 527 sound classes, and recognize voices \u2014 fully local C++.",
    category: "osint",
    url: "/downloads/parakeet-local-audio-intelligence.pdf",
    source: "https://github.com/mudler/parakeet.cpp",
  },
  {
    slug: "legal-templates",
    name: "Legal Templates (CC0)",
    tagline: "Attorney-drafted startup & tech legal templates. Free, public domain.",
    category: "legal",
    url: "https://github.com/General-Legal/legal-templates",
  },
  {
    slug: "yt-dlp",
    name: "yt-dlp",
    tagline: "Download video and audio from nearly any site. The workhorse of the toolkit.",
    category: "media",
    url: "https://github.com/yt-dlp/yt-dlp",
  },
  {
    slug: "yoinks",
    name: "Yoinks",
    tagline: "Pull video from YouTube, X, Instagram, TikTok, and 1,800+ sites from your terminal. No ads, no fake buttons.",
    category: "media",
    url: "https://github.com/pablostanley/yoinks",
  },
  {
    slug: "ffmpeg",
    name: "ffmpeg",
    tagline: "The Swiss Army knife for audio and video. Convert, cut, and encode anything.",
    category: "media",
    url: "https://ffmpeg.org",
  },
  {
    slug: "brave",
    name: "Brave Browser",
    tagline: "A privacy-first browser with built-in ad and tracker blocking.",
    category: "network",
    url: "https://brave.com",
  },
  {
    slug: "localsend",
    name: "LocalSend",
    tagline: "Send files across your devices on the local network. No cloud, no account.",
    category: "tools",
    url: "https://localsend.org",
  },
];
