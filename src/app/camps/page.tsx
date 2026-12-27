"use client";
import { useState } from "react";

const upcomingEvents = [
  {
    title: "Eastern Cape Rural Mission Camp",
    location: "Libode / Cofimvaba Region",
    date: "Upcoming Holiday Session",
    focus: "Door-to-door visitation, evening evangelistic meetings, and children's VBS.",
  },
  {
    title: "Monthly Prayer & Fasting",
    location: "Online & Local Prayer Cells",
    date: "First Weekend of Every Month",
    focus: "Interceding for unentered territories, mission workers, and revival.",
  },
  {
    title: "Youth High Sabbath Rally",
    location: "Eastern Cape Host Church",
    date: "Quarterly",
    focus: "Mission testimonies, baptisms, music, and missionary training workshops.",
  },
];

export default function CampsPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="border-l-4 border-gold-500 pl-6 mb-12">
        <p className="text-sm font-bold uppercase tracking-wider text-turquoise-600">
          Go Into All The World
        </p>
        <h1 className="text-4xl font-extrabold text-turquoise-900 mt-1">
          Events & Mission Camps
        </h1>
      </div>

      {/* Event Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {upcomingEvents.map((ev) => (
          <div
            key={ev.title}
            className="p-6 rounded-2xl border border-turquoise-100 bg-white shadow-sm"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-gold-100 text-gold-600 text-xs font-bold mb-3">
              {ev.date}
            </span>
            <h3 className="text-lg font-bold text-turquoise-900">{ev.title}</h3>
            <p className="text-xs font-semibold text-turquoise-600 mt-1 mb-3">📍 {ev.location}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{ev.focus}</p>
          </div>
        ))}
      </div>

      {/* Volunteer Registration Form */}
      <div className="max-w-2xl mx-auto bg-turquoise-50 border border-turquoise-100 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-turquoise-900 mb-2">Register as a Missionary</h2>
        <p className="text-sm text-slate-600 mb-6">
          Sign up to join our next Mission Camp or Medical Missionary team.
        </p>

        {submitted ? (
          <div className="p-4 rounded-xl bg-white border border-gold-500 text-turquoise-900 font-medium">
            Thank you! Your mission camp interest has been recorded. Our coordinator will reach out
            via WhatsApp/phone soon.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-lg border border-turquoise-200 bg-white text-sm"
              />
              <input
                required
                type="tel"
                placeholder="WhatsApp / Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-turquoise-200 bg-white text-sm"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Home Church & Conference"
                className="w-full px-4 py-3 rounded-lg border border-turquoise-200 bg-white text-sm"
              />
              <select className="w-full px-4 py-3 rounded-lg border border-turquoise-200 bg-white text-sm">
                <option value="evangelism">Literature & Bible Work</option>
                <option value="medical">Medical Missionary / Health Expo</option>
                <option value="children">Children&apos;s Ministry</option>
                <option value="logistics">Logistics & Media</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-turquoise-600 hover:bg-turquoise-700 text-white font-bold transition"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
