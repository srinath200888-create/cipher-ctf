import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#020617]">
      <div className="text-center space-y-6 max-w-md mx-auto">
        <div className="flex justify-center">
          <div className="relative">
            <div className="text-8xl font-heading font-bold text-gradient">404</div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-heading text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground text-sm">
            The page you&apos;re looking for doesn&apos;t exist or has been moved to a secure location.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Link href="/">
            <Button variant="outline" className="gap-2 border-border/50">
              <ArrowLeft className="h-4 w-4" />
              Return Home
            </Button>
          </Link>
          <Link href="/register">
            <Button className="gap-2">
              <Terminal className="h-4 w-4" />
              Register
            </Button>
          </Link>
        </div>

        <div className="pt-8">
          <p className="font-mono text-xs text-muted-foreground">
            ERROR_CODE: PAGE_NOT_FOUND | STATUS: 404
          </p>
        </div>
      </div>
    </div>
  );
}
