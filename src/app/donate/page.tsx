"use client";
import { useState } from "react";

export default function DonatePage() {
  const [copied, setCopied] = useState(false);

  const accountNumber = "62941563951";

  const handleCopy = () => {
    navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const tiers = [
    {
      amount: "R150",
      title: "Sponsor a Bible & Literature Pack",
      desc: "Equips one new believer with study guides and a Bible.",
    },
    {
      amount: "R500",
      title: "Health Expo Supplies",
      desc: "Funds glucometer strips, blood pressure cuffs, and health tracts.",
    },
    {
      amount: "R1,500",
      title: "Sponsor a Youth Missionary",
      desc: "Covers transport, food, and accommodation for one student missionary.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="border-l-4 border-gold-500 pl-6 mb-12">
        <p className="text-sm font-bold uppercase tracking-wider text-turquoise-600">
          Support the Harvest
        </p>
        <h1 className="text-4xl font-extrabold text-turquoise-900 mt-1">
          Donations & Partnering
        </h1>
      </div>

      {/* Sponsorship Tiers */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {tiers.map((tier) => (
          <div
            key={tier.title}
            className="p-6 rounded-2xl border border-turquoise-100 bg-white shadow-sm"
          >
            <div className="text-2xl font-extrabold text-gold-600 mb-2">{tier.amount}</div>
            <h3 className="text-lg font-bold text-turquoise-900 mb-2">{tier.title}</h3>
            <p className="text-sm text-slate-600">{tier.desc}</p>
          </div>
        ))}
      </div>

      {/* EFT Banking Details Card */}
      <div className="p-8 rounded-2xl bg-turquoise-50 border-2 border-gold-500 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-turquoise-900">
            Direct EFT / Bank Deposit
          </h2>
          <span className="px-3 py-1 rounded-full bg-gold-100 text-gold-600 text-xs font-bold uppercase tracking-wide">
            First National Bank (FNB)
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 text-sm text-slate-800">
          <div>
            <p className="text-slate-500 mb-1">Account Name</p>
            <p className="font-bold text-base text-turquoise-900">New Fields Ministry</p>
          </div>

          <div>
            <p className="text-slate-500 mb-1">Bank</p>
            <p className="font-bold text-base text-turquoise-900">FNB (Universal Branch Code: 250655)</p>
          </div>

          <div>
            <p className="text-slate-500 mb-1">Account Number</p>
            <div className="flex items-center gap-3">
              <p className="font-bold text-lg tracking-wider text-turquoise-900">
                {accountNumber}
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1 rounded-md bg-turquoise-600 hover:bg-turquoise-700 text-white text-xs font-semibold transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div>
            <p className="text-slate-500 mb-1">Payment Reference</p>
            <p className="font-bold text-base text-turquoise-900">
              Your Name + Mission / Health
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 mt-8 pt-4 border-t border-turquoise-200">
          Please send proof of payment or partnership inquiries via WhatsApp to{" "}
          <strong className="text-turquoise-900">+27 81 383 8598</strong>.
        </p>
      </div>
    </div>
  );
}
