

function Choose() {
  const reasons = [
    {
      id: 1,
      title: "Modern Tech Stack",
      description:
        "Learn the same tools used by high‑growth startups and global tech companies.",
      emoji: "💻",
      highlight: "Hands‑on projects & real code reviews.",
    },
    {
      id: 2,
      title: "Continuous Learning",
      description:
        "Always‑updated curriculum so you stay aligned with industry trends and best practices.",
      emoji: "🔁",
      highlight: "Weekly workshops & community support.",
    },
    {
      id: 3,
      title: "Career Launch",
      description:
        "From CV to portfolio to interviews, we guide you until you land real opportunities.",
      emoji: "🚀",
      highlight: "Career coaching, mock interviews & referrals.",
    },
  ];

  return (
    <section className="bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-sm md:text-base text-indigo-300 font-semibold tracking-wide mb-2 uppercase">
          Why Choose Our Academy
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3">
          Experience Future‑Ready Tech Education
        </h2>
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
          We blend practical skills, mentorship, and career support to help you
          move from beginner to job‑ready with confidence.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {reasons.map((reason) => (
          <article
            key={reason.id}
            className="relative rounded-3xl bg-[#111827]/90 border border-white/5 px-7 py-8 shadow-[0_18px_50px_rgba(15,23,42,0.7)] overflow-hidden
                       before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_left,rgba(94,92,255,0.28),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.18),transparent_55%)]
                       hover:-translate-y-1.5 hover:shadow-[0_22px_60px_rgba(79,70,229,0.55)] transition-all duration-300"
          >
            {/* Icon */}
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-black/50 ring-2 ring-white/10 text-2xl">
              <span aria-hidden="true">{reason.emoji}</span>
            </div>

            {/* Text */}
            <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
            <p className="text-sm text-gray-300 mb-3">{reason.description}</p>
            <p className="text-xs text-indigo-200 font-medium">
              {reason.highlight}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Choose;