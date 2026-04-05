const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "AWS",
  "Git",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-4">
              About me
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Passionate about building great software
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              <p>
                I&apos;m a full-stack developer with a passion for building
                products that make a real difference. I enjoy working across the
                entire stack — from pixel-perfect UIs to scalable back-end
                systems.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring new
                technologies, contributing to open-source projects, or writing
                about what I&apos;ve learned.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Stats / visual card */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "3+", label: "Years of experience" },
              { number: "20+", label: "Projects shipped" },
              { number: "10+", label: "Happy clients" },
              { number: "∞", label: "Cups of coffee" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex flex-col gap-2 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
              >
                <span className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                  {stat.number}
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
