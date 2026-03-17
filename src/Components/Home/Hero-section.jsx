import { useState } from "react";

function HeroSection() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-32 -left-20 h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/30 via-indigo-500/25 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-gradient-to-tl from-purple-500/30 via-sky-400/25 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text content */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 mb-4 text-[11px] md:text-xs text-indigo-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="uppercase tracking-[0.18em] font-semibold">
              Become a job‑ready developer
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400">software</span>
            <br />
            In Somalia
          </h1>

          <p className="text-gray-300 text-sm md:text-base max-w-xl mb-8">
            By delivering industry-relevant training, we empower learners to unlock new career opportunities with confidence and strong capabilities.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <a
              href="/curriculum"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:brightness-110 transition-all"
            >
              Explore Courses
            </a>
            <a
              href="/about"
              className="px-6 py-3 rounded-xl border border-white/20 text-gray-100 hover:border-indigo-400/60 hover:bg-white/5 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right: Academy Image - Beautiful framed design */}
        <div className="relative group">
          {/* Floating badge */}
          <div className="absolute -top-4 -right-2 z-10 hidden md:flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-violet-500/20 border border-indigo-400/40 px-4 py-2.5 backdrop-blur-md shadow-lg shadow-indigo-500/20">
            <span className="text-2xl">🎓</span>
            <span className="text-xs font-semibold text-indigo-200">Elivate Academy</span>
          </div>

          {/* Main image container - layered, glowing */}
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/40 via-violet-500/40 to-fuchsia-500/40 rounded-[2rem] blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
            
            {/* Image wrapper */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-indigo-900/30">
              <div className="aspect-[4/3] md:aspect-video w-full bg-gradient-to-br from-indigo-900/50 via-slate-900 to-violet-900/50 min-h-[280px]">
                <img
                  src="/images/hero-academy.jpg"
                  alt="Elivate Academy - Tech Education in Somalia"
                  className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setImgLoaded(true)}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
                {/* Fallback when no image - elegant gradient with icons */}
                {!imgLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                    <div className="flex gap-3 text-4xl md:text-5xl">
                      <span className="opacity-80">💻</span>
                      <span className="opacity-80">📱</span>
                      <span className="opacity-80">🌐</span>
                    </div>
                    <p className="text-indigo-200/90 text-sm font-medium text-center max-w-xs">
                      Shaping the future of tech education in Somalia
                    </p>
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
                  </div>
                )}
              </div>
              {/* Bottom gradient overlay for depth */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>

            {/* Decorative corner accent */}
            <div className="absolute -bottom-3 -left-3 w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-transparent border border-indigo-400/20 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;