


function ImpactHome() {
  const stats = [
    {
      id: 1,
      label: "Graduates",
      value: "500+",
      description: "Tech professionals trained",
      color: "from-blue-500 to-indigo-500",
      emoji: "🎓",
    },
    {
      id: 2,
      label: "Coding Bootcamps",
      value: "9",
      description: "Specialized tech programs",
      color: "from-pink-500 to-violet-500",
      emoji: "💻",
    },
    {
      id: 3,
      label: "Campuses",
      value: "1",
      description: "State-of-the-art facilities",
      color: "from-emerald-500 to-teal-500",
      emoji: "🏢",
    },
    {
      id: 4,
      label: "Tech Events",
      value: "15",
      description: "Industry networking",
      color: "from-orange-500 to-red-500",
      emoji: "🎯",
    },
  ];

  return (
    <section className="bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3">
          Our Impact
        </h2>
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
          Transforming lives through technology education and innovation.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item) => (
          <div
            key={item.id}
            className="relative rounded-3xl bg-[#111827]/90 border border-white/5 px-6 py-7 flex flex-col gap-4 shadow-[0_18px_50px_rgba(15,23,42,0.7)] hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(79,70,229,0.45)] transition-all duration-300"
          >
            {/* Top row: emoji + pill */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl" aria-hidden="true">
                {item.emoji}
              </span>
              <div
                className={`px-4 py-1 rounded-full bg-gradient-to-r ${item.color} text-sm font-semibold shadow-md text-white`}
              >
                {item.value}
              </div>
            </div>

            {/* Text content */}
            <div className="text-left mt-1">
              <h3 className="text-lg font-semibold mb-1">{item.label}</h3>
              <p className="text-gray-400 text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ImpactHome;