import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { Scale, Shield, FileText, Building, Landmark, NotebookPen, Plane, Menu, X, Receipt, HeartPulse, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

function OwlLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 44 62"
      className={className}
      aria-label="Logotipo búho Jurídico MC y Asociados"
      role="img"
      fill="currentColor"
    >
      {/* Left ear tuft — small, tight */}
      <polygon points="14,10 12,3 18,9" />
      {/* Right ear tuft — small, tight */}
      <polygon points="30,10 32,3 26,9" />
      {/* Head — domed: peak at top center, sides arc out, no flat top */}
      <polygon points="22,5 15,8 8,15 8,23 12,28 32,28 36,23 36,15 29,8" />
      {/* Body — shield, seamlessly connected */}
      <polygon points="12,27 7,35 9,45 16,53 22,56 28,53 35,45 37,35 32,27" />
      {/* Tail */}
      <polygon points="18,56 22,62 26,56" />
    </svg>
  );
}

const services = [
  {
    icon: <Scale className="w-8 h-8" />,
    title: "Telecomunicaciones",
    description: "Asesoría regulatoria y litigios en materia de telecomunicaciones."
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Derecho Penal",
    description: "Defensa penal, representación en todas las etapas del proceso."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Amparo",
    description: "Tramitación de juicios de amparo directo e indirecto."
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Civil y Mercantil",
    description: "Contratos, obligaciones, litigios civiles y mercantiles."
  },
  {
    icon: <Landmark className="w-8 h-8" />,
    title: "Derecho Agrario",
    description: "Conflictos de tierras, ejidos, y propiedad rural."
  },
  {
    icon: <NotebookPen className="w-8 h-8" />,
    title: "Notarial",
    description: "Escrituración, testamentos, protocolizaciones notariales."
  },
  {
    icon: <Plane className="w-8 h-8" />,
    title: "Trámites Migratorios",
    description: "Visas, residencia, naturalización y asesoría migratoria."
  },
  {
    icon: <Receipt className="w-8 h-8" />,
    title: "Derecho Fiscal",
    description: "Defensa fiscal, recursos administrativos, litigios ante el SAT y TFJA."
  },
  {
    icon: <HeartPulse className="w-8 h-8" />,
    title: "Derecho Sanitario",
    description: "Cumplimiento regulatorio, permisos sanitarios y litigios en materia de salud."
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Propiedad Industrial e Intelectual",
    description: "Patentes, marcas, derechos de autor y protección de activos intangibles."
  }
];

