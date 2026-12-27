export default function HealthPage() {
  const stations = [
    { name: "Blood Pressure & Hypertension Screening", detail: "Early detection and lifestyle counseling for rural families." },
    { name: "Blood Glucose & Diabetes Checks", detail: "Free testing paired with practical nutrition guidance." },
    { name: "NEWSTART Lifestyle Education", detail: "Teaching the 8 laws of health: Nutrition, Exercise, Water, Sunlight, Temperance, Air, Rest, and Trust in God." },
    { name: "Hydrotherapy & Natural Remedies", detail: "Hands-on demonstrations using simple, accessible home treatments." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="border-l-4 border-gold-500 pl-6 mb-12">
        <p className="text-sm font-bold uppercase tracking-wider text-turquoise-600">
          The Right Arm of the Gospel
        </p>
        <h1 className="text-4xl font-extrabold text-turquoise-900 mt-1">
          Health & Medical Mission Camps
        </h1>
      </div>

      <p className="text-lg text-slate-700 max-w-3xl mb-12 leading-relaxed">
        Every New Fields Mission Camp integrates free community Health Expos and medical
        missionary training—breaking down prejudice and bringing physical and spiritual healing to
         underserved communities.
      </p>

      <h2 className="text-2xl font-bold text-turquoise-900 mb-6">Health Expo Stations</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {stations.map((st) => (
          <div
            key={st.name}
            className="p-6 rounded-2xl bg-turquoise-50/70 border border-turquoise-100"
          >
            <h3 className="text-lg font-bold text-turquoise-900 mb-2">{st.name}</h3>
            <p className="text-sm text-slate-600">{st.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
