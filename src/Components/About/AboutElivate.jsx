function AboutElivate() {
  return (
    <section className="relative overflow-hidden bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-24 left-10 h-52 w-52 rounded-full bg-gradient-to-br from-indigo-500/35 via-blue-500/25 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-10 h-64 w-64 rounded-full bg-gradient-to-tl from-purple-500/30 via-sky-400/25 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto space-y-16 md:space-y-20">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs md:text-sm text-indigo-300 font-semibold tracking-[0.22em] uppercase mb-3">
            About Elivate Academy
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Shaping the Future of Tech Education
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            We&apos;re on a mission to transform passionate learners into
            exceptional tech professionals through innovative education and
            hands‑on experience.
          </p>
        </div>

        {/* Mission & Vision cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission */}
          <article className="relative rounded-3xl bg-[#0B1220]/95 border border-white/10 px-7 md:px-9 py-7 md:py-9 shadow-[0_20px_60px_rgba(15,23,42,0.85)] overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-70">
              <div className="absolute -top-10 left-0 h-40 w-40 rounded-full bg-[#6366F1]/25 blur-3xl" />
            </div>

            <div className="relative space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-[#8B5CF6]">
                Our Mission
              </h2>
              <p className="text-sm md:text-base text-gray-200 leading-relaxed">
                At Elivate Academy, our mission is to deliver high-quality
                technology and coding education to individuals who aspire to
                build successful careers in the rapidly growing digital world.
              </p>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                We design our lessons and projects to provide a practical,
                industry-focused learning experience that prepares students to
                succeed in real technology environments.
              </p>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                Our purpose is to create opportunities, encourage innovation,
                and equip learners with the skills required to solve real-world
                challenges through software and modern technology.
              </p>
            </div>
          </article>

          {/* Vision */}
          <article className="relative rounded-3xl bg-[#0B1220]/95 border border-white/10 px-7 md:px-9 py-7 md:py-9 shadow-[0_20px_60px_rgba(15,23,42,0.85)] overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-70">
              <div className="absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-[#22D3EE]/25 blur-3xl" />
            </div>

            <div className="relative space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-[#8B5CF6]">
                Our Vision
              </h2>
              <p className="text-sm md:text-base text-gray-200 leading-relaxed">
                Our vision is to inspire people across Somalia and beyond to
                explore opportunities in technology, programming, and digital
                innovation.
              </p>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                We believe that learning technology can empower a new generation
                to develop creative solutions that benefit their communities
                and the wider world.
              </p>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                Our goal is to make tech education accessible and understandable
                for everyone, giving every motivated learner the chance to
                become a confident creator in the digital era.
              </p>
            </div>
          </article>
        </div>

        {/* Core values */}
        <section className="space-y-8">
          <div className="text-center mb-4">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
              Our Core Values
            </h2>
            <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
              Principles that guide how we teach, support, and grow with our
              learners every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Innovation",
                description:
                  "Pushing the boundaries of technology education with cutting‑edge curriculum.",
                emoji: "🚀",
              },
              {
                title: "Excellence",
                description:
                  "Committed to delivering the highest quality tech education and mentorship.",
                emoji: "💡",
              },
              {
                title: "Global Impact",
                description:
                  "Building a community of skilled developers ready to solve real problems.",
                emoji: "🌍",
              },
            ].map((value) => (
              <article
                key={value.title}
                className="rounded-3xl bg-[#0B1220]/90 border border-white/5 px-7 py-7 shadow-[0_18px_50px_rgba(15,23,42,0.8)] flex flex-col gap-4"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-black/40 ring-2 ring-white/10 text-xl">
                  <span aria-hidden="true">{value.emoji}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-300">{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default AboutElivate;