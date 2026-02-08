const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-mint/[0.05]">
      <div className="section-container py-10 flex items-center justify-between text-sm text-steel-muted">
        <span>&copy; {year} Praveen Kumar Reddy</span>
        <span className="hidden sm:inline">Built with React &amp; Three.js</span>
      </div>
    </footer>
  );
};

export default Footer;
