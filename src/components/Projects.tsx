const projects = [
  {
    title: "Project Alpha",
    description:
      "A full-stack SaaS application with real-time collaboration features, built with Next.js, Supabase, and Tailwind CSS.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "DevFlow CLI",
    description:
      "A developer productivity CLI tool that automates common workflows. Published on npm with 1k+ weekly downloads.",
    tags: ["Node.js", "TypeScript", "CLI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Pixel Canvas",
    description:
      "A collaborative pixel-art editor in the browser. WebSocket-powered with real-time sync for multiple users.",
    tags: ["React", "WebSockets", "Canvas API"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Budget Tracker",
    description:
      "A personal finance tracker with smart categorization, charts, and export to CSV. Built with React and Chart.js.",
    tags: ["React", "Chart.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    title: "Weather Dashboard",
    description:
      "A clean weather dashboard that aggregates data from multiple APIs and shows 7-day forecasts with beautiful visuals.",
    tags: ["Next.js", "REST API", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    title: "Open Source Contributions",
    description:
      "Regular contributor to several open-source projects including documentation improvements and bug fixes.",
    tags: ["Open Source", "Various"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

function ExternalLinkIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-4">
            My work
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Projects I&apos;ve built
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl mx-auto">
            A selection of projects I&apos;ve worked on. Each one taught me
            something new.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                {project.featured && (
                  <span className="shrink-0 text-xs bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 rounded-full font-medium">
                    Featured
                  </span>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={project.githubUrl}
                  className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <GithubIcon />
                  Code
                </a>
                <a
                  href={project.liveUrl}
                  className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <ExternalLinkIcon />
                  Live demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
