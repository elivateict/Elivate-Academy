import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function HackthonDetails() {
  const { id } = useParams();
  const [hack, setHack] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHackathon = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/hackathons/${id}`
        );
        const data = await response.json();

        if (response.ok && data.success) {
          setHack(data.data);
        }
      } catch (error) {
        console.error("Error fetching hackathon:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHackathon();
  }, [id]);

  if (loading) {
    return (
      <main className="bg-[#020617] min-h-screen text-white flex items-center justify-center px-6">
        <p className="text-slate-300 text-sm md:text-base">
          Loading hackathon details...
        </p>
      </main>
    );
  }

  if (!hack) {
    return (
      <main className="bg-[#020617] min-h-screen text-white flex items-center justify-center px-6">
        <div className="max-w-xl text-center space-y-4">
          <h1 className="text-2xl md:text-3xl font-semibold">
            Hackathon lama helin
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            Ma helin hackathon leh ID‑ga aad isku dayday in aad furto. Fadlan
            kusoo noqo liiska hackathon‑nada.
          </p>
          <Link
            to="/hackathons"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-medium shadow-md hover:shadow-lg hover:brightness-110 transition-all"
          >
            ← Back to Hackathons
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = hack.date
    ? new Date(hack.date).toLocaleDateString()
    : "";

  return (
    <main className="bg-[#020617] min-h-screen text-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-0">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs md:text-sm text-slate-400 flex items-center gap-2">
          <Link
            to="/hackathons"
            className="hover:text-cyan-300 transition-colors"
          >
            Hackathons
          </Link>
          <span>/</span>
          <span className="text-slate-300 line-clamp-1">{hack.title}</span>
        </div>

        {/* Hero card */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-[#020617] to-slate-900/80 shadow-[0_22px_70px_rgba(15,23,42,0.9)] mb-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500" />

          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/80">
                  Elivate Academy Hackathon
                </p>
                <h1 className="text-2xl md:text-3xl font-semibold leading-tight">
                  {hack.title}
                </h1>
                <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                  {hack.description}
                </p>
              </div>

              <div className="shrink-0 space-y-3 text-xs md:text-sm bg-white/5 border border-white/10 rounded-2xl px-4 py-3 min-w-[220px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">Date</span>
                  <span className="font-medium text-white">{formattedDate}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">Location</span>
                  <span className="font-medium text-white">
                    {hack.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Nothing extra for now */}
          </div>
        </section>

        {/* Image gallery */}
        {hack.images && hack.images.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg md:text-xl font-semibold mb-4">
              Muuqaallo ka socda hackathon‑ka
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {hack.images.slice(0, 4).map((src, index) => (
                <div
                  key={src}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60"
                >
                  <img
                    src={src}
                    alt={`${hack.title} team photo ${index + 1}`}
                    className="h-40 md:h-44 w-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Details */}
        <section className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start">
          <div className="space-y-5">
            <h2 className="text-lg md:text-xl font-semibold">
              Faahfaahinta hackathon‑kan
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {hack.details}
            </p>
          </div>

          {/* Side card */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-5 py-4">
              <p className="text-sm font-semibold mb-2">
                Ma xiisaynaysaa hackathon‑ka xiga?
              </p>
              <p className="text-xs md:text-sm text-slate-300 mb-4">
                Is diiwaan geli si aad ugu biirto liiska email‑ka ee
                hackathon‑nada, workshops, iyo events kale ee Elivate Academy.
              </p>
              <Link
                to="/getstarted"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-xs md:text-sm font-medium shadow-md hover:shadow-lg hover:brightness-110 transition-all"
              >
                Join upcoming hackathons
              </Link>
            </div>

            <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 px-5 py-4 text-xs md:text-sm text-slate-300 space-y-2">
              <p className="font-semibold text-white">
                Macallin / Partner mise Sponsor?
              </p>
              <p>
                Haddii aad rabto in aad nala shaqayso hackathon‑nada xiga sida
                mentor, judge ama sponsor, fadlan nala soo xiriir.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 text-xs md:text-sm"
              >
                → Contact Elivate Academy
              </Link>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default HackthonDetails;