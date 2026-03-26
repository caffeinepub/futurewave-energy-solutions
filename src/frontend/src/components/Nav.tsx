import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

interface NavProps {
  onCTA: () => void;
}

export default function Nav({ onCTA }: NavProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground text-lg tracking-tight">
            Futurewave
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            data-ocid="nav.link"
          >
            Log in
          </button>
          <Button
            onClick={onCTA}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-sm font-semibold px-5"
            data-ocid="nav.primary_button"
          >
            Get Recommendation
          </Button>
        </div>
      </div>
    </header>
  );
}
