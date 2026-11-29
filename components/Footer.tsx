import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div>
            <h3 className="text-white text-lg font-bold mb-3">1040 Film Hub</h3>
            <p className="text-sm leading-relaxed mb-4">
              Connecting cinematic stories, strategic partnerships, and
              Gospel-centered campaigns for unreached and least-reached peoples.
            </p>
            {/* Instagram icon */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/30 hover:border-white hover:text-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>

          {/* Col 2: Locations */}
          <div>
            <h3 className="text-white text-lg font-bold mb-3">Locations</h3>
            <ul className="space-y-1.5 text-sm">
              <li>Dallas</li>
              <li>Cairo</li>
              <li>S&atilde;o Paulo</li>
              <li>Natal</li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-3">Contact</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href="mailto:info@1040film.com"
                  className="hover:text-white transition-colors"
                >
                  info@1040film.com
                </a>
              </li>
              <li>
                <Link href="/#" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <p className="text-sm mb-3">
              &copy; 2026 1040 Film Hub. All rights reserved.
            </p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/#" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-white transition-colors">
                  Cookie Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
