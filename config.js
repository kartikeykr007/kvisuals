/* ==========================================================================
   KVISUALS PORTFOLIO — SETTINGS
   This is the ONLY file you need to edit to update your website.
   Change the text between the quotes, save, and refresh the page.
   ========================================================================== */

window.SITE = {

  /* ---------- Look & feel ---------- */
  theme: {
    mode: "dark",                 // "dark" or "light"
    accent: "#E8B04B",            // main highlight colour (any hex colour)
    headingFont: "Playfair Display", // "Playfair Display", "Space Grotesk", "Syne" or "Archivo"
    headingSize: "medium",        // "small", "medium" or "large"
    workColumns: "auto",          // "auto", 2 or 3 — projects per row on big screens
    scrollEffects: true,          // fade/slide-in animations while scrolling (true or false)
    loadingScreen: true           // the "Loading KVisuals" screen when the site opens (true or false)
  },

  /* ---------- Turn sections on (true) or off (false) ---------- */
  sections: {
    showreel: true,
    work: true,
    services: true,
    about: true,
    toolkit: true,
    contact: true
  },

  /* ---------- Your details ---------- */
  brand: "KVisuals",
  name: "Kartikey Kumar",
  role: "Videographer & editor",
  location: "India",
  availability: "Available for projects",
  logo: "assets/logo.webp",
  heroPhoto: "assets/hero-photo.webp",   // your cut-out photo on the right of the top section. Leave "" to hide it

  /* Headline: the part inside "highlight" is shown in your accent colour */
  headline: {
    before: "I shoot and cut stories that ",
    highlight: "hold attention",
    after: " to the last frame."
  },
  intro: "Event films, brand shoots, campus stories and social content — filmed on location and edited with rhythm, clean colour and sound that lands.",

  /* ---------- Showreel (the big video at the top) ---------- */
  showreel: {
    video: "assets/videos/showreel.mp4",
    poster: "assets/posters/showreel.webp",
    label: "Chess Championship · Event film · 0:18"
  },

  /* ---------- Selected work ----------
     To ADD a project: copy one { ... } block, paste it, and change the details.
     To REMOVE a project: delete its { ... } block.
     The order here is the order on the page.
     "video" can also be a YouTube or Vimeo link, e.g. "https://youtu.be/abc123"  */
  projects: [
    { title: "ElevenLabs",         tag: "Brand event",  details: "Event highlight · 0:16",    video: "assets/videos/elevenlabs.mp4",             poster: "assets/posters/elevenlabs.webp" },
    { title: "RNTU Bhopal",        tag: "Campus film",  details: "Campus highlight · 0:18",   video: "assets/videos/rntu-bhopal.mp4",            poster: "assets/posters/rntu-bhopal.webp" },
    { title: "Hacktoberfest 2026", tag: "Tech event",   details: "RICR · Event recap · 0:22", video: "assets/videos/hacktoberfest-2026-ricr.mp4", poster: "assets/posters/hacktoberfest-2026-ricr.webp" },
    { title: "UpGrad School of Technology", tag: "Campus session", details: "TIT · Event recap · 0:18", video: "assets/videos/upgrad.mp4",                 poster: "assets/posters/upgrad.webp" },
    { title: "SAP Hackfest 2026",  tag: "Hackathon",    details: "Event recap · 0:18",        video: "assets/videos/sap-hackfest-2026.mp4",      poster: "assets/posters/sap-hackfest-2026.webp" },
    { title: "Hacktoberfest 2026", tag: "Tech event",   details: "CWS · Event recap · 0:26",  video: "assets/videos/hacktoberfest-2026-cws.mp4",  poster: "assets/posters/hacktoberfest-2026-cws.webp" }
  ],

  /* ---------- What I do ---------- */
  services: [
    { title: "Shooting & cinematography", text: "On-location filming for events, brands and campuses, planned around the story you want to tell." },
    { title: "Editing & story",           text: "From raw footage to a tight final cut, with pacing built around your message." },
    { title: "Colour grading",            text: "Consistent, cinematic looks that match your brand or the event’s mood." },
    { title: "Sound & motion",            text: "Music edits, clean audio, titles and simple graphics that keep the film moving." }
  ],

  /* ---------- About ---------- */
  about: {
    photo: "assets/portrait.webp",
    paragraphs: [
      "I’m Kartikey Kumar — a developer and visual storyteller passionate about technology, creativity, and innovation. I build digital experiences through code and capture meaningful stories through my creative brand, KVisuals.",
      "Always exploring new ideas, learning new skills, and creating something meaningful."
    ]
  },

  toolkit: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Final Cut Pro", "Audition", "CapCut", "Canva"],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Have footage? Let’s talk",
    email: "kvisuals.work@gmail.com",
    phone: "+91 94311 02940",
    whatsapp: "919431102940"     // country code + number, digits only. Leave "" to hide the button
  },

  /* Social links: add or remove lines. Known icons: instagram, linkedin, youtube, vimeo */
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/___kvisuals/" },
    { name: "LinkedIn",  icon: "linkedin",  url: "https://www.linkedin.com/in/kartikey-kumar007/" }
  ],

  /* Shown in Google results and link previews */
  seo: {
    title: "KVisuals — Videographer & Video Editor | Kartikey Kumar",
    description: "Portfolio of Kartikey Kumar (KVisuals), a videographer and video editor in India: event shoots, brand films, editing, colour grading and sound."
  }
};
