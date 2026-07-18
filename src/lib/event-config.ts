import type { Category, FAQItem, TimelineEvent, Rule, Coordinator } from "./types/cipher";

export const EVENT_CONFIG = {
  name: "Cipher CTF '26",
  shortName: "Cipher CTF",
  tagline: "Think Like an Attacker. Solve Like a Champion.",
  subTagline: "Capture The Flag",
  description:
    "Sathyabama Institute of Science and Technology presents Cipher CTF '26 — a premier cybersecurity competition designed to challenge and inspire the next generation of security professionals.",
  date: "23 July 2026",
  startTime: "09:30",
  endTime: "11:30",
  venue: "Web 3.0 Lab",
  organizer: "School of Computing",
  institute: "Sathyabama Institute of Science and Technology",
  instituteShort: "Sathyabama IST",
  instituteAddress:
    "Jeppiaar Nagar, Rajiv Gandhi Salai, Chennai — 600119, Tamil Nadu, India",
  email: "cipher@sathyabama.ac.in",
  phone: "+91 98765 43210",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.040865379144!2d80.221999!3d12.892119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b5c5a5a5a5a%3A0x5a5a5a5a5a5a5a5a!2sSathyabama+Institute+of+Science+and+Technology!5e0!3m2!1sen!2sin!4v1690000000000",
  registrationStatus: "open" as "open" | "closed" | "full",
  maxTeamSize: 4,
  regPrefix: "CTF2026",
} as const;

export const CHALLENGE_CATEGORIES: Category[] = [
  {
    id: "web",
    title: "Web Exploitation",
    description:
      "Probe, exploit, and secure web applications. Find hidden flags buried in code, cookies, headers, and unintended endpoints.",
    icon: "Globe",
    difficulty: "Easy to Hard",
  },
  {
    id: "crypto",
    title: "Cryptography",
    description:
      "Decrypt the undecipherable. Break classical and modern ciphers, analyze RSA weaknesses, and crack encrypted messages.",
    icon: "Key",
    difficulty: "Moderate to Hard",
  },
  {
    id: "rev",
    title: "Reverse Engineering",
    description:
      "Disassemble binaries, decompile executables, trace execution flow, and uncover hidden logic buried deep inside compiled code.",
    icon: "Code2",
    difficulty: "Hard",
  },
  {
    id: "forensics",
    title: "Digital Forensics",
    description:
      "Recover deleted files, analyze memory dumps, dissect network traces, and piece together digital evidence from the crime scene.",
    icon: "Search",
    difficulty: "Easy to Moderate",
  },
  {
    id: "osint",
    title: "OSINT",
    description:
      "Open-source intelligence gathering. Trace the digital footprint of targets using publicly available information from across the web.",
    icon: "Eye",
    difficulty: "Easy to Moderate",
  },
  {
    id: "stegano",
    title: "Steganography",
    description:
      "Uncover secrets hidden in plain sight. Extract messages buried in images, audio files, video frames, and seemingly innocent files.",
    icon: "Image",
    difficulty: "Easy to Hard",
  },
] as const;

export const TIMELINE: TimelineEvent[] = [
  {
    id: "reg-open",
    title: "Registration Opens",
    date: "10 July 2026",
    description: "Assemble your team and register before slots fill up. Solo or squad, make your move.",
    status: "done",
  },
  {
    id: "reg-close",
    title: "Registration Closes",
    date: "21 July 2026",
    description: "Last call. Confirm your team members and prepare for the mission.",
    status: "done",
  },
  {
    id: "event-day",
    title: "Event Day",
    date: "23 July 2026",
    description: "Report at 9:00 AM. The CTF arena opens at 9:30 AM sharp. 2 hours of intense competition.",
    status: "upcoming",
  },
  {
    id: "results",
    title: "Results & Prizes",
    date: "24 July 2026",
    description: "Top teams announced. Certificates issued for all participants.",
    status: "upcoming",
  },
] as const;

export const RULES: Rule[] = [
  {
    id: "id-card",
    text: "Carry your valid college ID card. No ID, no entry.",
  },
  {
    id: "report",
    text: "Report 15 minutes before the event start time at the venue.",
  },
  {
    id: "team-size",
    text: "Maximum 4 members per team. Solo participants are also welcome.",
  },
  {
    id: "fair-play",
    text: "Fair play only. Sharing flags, attacking the infrastructure, or disrupting the event results in immediate disqualification.",
  },
  {
    id: "no-external",
    text: "No external attacks on the competition system. This includes DoS, DDoS, or any form of sabotage.",
  },
  {
    id: "organizer",
    text: "Organizers' decision is final and binding in all matters.",
  },
] as const;

export const FAQ: FAQItem[] = [
  {
    question: "What is Capture The Flag?",
    answer:
      "CTF is a cybersecurity competition where participants solve security-related challenges across categories like web exploitation, cryptography, reverse engineering, forensics, OSINT, and steganography. Each solved challenge reveals a hidden flag worth points.",
  },
  {
    question: "Can beginners participate?",
    answer:
      "Challenges range from beginner-friendly to advanced. No prerequisites required — download enthusiasm and a willingness to learn.",
  },
  {
    question: "Can I participate solo?",
    answer:
      "If you prefer solo mode, you can form a team later by requesting a merge from your dashboard after registration.",
  },
  {
    question: "What should I bring?",
    answer:
      "Your college ID, a fully charged laptop with your preferred tools installed, and a sharp mind. We'll provide the Wi-Fi and challenges.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "Registration is completely free for all Sathyabama students.",
  },
  {
    question: "How are teams scored?",
    answer:
      "Each challenge is worth points based on difficulty. The team with the highest total score wins. In case of a tie, the team that solved the challenges faster takes the lead.",
  },
  {
    question: "What tools do I need?",
    answer:
      "A Linux environment (native or VM) is recommended. Install common CTF tools like Wireshark, Ghidra, Burp Suite, John the Ripper, and Python. We'll share a recommended tool list upon registration.",
  },
] as const;

export const STUDENT_COORDINATORS: Coordinator[] = [
  {
    id: "student-1",
    name: "Mr. Srinath R",
    role: "Student Coordinator",
    department: "B.E Computer Science and Engineering",
    year: "II Year",
    phone: "+91 8072323141",
    email: "srinath200888@gmail.com",
  },
  {
    id: "student-2",
    name: "Mr. Lokeshwaran T",
    role: "Student Coordinator",
    department: "B.E Computer Science and Engineering",
    year: "II Year",
    phone: "+91 7358723982",
    email: "lokeshwaranthirumurugan27@gmail.com",
  },
  {
    id: "student-3",
    name: "Mr. Kavikumar K",
    role: "Student Coordinator",
    department: "B.E Computer Science and Engineering",
    year: "II Year",
    phone: "+91 9384473462",
    email: "",
  },
  {
    id: "student-4",
    name: "Mr. Sujith S",
    role: "Student Coordinator",
    department: "B.E Computer Science and Engineering",
    year: "II Year",
    phone: "+91 9345498714",
    email: "",
  },
] as const;

export const NAV_LINKS = [
  { href: "/#about", label: "Mission" },
  { href: "/#challenges", label: "Challenges" },
  { href: "/#timeline", label: "Timeline" },
  { href: "/#rules", label: "Rules" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const SOCIALS = [
  { name: "Instagram", href: "#", icon: "Instagram" as const },
  { name: "Twitter", href: "#", icon: "Twitter" as const },
  { name: "GitHub", href: "#", icon: "Github" as const },
  { name: "Discord", href: "#", icon: "MessageCircle" as const },
] as const;