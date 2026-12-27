export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="border-l-4 border-gold-500 pl-6 mb-12">
        <p className="text-sm font-bold uppercase tracking-wider text-turquoise-600">Who We Are</p>
        <h1 className="text-4xl font-extrabold text-turquoise-900 mt-1">Mission & About</h1>
      </div>

      <div className="space-y-8 text-slate-700 leading-relaxed">
        <p className="text-lg">
          <strong>New Fields Ministries</strong> is a dynamic, youth-driven Seventh-day Adventist
          supporting ministry rooted in the Eastern Cape of South Africa. Inspired by the Great
          Commission (Matthew 28:19–20) and the Three Angels&apos; Messages (Revelation 14:6–12), we
          focus on taking the everlasting gospel to unentered and underserved rural communities.
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-10">
          <div className="p-6 rounded-xl bg-turquoise-50 border border-turquoise-100">
            <h2 className="text-xl font-bold text-turquoise-900 mb-2">Our Vision</h2>
            <p className="text-sm text-slate-700">
              To see young people across Southern Africa trained, equipped, and actively engaged in
              holistic evangelism—blending gospel preaching with practical health ministry.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-turquoise-50 border border-turquoise-100">
            <h2 className="text-xl font-bold text-turquoise-900 mb-2">Our Method</h2>
            <p className="text-sm text-slate-700">
              Following Christ&apos;s method alone: mingling with communities, showing sympathy,
              ministering to physical needs through Health Expos, winning confidence, and bidding
              souls to follow Jesus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
