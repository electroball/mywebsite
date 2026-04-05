export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-500">
        <p>© {year} Nirvan Beniwal. All rights reserved.</p>
        <p>
          Built with{" "}
          <span className="text-indigo-500 font-medium">Next.js</span> &amp;{" "}
          <span className="text-indigo-500 font-medium">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