const values = [
  {
    title: "Experiencia",
    description: "Décadas de trayectoria resolviendo asuntos legales complejos con éxito."
  },
  {
    title: "Compromiso",
    description: "Dedicación absoluta a la defensa de los intereses de nuestros clientes."
  },
  {
    title: "Resultados",
    description: "Estrategias jurídicas enfocadas en obtener resoluciones favorables."
  },
  {
    title: "Confidencialidad",
    description: "Manejo estrictamente profesional y reservado de cada caso."
  }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-md" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <OwlLogo className="w-10 h-10 text-primary" />
            <span className="font-serif text-2xl font-bold tracking-wider">
              JURÍDICO MC <span className="text-primary font-serif">& ASOCIADOS</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Servicios</a>
            <a href="#por-que-nosotros" className="text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Nosotros</a>
            <a href="#contacto" className="text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Contacto</a>
            <a 
              href="https://www.facebook.com/share/1EUnHocJ5H/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en Facebook"
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              data-testid="link-facebook-header"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground p-2" 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-24 left-0 w-full bg-background border-b border-border p-6 flex flex-col gap-6 shadow-xl">
            <a href="#servicios" onClick={toggleMobileMenu} className="text-lg font-medium uppercase tracking-widest">Servicios</a>
            <a href="#por-que-nosotros" onClick={toggleMobileMenu} className="text-lg font-medium uppercase tracking-widest">Nosotros</a>
            <a href="#contacto" onClick={toggleMobileMenu} className="text-lg font-medium uppercase tracking-widest">Contacto</a>
            <a 
              href="https://www.facebook.com/share/1EUnHocJ5H/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en Facebook"
              className="text-primary flex items-center gap-2"
            >
              <FaFacebook className="w-6 h-6" /> Facebook
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-12 px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />
          <img 
            src="/hero-bg.jpg" 
            alt="Library" 
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
          />
        </div>

        <motion.div 
          style={{ opacity }}
          className="container relative z-20 max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 border border-primary/30 text-primary text-sm tracking-[0.2em] uppercase">
              Asesoría legal de excelencia
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8">
              Representación legal de <span className="text-primary italic">primer nivel</span> para decisiones críticas.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              En Jurídico MC y Asociados, combinamos autoridad, experiencia y un compromiso inquebrantable para defender sus intereses. Cuando el resultado lo es todo, nosotros somos su mejor aliado.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://wa.me/525510607699"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                data-testid="button-hero-whatsapp"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full h-14 bg-primary text-primary-foreground hover:bg-accent transition-all text-base px-8 font-semibold tracking-wide flex items-center gap-3">
                  <FaWhatsapp className="w-5 h-5" />
                  Consulta por WhatsApp
                </Button>
              </a>
              <a 
                href="#servicios"
                data-testid="button-hero-services"
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="lg" className="w-full h-14 border-primary/50 text-foreground hover:bg-primary/10 hover:text-primary transition-all text-base px-8 font-medium tracking-wide">
                  Conoce nuestros servicios
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 px-6 bg-secondary/50 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Áreas de Práctica</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-card-border p-8 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="text-primary mb-6 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="por-que-nosotros" className="py-32 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                El respaldo que necesita en los momentos decisivos
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Nuestra firma se distingue por un enfoque meticuloso y estratégico. Cada caso es tratado con la máxima prioridad, asegurando que nuestros clientes reciban atención personalizada y soluciones jurídicas efectivas.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {values.map((value, idx) => (
                  <div key={idx} className="border-l-2 border-primary pl-6">
                    <h4 className="font-serif font-bold text-lg text-primary mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="absolute inset-0 bg-primary/20 -m-6 z-0"></div>
              <img 
                src="/hero-bg.jpg" 
                alt="Firma Legal" 
                className="w-full aspect-[4/5] object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-700 border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contacto" className="py-32 px-6 bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <Scale className="w-16 h-16 text-primary mx-auto mb-8 opacity-50" />
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">
            Agende su consulta hoy
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Dé el primer paso hacia la resolución de su asunto legal. Contáctenos para una evaluación confidencial de su caso.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a 
              href="https://wa.me/525510607699"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="group"
            >
              <div className="flex items-center gap-4 bg-background border border-primary/30 p-4 pr-8 rounded-full hover:border-primary transition-all shadow-[0_0_15px_rgba(201,168,76,0.1)] hover:shadow-[0_0_25px_rgba(201,168,76,0.2)]">
                <div className="bg-[#25D366] text-white p-4 rounded-full group-hover:scale-110 transition-transform">
                  <FaWhatsapp className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Contacto Directo</p>
                  <p className="text-lg font-mono font-medium">55 1060 7699</p>
                </div>
              </div>
            </a>
            
            <a 
              href="https://www.facebook.com/share/1EUnHocJ5H/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en Facebook"
              className="group"
            >
              <div className="flex items-center gap-4 bg-background border border-primary/30 p-4 pr-8 rounded-full hover:border-primary transition-all shadow-[0_0_15px_rgba(201,168,76,0.1)] hover:shadow-[0_0_25px_rgba(201,168,76,0.2)]">
                <div className="bg-[#1877F2] text-white p-4 rounded-full group-hover:scale-110 transition-transform">
                  <FaFacebook className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Síguenos en</p>
                  <p className="text-lg font-medium">Facebook</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-8 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12 border-b border-border/50 pb-12">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <Scale className="w-6 h-6 text-primary" />
                <span className="font-serif text-xl font-bold tracking-wider">
                  JURÍDICO MC & ASOCIADOS
                </span>
              </div>
              <p className="text-muted-foreground text-sm tracking-widest uppercase">Asesoría legal de excelencia</p>
            </div>
            
            <div className="flex gap-6">
              <a 
                href="https://www.facebook.com/share/1EUnHocJ5H/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Síguenos en Facebook"
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/525510607699" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground/60 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Jurídico MC y Asociados. Todos los derechos reservados.</p>
            <p>Ciudad de México, México</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/525510607699"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp"
        className="fixed bottom-6 right-6 z-50 group"
        data-testid="button-floating-whatsapp"
      >
        <div className="absolute inset-0 rounded-full bg-[#25D366]/40 whatsapp-pulse"></div>
        <div className="relative w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
          <FaWhatsapp className="w-8 h-8" />
        </div>
      </a>
    </div>
  );
}
