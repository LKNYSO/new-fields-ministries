import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-turquoise-900 text-white border-t-4 border-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">New Fields Ministries</h3>
          <p className="text-turquoise-100 text-sm leading-relaxed">
            A youth-led Seventh-day Adventist supporting ministry proclaiming the Three
            Angels&apos; Messages across unentered territories in the Eastern Cape.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-turquoise-100">
            <li><Link href="/about" className="hover:text-white">Mission & About</Link></li>
            <li><Link href="/camps" className="hover:text-white">Mission Camps & Events</Link></li>
            <li><Link href="/health" className="hover:text-white">Health & Medical Outreach</Link></li>
            <li><Link href="/media" className="hover:text-white">Media & Sermons</Link></li>
            <li><Link href="/donate" className="hover:text-white">Donations & Partnering</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-3">
            Connect With Us
          </h4>
          <ul className="space-y-2 text-sm text-turquoise-100">
            <li>Phone / WhatsApp: +27 81 383 8598</li>
            <li>Web: newfields.co.za</li>
            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-gold-400"
              >
                Facebook Page
              </a>{" "}
              •{" "}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-gold-400"
              >
                Instagram (@newfieldsministry)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-turquoise-700 py-4 text-center text-xs text-turquoise-100">
        © {new Date().getFullYear()} New Fields Ministries. All rights reserved.
      </div>
    </footer>
  );
}