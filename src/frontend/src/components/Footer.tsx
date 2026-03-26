import { Leaf, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">Futurewave</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              A clean energy decision platform helping Nigerians find the right
              energy solution.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wide text-primary-foreground/50">
              Company
            </h4>
            <ul className="space-y-2">
              {["About Us", "How It Works", "Our Providers", "Blog"].map(
                (link) => (
                  <li key={link}>
                    <span className="text-sm text-primary-foreground/70">
                      {link}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wide text-primary-foreground/50">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@futurewave.ng"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  hello@futurewave.ng
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/2348000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  data-ocid="footer.link"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/40">
          <span>
            &copy; {year} Futurewave Energy Solutions. All rights reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-foreground/70 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
