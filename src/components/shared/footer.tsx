import Link from "next/link";
import { Terminal, Heart } from "lucide-react";
import { SOCIALS, EVENT_CONFIG } from "@/lib/event-config";

const iconMap: Record<string, string> = {
  Instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM8.5 6.5v11l9-5.5z",
  Twitter: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  Github: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 3.341 1.088 4.155.832.091-.647.349-1.088.635-1.338-2.665-.305-5.466-1.335-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.407 3-.413 1.02.006 2.04.146 3 .413 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-6.896 5.922.358.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.937 0 .267.178.577.687.479C19.895 20.18 22 16.425 22 12.017 22 6.484 17.523 2 12 2",
  MessageCircle: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.85 8.85 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.85 8.85 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z",
};

function SocialIcon({ icon }: { icon: string }) {
  const d = iconMap[icon];
  if (!d) return null;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d={d} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-card/30 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 font-heading font-bold text-lg">
              <Terminal className="h-5 w-5 text-primary" />
              Cipher<span className="text-primary">_</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-sm leading-relaxed">
              {EVENT_CONFIG.instituteShort}&apos;s premier cybersecurity competition.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-sm font-semibold">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              {["/", "/register", "/dashboard"].map((href) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {href === "/" ? "Home" : href === "/register" ? "Register" : "Dashboard"}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-sm font-semibold">Social</h3>
            <div className="mt-3 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <SocialIcon icon={s.icon} />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {EVENT_CONFIG.instituteShort}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 inline" /> by Cipher Team
          </p>
        </div>
      </div>
    </footer>
  );
}
