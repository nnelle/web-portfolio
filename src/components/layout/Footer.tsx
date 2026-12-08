import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="section-divider">
      <div className="container-custom flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        {/* Copyright */}
        <p className="text-xs leading-6 text-muted">
          © {new Date().getFullYear()} Developer Portfolio.
          All rights reserved.
        </p>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted">
          <a
            href="#home"
            className="transition-colors hover:text-primary"
          >
            Back to top ↑
          </a>

          <a
            href="https://github.com/nnelle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}