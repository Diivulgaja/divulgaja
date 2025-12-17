import React, { useState } from 'react';
import { Menu, X, Github, Code, Terminal, Zap, CheckCircle, Database, Server, Calendar, Mail } from 'lucide-react';

// --- PALETA DE CORES TÉCNICA (Dark Mode) ---
const colors = {
  primary: '#0F172A', // Slate Dark (Fundo Principal)
  accent: '#10B981', // Emerald Green (Ação/Destaque)
  secondary: '#1E293B', // Slightly Lighter Slate (Fundo de Seção)
  textLight: '#F1F5F9', // Texto Claro
  textMuted: '#94A3B8', // Texto Secundário
};

// --- DADOS SIMULADOS DO PROGRAMADOR ---
const services = [
  { name: 'Bots Personalizados para Discord', price: 'A partir de R$ 900', duration: 'Automação e Moderação', icon: Terminal },
  { name: 'Sites e Aplicações Web Modernas', price: 'A partir de R$ 1500', duration: 'React, Next.js, Performance', icon: Code },
  { name: 'Scripts e Automação de Processos', price: 'Sob Consulta', duration: 'Web Scraping, APIs e Eficiência', icon: Zap },
  { name: 'Consultoria e Arquitetura Cloud', price: 'Hora/Projeto', duration: 'Otimização de Servidores e Segurança', icon: Server },
];

const portfolioImages = [
  'https://placehold.co/400x300/10B981/0F172A?text=BOT+DISCORD+V2',
  'https://placehold.co/400x300/1E293B/F1F5F9?text=WEB+APP+SAAS+DASHBOARD',
  'https://placehold.co/400x300/10B981/0F172A?text=API+PYTHON+CUSTOM',
  'https://placehold.co/400x300/1E293B/F1F5F9?text=E-COMMERCE+NEXTJS',
  'https://placehold.co/400x300/10B981/0F172A?text=AUTOMAÇÃO+DE+E-MAIL',
  'https://placehold.co/400x300/1E293B/F1F5F9?text=DATABASE+OPTIMIZATION',
];

// --- COMPONENTE FLUTUANTE DE CTA ---
const FloatingCTA = () => (
  <a 
    href="#contact" 
    className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-full text-lg font-bold shadow-2xl transition duration-300 transform hover:scale-105 flex items-center space-x-2 animate-pulse"
    style={{ backgroundColor: colors.accent, color: colors.primary }}
  >
    <Mail size={20} />
    <span>Orçamento Rápido</span>
  </a>
);

