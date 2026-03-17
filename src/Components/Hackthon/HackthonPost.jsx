import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function HackthonPost() {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/hackathons");
        const data = await response.json();

        if (
          response.ok &&
          data.success &&
          Array.isArray(data.data) &&
          data.data.length > 0
        ) {
          setHackathons(data.data);
        }
      } catch (error) {
        console.error("Error fetching hackathons:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHackathons();
  }, []);

  return (
    <section className="bg-[#020617] text-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-0">
        {/* Title section */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">
              Elivate Academy Hackathons
            </p>
            <h1 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">
              Hackathons aan qabannay
            </h1>
            <p className="mt-3 text-sm md:text-base text-slate-300 max-w-xl">
              Boggan waxaa ka muuqda qaar ka mid ah hackathon‑nada aan ku
              qabannay Elivate Academy si aan ardayda ugu dhiirrigelino{" "}
              <span className="text-cyan-300 font-medium">
                innovation, teamwork
              </span>{" "}
              iyo xalinta dhibaatooyinka dhabta ah.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 text-xs font-semibold">
              3+
            </span>
            <div>
              <p className="font-medium text-white">Hackathons la qabtay</p>
              <p className="text-xs text-slate-400">
                Isku‑darka coding, design & business.
              </p>
            </div>
          </div>
        </div>

        {/* Cards grid */}
        {loading ? (
          <div className="mt-10 text-slate-400 text-sm">
            Loading hackathons...
          </div>
        ) : hackathons.length === 0 ? (
          <div className="mt-10 text-slate-400 text-sm">
            Weli hackathon lama darin. Fadlan isticmaal dashboard‑ka si aad u
            abuurto hackathon cusub.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hackathons.map((hack) => {
              const id = hack._id;
              const firstImage =
                hack.images && hack.images.length > 0 ? hack.images[0] : null;
              const formattedDate = hack.date
                ? new Date(hack.date).toLocaleDateString()
                : "";

              return (
            <article
              key={id}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/10 via-white/[0.03] to-white/[0.02] border border-white/10 shadow-[0_18px_60px_rgba(15,23,42,0.9)]"
            >
              {/* Image / Top accent */}
              <div className="relative h-40 md:h-44 overflow-hidden">
                {firstImage ? (
                  <img
                    src={firstImage}
                    alt={hack.title}
                    className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-r from-slate-800 to-slate-900" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-black/20 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />
              </div>

              <div className="flex flex-col h-full p-5 md:p-6 pt-4">
                {/* Date & category */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <p className="text-xs text-slate-300 flex items-center gap-1.5">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {formattedDate}
                  </p>
                  <span className="text-[11px] px-3 py-1 rounded-full bg-white/10 text-cyan-200 border border-cyan-400/40">
                    {hack.location}
                  </span>
                </div>

                {/* Content */}
                <h2 className="text-lg md:text-xl font-semibold leading-snug group-hover:text-cyan-300 transition-colors">
                  {hack.title}
                </h2>
                <p className="mt-3 text-xs md:text-sm text-slate-300 leading-relaxed">
                  {hack.description}
                </p>

                {/* Footer strip */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-1 w-6 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    Demo Day & Pitch Session
                  </span>
                  <Link
                    to={`/hackathons/${id}`}
                    className="text-xs font-medium text-cyan-200 group-hover:text-cyan-300 underline-offset-2 hover:underline"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default HackthonPost;