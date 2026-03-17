import Curriculum1 from "../Curriculum/Curriculum1"

function CoursesHome() {
  const courses = [
    {
      id: 1,
      title: "Web Development",
      level: "Beginner to Advanced",
      badge: "Most Popular",
      description:
        "Master modern web foundations from Figma designs to fully responsive frontends and production-ready backends.",
      topics: [
        "Figma UI Design",
        "HTML & CSS",
        "Tailwind CSS",
        "JavaScript & React",
        "Node.js, Express & Mongoose",
        "Intro to AI for web",
      ],
      color: "from-blue-500 via-indigo-500 to-cyan-400",
      icon: "🌐",
    },
    {
      id: 2,
      title: "IoT Development",
      level: "Beginner to Advanced",
      badge: "Most Innovative",
      description:
        "Learn how to build smart systems by connecting hardware devices with software and the internet. In this course, students will design, build, and deploy real-world IoT projects.",
      topics: [
        "Arduino & Microcontroller Basics",
        "Sensors & Actuators Integration",
        "IoT Communication (WiFi, Bluetooth, MQTT)",
        "Embedded Programming (C/C++)",
        "Cloud IoT Platforms",
        "Smart Device Project Development",
      ],
      projects: [
        "Smart Home Automation System",
        "Smart Temperature & Humidity Monitor",
        "IoT-Based Security Alarm System",
        "Smart Irrigation System",
        "Remote Device Control with Mobile/Web",
      ],
      color: "from-violet-500 via-fuchsia-500 to-pink-500",
      icon: "📡",
    },
    {
      id: 3,
      title: "Mobile App Development",
      level: "Beginner to Advanced",
      badge: "New",
      description:
        "Build beautiful, high‑performance mobile apps using Flutter for Android, iOS, and beyond.",
      topics: [
        "Flutter & Dart fundamentals",
        "Modern UI layouts",
        "State management basics",
        "REST APIs & JSON",
        "Publishing & deployment overview",
      ],
      color: "from-emerald-500 via-teal-400 to-cyan-400",
      icon: "📱",
    },
  ];

  return (
    <section className="bg-[#070F24] text-white px-6 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <p className="text-sm md:text-base text-indigo-300 font-semibold tracking-wide mb-2 uppercase">
          Our Programs
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3">
          Career‑Ready Tech Courses
        </h2>
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
          Choose a learning path that matches your ambition — from modern web
          development to mobile apps.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <article
            key={course.id}
            className="group relative h-full rounded-3xl bg-[#111827]/90 border border-white/5 overflow-hidden shadow-[0_18px_50px_rgba(15,23,42,0.7)] hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(79,70,229,0.5)] transition-all duration-300"
          >
            {/* Gradient glow top */}
            <div
              className={`absolute inset-x-0 -top-24 h-40 bg-gradient-to-r ${course.color} opacity-40 blur-3xl group-hover:opacity-70 transition-opacity`}
              aria-hidden="true"
            />

            <div className="relative flex flex-col h-full p-7 gap-4">
              {/* Header row */}
              <div className="flex items-start justify-between gap-3 mb-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black/40 ring-2 ring-white/10 text-2xl">
                    <span aria-hidden="true">{course.icon}</span>
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold">{course.title}</h3>
                    <p className="text-xs text-gray-300">{course.level}</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold uppercase tracking-wide">
                  {course.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-300">{course.description}</p>

              {/* Topics list */}
              <ul className="mt-2 space-y-1.5 text-sm text-gray-200">
                {course.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400 group-hover:bg-white transition-colors" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              {/* Projects - when available */}
              {course.projects && (
                <div className="mt-2">
                  <p className="text-xs font-semibold text-indigo-300 mb-1.5">
                    Projects Students Will Build:
                  </p>
                  <ul className="space-y-1 text-xs text-gray-300">
                    {course.projects.map((project) => (
                      <li key={project} className="flex items-start gap-2">
                        <span className="text-indigo-400">•</span>
                        <span>{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between gap-3">
                <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-sm font-semibold shadow-md hover:shadow-lg hover:brightness-110 transition-all">
                  View Curriculum
                </button>
                <button className="text-sm text-indigo-300 hover:text-indigo-100 underline-offset-4 hover:underline">
                  Talk to advisor
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CoursesHome;