// --- COMPONENTES DE LAYOUT ---

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 shadow-xl backdrop-blur-sm`} style={{ backgroundColor: colors.primary }}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo/Nome */}
        <div className="text-3xl font-extrabold cursor-pointer flex items-center space-x-2" style={{ color: colors.accent }}>
          <Code size={30} className="text-white"/>
          <span className="font-mono tracking-wider text-white">DEV_SEUNOME</span>
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="text-sm uppercase tracking-wider text-gray-300 hover:text-accent transition duration-300 font-semibold">
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            className={`px-4 py-2 rounded-lg text-primary font-bold transition duration-300 border border-accent hover:bg-white`}
            style={{ backgroundColor: colors.accent }}
          >
            Inicie Seu Projeto
          </a>
        </nav>

        {/* Botão Mobile Menu */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu Mobile (Dropdown) */}
      <nav className={`md:hidden ${isOpen ? 'block' : 'hidden'} shadow-xl`} style={{ backgroundColor: colors.primary }}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="block py-3 px-4 text-lg font-medium"
            style={{ color: colors.textLight, borderBottom: `1px solid ${colors.secondary}` }}
            onClick={() => setIsOpen(false)}
          >
            {item.name}
          </a>
        ))}
        <a
          href="#contact"
          className={`block py-3 px-4 text-center text-lg font-bold`}
          style={{ backgroundColor: colors.accent, color: colors.primary }}
          onClick={() => setIsOpen(false)}
        >
          Solicitar Orçamento
        </a>
      </nav>
    </header>
  );
};

// --- SEÇÕES DA PÁGINA ---

const HeroSection = () => {
  return (
    <section className={`h-auto md:h-[90vh] flex items-center py-16 text-white`} style={{ backgroundColor: colors.primary }}>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Lado Esquerdo - Conteúdo Principal */}
        <div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight font-mono">
            Programação Sob Medida para o Crescimento do Seu Negócio.
          </h2>
          <p className="text-xl mb-8 max-w-lg" style={{ color: colors.textMuted }}>
            Desenvolvimento full-stack, bots inteligentes e automação para otimizar operações e impulsionar resultados.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#portfolio"
              className={`px-8 py-4 text-lg rounded-lg font-bold transition duration-300 shadow-xl transform hover:scale-[1.03] inline-flex items-center justify-center`}
              style={{ backgroundColor: colors.accent, color: colors.primary }}
            >
              <CheckCircle size={20} className="mr-2"/>
              Ver Projetos
            </a>
            <a
              href="#contact"
              className={`px-8 py-4 text-lg rounded-lg font-bold transition duration-300 border-2 inline-flex items-center justify-center`}
              style={{ borderColor: colors.accent, color: colors.accent }}
            >
              <Calendar size={20} className="mr-2"/>
              Agendar Reunião
            </a>
          </div>
        </div>

        {/* Lado Direito - Ilustração Técnica */}
        <div className="mt-10 md:mt-0">
          <img
            src="https://placehold.co/600x650/1E293B/10B981?text=Sistema+Otimizado"
            alt="Ilustração de código e otimização de sistema"
            className="w-full h-auto rounded-xl shadow-2xl border-4 opacity-90"
            style={{ borderColor: colors.accent }}
          />
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className={`py-20`} style={{ backgroundColor: colors.secondary }}>
      <div className="container mx-auto px-4">
        <h3 className="text-4xl md:text-5xl font-mono font-bold text-center mb-4" style={{ color: colors.textLight }}>
          O Que Desenvolvemos
        </h3>
        <p className="text-center mb-16 max-w-3xl mx-auto text-lg" style={{ color: colors.textMuted }}>
          Da automação de tarefas à construção de grandes plataformas web, entregamos soluções focadas em resultados.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="flex justify-between items-center p-6 rounded-xl shadow-lg transition duration-300 hover:shadow-2xl hover:scale-[1.02] bg-gray-800 border-l-4" style={{ borderLeftColor: colors.accent }}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold" style={{ backgroundColor: colors.accent, color: colors.primary }}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold" style={{ color: colors.textLight }}>{service.name}</h4>
                    <p className="text-sm" style={{ color: colors.textMuted }}>{service.duration}</p>
                  </div>
                </div>
                <p className="text-xl font-bold" style={{ color: colors.textLight }}>{service.price}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const PortfolioSection = () => {
    return (
        <section id="portfolio" className={`py-20`} style={{ backgroundColor: colors.primary }}>
            <div className="container mx-auto px-4">
                <h3 className="text-4xl md:text-5xl font-mono font-bold text-center mb-4" style={{ color: colors.accent }}>
                    Portfólio & Estudos de Caso
                </h3>
                <p className="text-center mb-16 max-w-3xl mx-auto text-lg" style={{ color: colors.textMuted }}>
                    Resultados tangíveis e tecnologia de ponta. Veja a prova do nosso impacto.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {portfolioImages.map((image, index) => (
                        <div key={index} className="overflow-hidden rounded-lg shadow-xl cursor-pointer transition duration-300 hover:opacity-90 hover:scale-[1.03] border-2 border-transparent hover:border-accent">
                            <img 
                                src={image} 
                                alt={`Projeto ${index + 1}`}
                                className="w-full h-48 object-cover"
                            />
                        </div>
                    ))}
                </div>
                
                <div className="text-center mt-12">
                    <a
                        href="https://github.com/seuusuario"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-8 py-3 text-lg rounded-lg text-primary font-bold transition duration-300 inline-flex items-center space-x-2`}
                        style={{ backgroundColor: colors.accent, color: colors.primary }}
                    >
                        <Github size={20} />
                        <span>Ver Mais no GitHub</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

