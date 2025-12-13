function Footer() {
  const mainSiteUrl = "https://meycode-site.vercel.app/";

  return (
    <footer className="py-8 text-center text-muted border-t border-border">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">
        <p className="text-sm flex items-center justify-center gap-1">
          Desarrollado por
          <a
            href={mainSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-foreground hover:text-accent transition-colors cursor-pointer"
            title="Ir al sitio de Servicios"
          >
            MeyCode{"/>"}
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
