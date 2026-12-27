import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-turquoise-900 via-turquoise-700 to-turquoise-600 text-white py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-gold-400 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-6">
            Matthew 28:19–20 • Revelation 14:6–12
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Laboring in the <span className="text-gold-400">New Fields</span> of the Eastern Cape
          </h1>
          <p className="text-lg md:text-xl text-turquoise-50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Mobilizing young people for rural evangelism, medical missionary outreach, and
            community health restoration across South Africa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/camps"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-white font-bold shadow-lg transition"
            >
              Join Next Mission Camp
            </Link>
            <Link
              href="/about"
              className="px-8 py-3.5 rounded-full bg-white text-turquoise-900 hover:bg-turquoise-50 font-bold transition"
            >
              Our Mission & Vision
            </Link>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-turquoise-900">How We Serve</h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Mission Camps",
              desc: "Intensive rural evangelism campaigns in towns like Libode and Cofimvaba—door-to-door Bible studies, tent meetings, and youth mobilization.",
              link: "/camps",
              cta: "Explore Camps →",
            },
            {
              title: "Medical Missionary Outreach",
              desc: "Free community health expos, lifestyle medicine education, hypertension & diabetes screenings, and natural remedies training.",
              link: "/health",
              cta: "Health Ministry →",
            },
            {
              title: "Spiritual Revival & Media",
              desc: "Monthly prayer & fasting, High Sabbaths, and livestreamed sermons equipping believers for Christ's soon return.",
              link: "/media",
              cta: "Watch Sermons →",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 rounded-2xl bg-white border border-turquoise-100 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-1 bg-gold-500 mb-4" />
                <h3 className="text-xl font-bold text-turquoise-900 mb-3">{pillar.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{pillar.desc}</p>
              </div>
              <Link
                href={pillar.link}
                className="text-sm font-bold text-turquoise-600 hover:text-gold-600 transition"
              >
                {pillar.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
