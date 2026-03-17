

const alumni = [
  {
    name: "Cumar Axmed",
    role: "Software Engineer ",
    course: "Full Stack Development",
    image: "/images/alumni-hani.png",
  },
  {
    name: "Fadumo Maxamed",
    role: "Founder ",
    course: "Mobile Development (Flutter)",
    image: "/images/alumni-abshira.png",
  },
  {
    name: "Maxamed Cismaan",
    role: "IoT Engineer ",
    course: "IoT Development",
    image: "/images/alumni-asha-abshir.png",
  },
  {
    name: "Hodan Cali",
    role: "IT Support Lead ",
    course: "Basic Computer Skills",
    image: "/images/alumni-habiba.png",
  },
  {
    name: "Cabdiraxmaan Nuur",
    role: "Fullstack Developer ",
    course: "Full Stack Development",
    image: "/images/alumni-asha-kahie.png",
  },
  {
    name: "Ubax Cismaan",
    role: "Mobile App Developer",
    course: "Mobile Development (Flutter)",
    image: "/images/alumni-asha-hassan.png",
  },
  {
    name: "Axmed Yuusuf",
    role: "IoT Engineer ",
    course: "IoT Development",
    image: "/images/alumni-faiza.png",
  },
  {
    name: "Maryan Cabdi",
    role: "Office Administrator ",
    course: "Basic Computer Skills",
    image: "/images/alumni-nasteha.png",
  },
];

function Alumni1() {
  return (
    <section className="bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <p className="text-xs md:text-sm text-indigo-300 font-semibold tracking-[0.22em] uppercase mb-2">
          Alumni Success
        </p>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3">
          Meet Our Graduates
        </h1>
        <p className="text-gray-300 text-sm md:text-base max-w-3xl mx-auto">
          From bootcamp to the global tech industry, our alumni are building
          products, leading teams, and inspiring the next generation of Somali
          technologists.
        </p>
      </div>


      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {alumni.map((person) => (
          <article
            key={person.name}
            className="group relative rounded-3xl bg-[#050717]/95 border border-white/10 overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.9)] hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(79,70,229,0.7)] transition-all duration-300"
          >
            {/* top gradient */}
            <div
              className="absolute inset-x-0 -top-20 h-32 bg-gradient-to-b from-indigo-500/60 via-purple-500/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center px-6 pt-8 pb-6 gap-4">
              {/* avatar */}
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-400 via-sky-400 to-emerald-300 p-[3px] shadow-lg shadow-indigo-700/40">
                  <div className="h-full w-full rounded-full bg-[#0B1220] overflow-hidden flex items-center justify-center">
                    {/* Haddii aadan weli haysan sawirro, circle gradient ka dhaaf */}
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                </div>
                <span className="absolute -bottom-1 right-0 h-4 w-4 rounded-full bg-emerald-400 border-2 border-[#050717]" />
              </div>

              {/* text */}
              <div className="text-center">
                <h2 className="text-base md:text-lg font-semibold text-cyan-300 mb-1">
                  {person.name}
                </h2>
                <p className="text-xs md:text-sm text-gray-300 mb-1.5">
                  {person.role}
                </p>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-medium">
                  {person.course}
                </span>
              </div>

              {/* subtle footer */}
              <div className="mt-3 w-full flex items-center justify-center">
                <span className="text-[11px] uppercase tracking-[0.18em] text-indigo-200/80">
                  Elivate Academy Alumni
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Alumni1;
