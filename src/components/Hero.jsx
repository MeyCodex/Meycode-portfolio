import Section from "@components/Sections";
function Hero() {
  return (
    <Section id="hero">
      <div className="min-h-[calc(100vh-5rem)] flex items-center">
        <div>
          <p className="text-accent text-lg mb-4">Hola, soy</p>
          <h1 className="text-4xl md:text-6xl text-foreground font-bold mb-4">
            Eliana González Carvajal.
          </h1>
          <h2 className="text-3xl md:text-5xl text-muted font-bold mb-8">
            Desarrolladora Full Stack.
          </h2>
          <p className="max-w-xl text-muted leading-relaxed">
            Transformo problemas complejos en soluciones digitales intuitivas,
            funcionales y centradas en el usuario.
          </p>
        </div>
      </div>
    </Section>
  );
}

export default Hero;
