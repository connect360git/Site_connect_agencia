"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "PT" | "EN" | "ES";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof translations)["PT"];
};

const translations = {
  PT: {
    nav: {
      metodo: "Método",
      servicos: "Serviços",
      depoimentos: "Depoimentos",
      sobreNos: "Sobre Nós",
      contato: "Contato",
      blog: "Blog",
      ctaButton: "Contato",
    },
    hero: {
      eyebrow: "Agência de Marketing Digital • Atendimento no Brasil e Exterior",
      title1: "Sua empresa já tem potencial.",
      title2: "Falta a estratégia certa para",
      words: ["crescer", "vender mais", "ter mais clientes"],
      stats: [
        { value: "+150", label: "Empresas transformadas" },
        { value: "-60%", label: "Custo de aquisição" },
        { value: "8x", label: "Retorno sobre investimento" },
      ],
    },
    features: {
      eyebrow: "Nossa Essência",
      title1: "Parceria de",
      title2: "resultados.",
      description:
        "Seu negócio não precisa de mais esforço, precisa de direção. Diagnosticamos o que trava seus resultados e criamos funis completos do anúncio ao site de alta conversão para fazer sua empresa vender todo dia, focando no público certo seja no Brasil ou exterior.",
      card01: {
        number: "01",
        title: "Conversão de Ponta a Ponta",
        description:
          "Trazer o visitante é só a metade do caminho. Nossa estrutura conecta campanhas validadas com páginas otimizadas. Filtramos curiosos e transformamos a atenção do seu público em clientes reais e lucrativos.",
        statValue: "-60%",
        statLabel: "no custo de aquisição",
      },
    },
    howItWorks: {
      eyebrow: "O Método",
      title1: "Diagnóstico.",
      title2: "Execução.",
      title3: "Escala.",
      steps: [
        {
          number: "01",
          title: "Diagnóstico & Plano",
          subtitle: "sua estratégia",
          description:
            "Entendemos seu mercado e montamos um plano de ação sob medida antes de investir um real. Nada de soluções genéricas para a sua empresa.",
        },
        {
          number: "02",
          title: "Execução Direta",
          subtitle: "suas campanhas",
          description:
            "Colocamos a mão na massa. Estruturamos páginas de alta conversão e rodamos seus anúncios com acompanhamento em tempo real.",
        },
        {
          number: "03",
          title: "Otimização e ROI",
          subtitle: "seus lucros",
          description:
            "Medimos os dados, ajustamos os gargalos e escalamos o que funciona. O foco é colocar clientes no seu funil com previsibilidade e lucro real.",
        },
      ],
    },
    security: {
      eyebrow: "— O Que Fazemos",
      title1: "Soluções completas,",
      title2: "foco em resultado.",
      description:
        "Conectamos o seu negócio aos clientes certos. Nosso método integra, posicionamento de mercado, SEO estratégico e anúncios precisos que levam o cliente ideal para sua empresa. Uma estrutura completa desenvolvida exclusivamente para atrair quem realmente busca pelo seu serviço.",
      cards: [
        {
          title: "Posicionamento Digital",
          description:
            "Alinhamos a comunicação e a autoridade da sua marca para atrair leads qualificados e filtrar os curiosos antes mesmo do clique.",
        },
        {
          title: "Anúncios (Tráfego Pago)",
          description:
            "Criação, otimização e escala de campanhas no Google Ads e Meta Ads para alcançar o público ideal no momento exato de compra.",
        },
        {
          title: "Sites & Landing Pages",
          description:
            "Desenvolvimento de estruturas ultra-rápidas, focadas na experiência do usuário e desenhadas exclusivamente para transformar o clique do anúncio em faturamento.",
        },
        {
          title: "Integração de CRM & Automações",
          description:
            "Conexão nativa entre suas páginas e o WhatsApp ou CRM da sua equipe comercial. Automatizamos os processos para o lead ser atendido em segundos e nenhuma venda ser perdida.",
        },
      ],
    },
    infrastructure: {
      eyebrow: "Alcance Internacional",
      title1: "Domine",
      title2: "o seu mercado.",
      description:
        "Chega de depender apenas de indicações ou do público do seu bairro. Nossa estrutura de anúncios mapeia e atrai compradores qualificados em qualquer lugar. Você foca na entrega do produto/serviço, nós trazemos a escala.",
      mainStat: { value: "5", label: "Países de atuação" },
      mainStatText:
        "Estratégias validadas e adaptadas para a realidade cultural e econômica de cada região.",
      stats: [
        { value: "100%", label: "Foco no que põe dinheiro no seu caixa." },
        { value: "24/7", label: "Máquina de captação rodando sem parar." },
      ],
      regionTag: "— ATENDIMENTO",
      regions: [
        { name: "Brasil", sublabel: "Todas as regiões" },
        { name: "Estados Unidos", sublabel: "Mercado americano" },
        { name: "Europa", sublabel: "Irlanda e Portugal" },
        { name: "Austrália", sublabel: "Sydney" },
      ],
    },
    integrations: {
      eyebrow: "— Integração Total",
      title1: "Connect",
      title2: "everything.",
      description:
        "Seus anúncios, suas páginas e o seu WhatsApp integrados em um ecossistema de alta performance. Automatizamos o caminho do clique até o fechamento para a sua empresa vender todos os dias.",
    },
    metrics: {
      title1: "Clientes que",
      title2: "recomendam a Connect.",
    },
    testimonials: {
      badge: "5.0/5 • 150+ reviews",
    },
    contato: {
      eyebrow: "— Contato",
      title1: "Vamos conversar",
      title2: "sobre o seu projeto.",
      description:
        "Conte para a gente onde quer chegar. Em poucas horas você recebe um diagnóstico gratuito e um plano de ação sob medida para o seu negócio.",
      diferenciais: [
        { label: "Foco em ROI", value: "Foco total em ROI e resultados mensuráveis. (Sem achismo)." },
        { label: "Sob medida", value: "Estratégia sob medida construída do zero para o seu negócio." },
        { label: "Atendimento próximo", value: "Atendimento próximo, humano e acesso direto à equipe." },
        { label: "Visão global", value: "Entendimento global do empreendedor brasileiro, adaptado a qualquer mercado." },
      ],
      form: {
        name: "Nome *",
        namePlaceholder: "Seu nome",
        email: "E-mail *",
        emailPlaceholder: "voce@empresa.com.br",
        phone: "Telefone / WhatsApp",
        phonePlaceholder: "(51) 99458-6458",
        social: "@Redes sociais",
        socialPlaceholder: "@suaempresa",
        company: "Empresa",
        companyPlaceholder: "Nome da sua empresa (opcional)",
        message: "Mensagem *",
        messagePlaceholder: "Conte um pouco sobre o seu negócio e onde quer chegar...",
        submit: "Enviar mensagem",
        sending: "Enviando...",
        sent: "✓ Mensagem enviada!",
        sentMessage: "✓ Obrigado! Entraremos em contato em até 24 horas.",
        error: "Erro ao enviar. Tente novamente ou nos chame no WhatsApp.",
      },
    },
    quemSomos: {
      eyebrow: "— Quem Somos",
      title1: "Muito prazer,",
      title2: "somos a Connect.",
      paragraphs: [
        "Nós nascemos da prática. Não acreditamos em enrolação, linguagem técnica exagerada ou em ficar apenas na teoria esperando o momento 'perfeito'.",
        "Nosso negócio é colocar a mão na massa, estruturar o que precisa ser feito e otimizar o processo para dar resultado. Enxergamos muito além da ferramenta: seja em tráfego, design ou automações, nosso objetivo é fazer o seu projeto crescer com segurança.",
        "Somos o braço direito que fala a sua língua, descomplica o digital e foca no que realmente importa: o crescimento do seu negócio.",
      ],
      scrollHint: "Role para explorar",
    },
    cta: {
      eyebrow: "— Vamos começar",
      title1: "Pronto para fazer",
      title2: "sua empresa",
      title3: "crescer de verdade?",
      description:
        "Dê o primeiro passo hoje. Receba um diagnóstico gratuito e um plano de ação sob medida para o seu negócio — sem compromisso, sem enrolação. Só estratégia que funciona.",
      button1: "Falar no WhatsApp agora",
      button2: "Agendar diagnóstico gratuito",
      trust: [
        "Resposta em até 24h",
        "Atendimento no Brasil e exterior",
        "Sem fidelidade, sem taxa de setup",
      ],
    },
    footer: {
      description:
        "Agência de marketing digital focada em resultados reais. Estratégia, tráfego pago e automações para fazer sua empresa crescer todos os dias.",
      columns: {
        Contato: [
          "contato@connect.com.br",
          "WhatsApp: +55 51 99458-6458",
          "Atendimento no Brasil e Exterior",
          "Seg–Sex, 9h às 18h",
        ],
        Legal: ["Privacidade", "Termos de Uso", "Política de Cookies"],
      },
      copyright: "Connect. Todos os direitos reservados.",
      status: "Atendimento ativo",
      tagline: "Feito no Brasil para o mundo",
    },
  },
  EN: {
    nav: {
      metodo: "Method",
      servicos: "Services",
      depoimentos: "Testimonials",
      sobreNos: "About Us",
      contato: "Contact",
      blog: "Blog",
      ctaButton: "Contact",
    },
    hero: {
      eyebrow: "Digital Marketing Agency • Serving Brazil and Abroad",
      title1: "Your business already has potential.",
      title2: "It just needs the right strategy to",
      words: ["grow", "sell more", "get more clients"],
      stats: [
        { value: "+150", label: "Businesses transformed" },
        { value: "-60%", label: "Acquisition cost" },
        { value: "8x", label: "Return on investment" },
      ],
    },
    features: {
      eyebrow: "Our Essence",
      title1: "Partnership for",
      title2: "results.",
      description:
        "Your business doesn't need more effort, it needs direction. We diagnose what's holding back your results and build complete funnels from ads to high-converting websites to make your company sell every day, targeting the right audience in Brazil or abroad.",
      card01: {
        number: "01",
        title: "End-to-End Conversion",
        description:
          "Bringing visitors is only half the journey. Our structure connects validated campaigns with optimized pages. We filter out the curious and turn your audience's attention into real, profitable customers.",
        statValue: "-60%",
        statLabel: "on acquisition cost",
      },
    },
    howItWorks: {
      eyebrow: "The Method",
      title1: "Diagnosis.",
      title2: "Execution.",
      title3: "Scale.",
      steps: [
        {
          number: "01",
          title: "Diagnosis & Plan",
          subtitle: "your strategy",
          description:
            "We understand your market and build a tailored action plan before investing a single dollar. No generic solutions for your business.",
        },
        {
          number: "02",
          title: "Direct Execution",
          subtitle: "your campaigns",
          description:
            "We roll up our sleeves. We build high-converting pages and run your ads with real-time monitoring.",
        },
        {
          number: "03",
          title: "Optimization & ROI",
          subtitle: "your profits",
          description:
            "We measure data, fix bottlenecks, and scale what works. The focus is putting clients in your funnel with predictability and real profit.",
        },
      ],
    },
    security: {
      eyebrow: "— What We Do",
      title1: "Complete solutions,",
      title2: "focused on results.",
      description:
        "We connect your business to the right customers. Our method integrates market positioning, strategic SEO, and precise ads that bring the ideal client to your company. A complete structure developed exclusively to attract those who are actually looking for your service.",
      cards: [
        {
          title: "Digital Positioning",
          description:
            "We align your brand's communication and authority to attract qualified leads and filter out the curious before they even click.",
        },
        {
          title: "Ads (Paid Traffic)",
          description:
            "Creation, optimization, and scaling of campaigns on Google Ads and Meta Ads to reach the ideal audience at the exact moment of purchase.",
        },
        {
          title: "Websites & Landing Pages",
          description:
            "Development of ultra-fast structures, focused on user experience and designed exclusively to turn ad clicks into revenue.",
        },
        {
          title: "CRM Integration & Automations",
          description:
            "Native connection between your pages and WhatsApp or your sales team's CRM. We automate processes so leads are served in seconds and no sale is lost.",
        },
      ],
    },
    infrastructure: {
      eyebrow: "International Reach",
      title1: "Dominate",
      title2: "your market.",
      description:
        "Stop relying only on referrals or your neighborhood's audience. Our ad structure maps and attracts qualified buyers anywhere. You focus on delivering the product/service, we bring the scale.",
      mainStat: { value: "5", label: "Countries served" },
      mainStatText:
        "Validated strategies adapted to the cultural and economic reality of each region.",
      stats: [
        { value: "100%", label: "Focused on what puts money in your pocket." },
        { value: "24/7", label: "Capture machine running non-stop." },
      ],
      regionTag: "— SERVICE",
      regions: [
        { name: "Brazil", sublabel: "All regions" },
        { name: "United States", sublabel: "US market" },
        { name: "Europe", sublabel: "Ireland and Portugal" },
        { name: "Australia", sublabel: "Sydney" },
      ],
    },
    integrations: {
      eyebrow: "— Total Integration",
      title1: "Connect",
      title2: "everything.",
      description:
        "Your ads, your pages, and your WhatsApp integrated into a high-performance ecosystem. We automate the path from click to closing so your company sells every day.",
    },
    metrics: {
      title1: "Clients who",
      title2: "recommend Connect.",
    },
    testimonials: {
      badge: "5.0/5 • 150+ reviews",
    },
    contato: {
      eyebrow: "— Contact",
      title1: "Let's talk",
      title2: "about your project.",
      description:
        "Tell us where you want to go. Within a few hours you'll receive a free diagnosis and a tailored action plan for your business.",
      diferenciais: [
        { label: "ROI Focus", value: "Total focus on ROI and measurable results. (No guessing)." },
        { label: "Tailored", value: "Tailored strategy built from scratch for your business." },
        { label: "Close service", value: "Close, human service with direct access to the team." },
        { label: "Global vision", value: "Global understanding of the entrepreneur, adapted to any market." },
      ],
      form: {
        name: "Name *",
        namePlaceholder: "Your name",
        email: "Email *",
        emailPlaceholder: "you@company.com",
        phone: "Phone / WhatsApp",
        phonePlaceholder: "(51) 99458-6458",
        social: "@Social media",
        socialPlaceholder: "@yourcompany",
        company: "Company",
        companyPlaceholder: "Your company name (optional)",
        message: "Message *",
        messagePlaceholder: "Tell us about your business and where you want to go...",
        submit: "Send message",
        sending: "Sending...",
        sent: "✓ Message sent!",
        sentMessage: "✓ Thank you! We'll get in touch within 24 hours.",
        error: "Error sending. Try again or reach us on WhatsApp.",
      },
    },
    quemSomos: {
      eyebrow: "— About Us",
      title1: "Nice to meet you,",
      title2: "we are Connect.",
      paragraphs: [
        "We were born from practice. We don't believe in fluff, exaggerated technical jargon, or just staying in theory waiting for the 'perfect' moment.",
        "Our business is rolling up our sleeves, structuring what needs to be done, and optimizing the process for results. We see far beyond the tool: whether in traffic, design, or automations, our goal is to make your project grow safely.",
        "We are the right hand that speaks your language, simplifies the digital, and focuses on what really matters: growing your business.",
      ],
      scrollHint: "Scroll to explore",
    },
    cta: {
      eyebrow: "— Let's get started",
      title1: "Ready to make",
      title2: "your company",
      title3: "grow for real?",
      description:
        "Take the first step today. Get a free diagnosis and a tailored action plan for your business — no commitment, no fluff. Just strategy that works.",
      button1: "Chat on WhatsApp now",
      button2: "Schedule free diagnosis",
      trust: [
        "Response within 24h",
        "Serving Brazil and abroad",
        "No contracts, no setup fee",
      ],
    },
    footer: {
      description:
        "Digital marketing agency focused on real results. Strategy, paid traffic, and automations to make your company grow every day.",
      columns: {
        Contato: [
          "contato@connect.com.br",
          "WhatsApp: +55 51 99458-6458",
          "Serving Brazil and Abroad",
          "Mon–Fri, 9am to 6pm",
        ],
        Legal: ["Privacy", "Terms of Use", "Cookie Policy"],
      },
      copyright: "Connect. All rights reserved.",
      status: "Service active",
      tagline: "Made in Brazil for the world",
    },
  },
  ES: {
    nav: {
      metodo: "Método",
      servicos: "Servicios",
      depoimentos: "Testimonios",
      sobreNos: "Sobre Nosotros",
      contato: "Contacto",
      blog: "Blog",
      ctaButton: "Contacto",
    },
    hero: {
      eyebrow: "Agencia de Marketing Digital • Atención en Brasil y el Extranjero",
      title1: "Tu empresa ya tiene potencial.",
      title2: "Solo le falta la estrategia correcta para",
      words: ["crecer", "vender más", "tener más clientes"],
      stats: [
        { value: "+150", label: "Empresas transformadas" },
        { value: "-60%", label: "Costo de adquisición" },
        { value: "8x", label: "Retorno de inversión" },
      ],
    },
    features: {
      eyebrow: "Nuestra Esencia",
      title1: "Alianza para",
      title2: "resultados.",
      description:
        "Tu negocio no necesita más esfuerzo, necesita dirección. Diagnosticamos lo que frena tus resultados y creamos embudos completos del anuncio al sitio de alta conversión para hacer tu empresa vender todos los días, enfocándonos en el público correcto sea en Brasil o el extranjero.",
      card01: {
        number: "01",
        title: "Conversión de Punta a Punta",
        description:
          "Traer visitantes es solo la mitad del camino. Nuestra estructura conecta campañas validadas con páginas optimizadas. Filtramos a los curiosos y transformamos la atención de tu público en clientes reales y rentables.",
        statValue: "-60%",
        statLabel: "en costo de adquisición",
      },
    },
    howItWorks: {
      eyebrow: "El Método",
      title1: "Diagnóstico.",
      title2: "Ejecución.",
      title3: "Escala.",
      steps: [
        {
          number: "01",
          title: "Diagnóstico y Plan",
          subtitle: "tu estrategia",
          description:
            "Entendemos tu mercado y construimos un plan de acción a medida antes de invertir un solo real. Nada de soluciones genéricas para tu empresa.",
        },
        {
          number: "02",
          title: "Ejecución Directa",
          subtitle: "tus campañas",
          description:
            "Nos remangamos. Estructuramos páginas de alta conversión y ejecutamos tus anuncios con monitoreo en tiempo real.",
        },
        {
          number: "03",
          title: "Optimización y ROI",
          subtitle: "tus ganancias",
          description:
            "Medimos los datos, ajustamos los cuellos de botella y escalamos lo que funciona. El enfoque es poner clientes en tu embudo con previsibilidad y ganancia real.",
        },
      ],
    },
    security: {
      eyebrow: "— Lo Que Hacemos",
      title1: "Soluciones completas,",
      title2: "enfocadas en resultados.",
      description:
        "Conectamos tu negocio con los clientes correctos. Nuestro método integra posicionamiento de mercado, SEO estratégico y anuncios precisos que llevan al cliente ideal a tu empresa. Una estructura completa desarrollada exclusivamente para atraer a quien realmente busca tu servicio.",
      cards: [
        {
          title: "Posicionamiento Digital",
          description:
            "Alineamos la comunicación y la autoridad de tu marca para atraer leads calificados y filtrar a los curiosos antes del clic.",
        },
        {
          title: "Anuncios (Tráfico Pago)",
          description:
            "Creación, optimización y escalamiento de campañas en Google Ads y Meta Ads para alcanzar al público ideal en el momento exacto de compra.",
        },
        {
          title: "Sitios y Landing Pages",
          description:
            "Desarrollo de estructuras ultrarrápidas, enfocadas en la experiencia del usuario y diseñadas exclusivamente para transformar el clic del anuncio en facturación.",
        },
        {
          title: "Integración de CRM y Automatizaciones",
          description:
            "Conexión nativa entre tus páginas y el WhatsApp o CRM de tu equipo comercial. Automatizamos los procesos para que el lead sea atendido en segundos y no se pierda ninguna venta.",
        },
      ],
    },
    infrastructure: {
      eyebrow: "Alcance Internacional",
      title1: "Domina",
      title2: "tu mercado.",
      description:
        "Deja de depender solo de recomendaciones o del público de tu barrio. Nuestra estructura de anuncios mapea y atrae compradores calificados en cualquier lugar. Tú te enfocas en entregar el producto/servicio, nosotros traemos la escala.",
      mainStat: { value: "5", label: "Países de atención" },
      mainStatText:
        "Estrategias validadas y adaptadas a la realidad cultural y económica de cada región.",
      stats: [
        { value: "100%", label: "Enfoque en lo que pone dinero en tu caja." },
        { value: "24/7", label: "Máquina de captación funcionando sin parar." },
      ],
      regionTag: "— ATENCIÓN",
      regions: [
        { name: "Brasil", sublabel: "Todas las regiones" },
        { name: "Estados Unidos", sublabel: "Mercado americano" },
        { name: "Europa", sublabel: "Irlanda y Portugal" },
        { name: "Australia", sublabel: "Sydney" },
      ],
    },
    integrations: {
      eyebrow: "— Integración Total",
      title1: "Connect",
      title2: "everything.",
      description:
        "Tus anuncios, tus páginas y tu WhatsApp integrados en un ecosistema de alto rendimiento. Automatizamos el camino del clic hasta el cierre para que tu empresa venda todos los días.",
    },
    metrics: {
      title1: "Clientes que",
      title2: "recomiendan a Connect.",
    },
    testimonials: {
      badge: "5.0/5 • 150+ reseñas",
    },
    contato: {
      eyebrow: "— Contacto",
      title1: "Hablemos",
      title2: "sobre tu proyecto.",
      description:
        "Cuéntanos a dónde quieres llegar. En pocas horas recibirás un diagnóstico gratuito y un plan de acción a medida para tu negocio.",
      diferenciais: [
        { label: "Enfoque en ROI", value: "Enfoque total en ROI y resultados medibles. (Sin suposiciones)." },
        { label: "A medida", value: "Estrategia a medida construida desde cero para tu negocio." },
        { label: "Atención cercana", value: "Atención cercana, humana y acceso directo al equipo." },
        { label: "Visión global", value: "Comprensión global del emprendedor, adaptada a cualquier mercado." },
      ],
      form: {
        name: "Nombre *",
        namePlaceholder: "Tu nombre",
        email: "Email *",
        emailPlaceholder: "tu@empresa.com",
        phone: "Teléfono / WhatsApp",
        phonePlaceholder: "(51) 99458-6458",
        social: "@Redes sociales",
        socialPlaceholder: "@tuempresa",
        company: "Empresa",
        companyPlaceholder: "Nombre de tu empresa (opcional)",
        message: "Mensaje *",
        messagePlaceholder: "Cuéntanos sobre tu negocio y a dónde quieres llegar...",
        submit: "Enviar mensaje",
        sending: "Enviando...",
        sent: "✓ ¡Mensaje enviado!",
        sentMessage: "✓ ¡Gracias! Nos pondremos en contacto en 24 horas.",
        error: "Error al enviar. Intenta de nuevo o contáctanos por WhatsApp.",
      },
    },
    quemSomos: {
      eyebrow: "— Sobre Nosotros",
      title1: "Mucho gusto,",
      title2: "somos Connect.",
      paragraphs: [
        "Nacimos de la práctica. No creemos en rodeos, jerga técnica exagerada o quedarnos solo en la teoría esperando el momento 'perfecto'.",
        "Nuestro negocio es remangarnos, estructurar lo que hay que hacer y optimizar el proceso para dar resultados. Vemos mucho más allá de la herramienta: sea en tráfico, diseño o automatizaciones, nuestro objetivo es hacer crecer tu proyecto con seguridad.",
        "Somos la mano derecha que habla tu idioma, simplifica lo digital y se enfoca en lo que realmente importa: el crecimiento de tu negocio.",
      ],
      scrollHint: "Desplázate para explorar",
    },
    cta: {
      eyebrow: "— Empecemos",
      title1: "¿Listo para hacer",
      title2: "tu empresa",
      title3: "crecer de verdad?",
      description:
        "Da el primer paso hoy. Recibe un diagnóstico gratuito y un plan de acción a medida para tu negocio — sin compromiso, sin rodeos. Solo estrategia que funciona.",
      button1: "Hablar por WhatsApp ahora",
      button2: "Agendar diagnóstico gratuito",
      trust: [
        "Respuesta en 24h",
        "Atención en Brasil y el extranjero",
        "Sin contratos, sin tarifa de setup",
      ],
    },
    footer: {
      description:
        "Agencia de marketing digital enfocada en resultados reales. Estrategia, tráfico pago y automatizaciones para hacer crecer tu empresa todos los días.",
      columns: {
        Contato: [
          "contato@connect.com.br",
          "WhatsApp: +55 51 99458-6458",
          "Atención en Brasil y el Extranjero",
          "Lun–Vie, 9h a 18h",
        ],
        Legal: ["Privacidad", "Términos de Uso", "Política de Cookies"],
      },
      copyright: "Connect. Todos los derechos reservados.",
      status: "Atención activa",
      tagline: "Hecho en Brasil para el mundo",
    },
  },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("PT");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