const TestimonialsSection = () => {
    const reviews = [
        { name: 'Empresa A - CTO', rating: 5, text: 'A automação economizou 50% do tempo de processamento. Serviço rápido e impecável na entrega do Bot Discord.' },
        { name: 'Start-up B - Fundador', rating: 5, text: 'O novo sistema web está ultra-rápido. A performance melhorou drasticamente, refletindo diretamente nas vendas.' },
    ];

    return (
        <section id="testimonials" className={`py-20`} style={{ backgroundColor: colors.secondary }}>
            <div className="container mx-auto px-4">
                <h3 className="text-4xl md:text-5xl font-mono font-bold text-center mb-4" style={{ color: colors.textLight }}>
                    Confiança Comprovada
                </h3>
                <p className="text-center mb-16 max-w-3xl mx-auto text-lg" style={{ color: colors.textMuted }}>
                    Veja as avaliações de clientes que transformaram seus projetos conosco.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="p-6 rounded-xl shadow-lg border bg-gray-900 border-accent/30">
                            <div className="flex mb-3">
                                {[...Array(review.rating)].map((_, i) => (
                                    <CheckCircle key={i} size={20} className="fill-accent text-accent" />
                                ))}
                            </div>
                            <p className="italic mb-4 text-white">"{review.text}"</p>
                            <p className="font-bold" style={{ color: colors.accent }}>- {review.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ContactSection = () => {
    return (
        <section id="contact" className={`py-20 text-white`} style={{ backgroundColor: colors.primary }}>
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Lado Esquerdo - Contato e Disponibilidade */}
                <div>
                    <h3 className="text-4xl md:text-5xl font-mono font-bold mb-6" style={{ color: colors.accent }}>
                        Fale Conosco
                    </h3>
                    <p className="mb-8 text-xl" style={{ color: colors.textMuted }}>
                        Vamos construir o seu próximo projeto de sucesso. Envie uma mensagem e receba uma resposta em até 24h.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <Mail size={24} className="flex-shrink-0 mt-1" style={{ color: colors.accent }} />
                            <div>
                                <p className="font-bold text-lg">Email Principal</p>
                                <a href="mailto:seuemail@exemplo.com" className="text-gray-300 hover:underline">seuemail@exemplo.com</a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <Terminal size={24} className="flex-shrink-0 mt-1" style={{ color: colors.accent }} />
                            <div>
                                <p className="font-bold text-lg">Discord</p>
                                <p className="text-gray-300">seuuser#1234 (Resposta rápida)</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <Calendar size={24} className="flex-shrink-0 mt-1" style={{ color: colors.accent }} />
                            <div>
                                <p className="font-bold text-lg">Disponibilidade</p>
                                <p className="text-gray-300">Seg - Sex, 09:00 - 18:00 (Fuso Horário Brasília)</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Lado Direito - Formulário de Contato Simples (Fictício) */}
                <div className="p-8 rounded-xl shadow-2xl" style={{ backgroundColor: colors.secondary }}>
                    <h4 className="text-2xl font-bold mb-6" style={{ color: colors.textLight }}>Envie a Sua Ideia</h4>
                    <form className="space-y-4">
                        <input 
                            type="text" 
                            placeholder="Seu Nome / Nome da Empresa" 
                            className="w-full p-3 rounded-lg border focus:ring-accent focus:border-accent bg-gray-700 text-white border-gray-600"
                        />
                        <input 
                            type="email" 
                            placeholder="Seu Email ou Discord ID" 
                            className="w-full p-3 rounded-lg border focus:ring-accent focus:border-accent bg-gray-700 text-white border-gray-600"
                        />
                        <select 
                            className="w-full p-3 rounded-lg border focus:ring-accent focus:border-accent bg-gray-700 text-white border-gray-600"
                        >
                            <option value="">Qual serviço você precisa?</option>
                            <option value="bot">Bot Discord/Telegram</option>
                            <option value="site">Site/Web App</option>
                            <option value="automation">Automação/Script</option>
                            <option value="consulting">Consultoria/Outro</option>
                        </select>
                        <textarea 
                            placeholder="Descreva o seu projeto em detalhes..." 
                            rows="4" 
                            className="w-full p-3 rounded-lg border focus:ring-accent focus:border-accent bg-gray-700 text-white border-gray-600"
                        ></textarea>
                        <button 
                            type="submit" 
                            className={`w-full py-3 rounded-lg text-lg font-bold transition duration-300 hover:opacity-90`}
                            style={{ backgroundColor: colors.accent, color: colors.primary }}
                        >
                            Enviar Proposta
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};


// --- COMPONENTE PRINCIPAL ---
export default function App() {
  return (
    <div className="min-h-screen antialiased font-sans" style={{ backgroundColor: colors.secondary }}>
      {/* Configuração de Fonte (Inter para corpo, Mono para títulos) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Roboto+Mono:wght@400;700&display=swap');
        
        .font-mono {
          font-family: 'Roboto Mono', monospace;
        }
        .font-sans {
          font-family: 'Inter', sans-serif;
        }
        .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}} />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
        <FloatingCTA />
      </main>
    </div>
  );
}