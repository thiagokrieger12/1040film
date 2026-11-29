import Link from "next/link";

function InstagramIcon() {
  return (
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
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <h3>1040 Film Hub</h3>
          <p>
            Connecting cinematic stories, strategic partnerships, and
            Gospel-centered campaigns for unreached and least-reached peoples.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="instagram-link"
          >
            <InstagramIcon />
          </a>
        </div>

        {/* Locations */}
        <div className="footer-col">
          <h4>Locations</h4>
          <ul>
            <li>Dallas</li>
            <li>Cairo</li>
            <li>S&atilde;o Paulo</li>
            <li>Natal</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="mailto:info@1040film.com">info@1040film.com</a>
            </li>
            <li>
              <Link href="/#">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span>&copy; 2026 1040 Film Hub. All rights reserved.</span>
        <div>
          <Link href="/#">Privacy Policy</Link>
          <Link href="/#">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
}
