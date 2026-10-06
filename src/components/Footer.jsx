export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="content-col px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted">
          © {year} Tashrif Ahmed. All rights reserved.
        </p>
        <p className="text-xs text-muted text-center sm:text-right">
          Finance · Controlling · Business &amp; Data Analytics · Open to internships, working student roles &amp; relocation
        </p>
      </div>
    </footer>
  );
}
