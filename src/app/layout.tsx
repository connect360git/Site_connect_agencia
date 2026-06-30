import React from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const siteUrl = "https://connect.agenciabr";
const ogImage = `${siteUrl}/images/mundo-fundo.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Connect | Agência de Marketing Digital, Tráfego Pago e Posicionamento Digital",
    template: "%s | Connect Agência de Marketing",
  },
  description:
    "Agência de marketing digital especialista em tráfego pago (Google Ads e Meta Ads), posicionamento digital, copywriting e design. Criamos funis completos do anúncio ao site de alta conversão para empresas pequenas e médias no Brasil e exterior. Diagnóstico gratuito.",
  keywords: [
    "agência de marketing digital",
    "tráfego pago",
    "Google Ads",
    "Meta Ads",
    "Facebook Ads",
    "Instagram Ads",
    "posicionamento digital",
    "copywriting",
    "design de conversão",
    "landing page de alta conversão",
    "funil de vendas",
    "marketing digital Brasil",
    "agência de tráfego pago",
    "aquisição de clientes",
    "ROI marketing",
    "automação de marketing",
    "CRM",
    "WhatsApp Business",
    "marketing digital para pequenas empresas",
    "agência de marketing internacional",
  ],
  authors: [{ name: "Connect — Agência de Marketing Digital" }],
  creator: "Connect — Agência de Marketing Digital",
  publisher: "Connect — Agência de Marketing Digital",
  category: "Marketing Digital",
  applicationName: "Connect — Agência de Marketing Digital",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "pt-BR": siteUrl,
    },
  },
  openGraph: {
    title:
      "Connect | Agência de Marketing Digital, Tráfego Pago e Posicionamento Digital",
    description:
      "Especialista em tráfego pago (Google Ads e Meta Ads), posicionamento digital, copy e design. Funis completos do anúncio ao site de alta conversão para PMEs no Brasil e exterior. Diagnóstico gratuito.",
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Connect — Agência de Marketing Digital",
    images: [
      {
        url: ogImage,
        width: 2720,
        height: 811,
        alt: "Connect — Agência de Marketing Digital atuando no Brasil e exterior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Connect | Agência de Marketing Digital, Tráfego Pago e Posicionamento Digital",
    description:
      "Especialista em tráfego pago, posicionamento digital, copy e design. Funis completos do anúncio ao site de alta conversão para PMEs no Brasil e exterior.",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
    other: [
      {
        rel: "mask-icon",
        url: "/favicon.png",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "BR",
    "geo.placename": "Brasil",
    "geo.position": "-23.5505;-46.6333",
    "ICBM": "-23.5505; -46.6333",
    "theme-color": "#10e3dc",
    "msapplication-TileColor": "#10e3dc",
  },
};

export const viewport: Viewport = {
  themeColor: "#10e3dc",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD Structured Data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Connect — Agência de Marketing Digital",
  alternateName: "Connect Agência",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-connect.webp`,
  description:
    "Agência de marketing digital especialista em tráfego pago, posicionamento digital, copywriting e design para pequenas e médias empresas no Brasil e exterior.",
  foundingDate: "2024",
  areaServed: [
    { "@type": "Country", name: "Brasil" },
    { "@type": "Country", name: "Estados Unidos" },
    { "@type": "Country", name: "Portugal" },
    { "@type": "Country", name: "Irlanda" },
    { "@type": "Country", name: "Austrália" },
  ],
  knowsLanguage: ["pt-BR", "en"],
  email: "contato@connect.com.br",
  telephone: "+55 51 99458-6458",
  sameAs: [
    "https://www.instagram.com/connect.agenciabr/",
    "https://www.facebook.com/ConnectMarketingEUA/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55 51 99458-6458",
    contactType: "atendimento ao cliente",
    availableLanguage: ["Português", "Inglês"],
    areaServed: ["Brasil", "Internacional"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Connect — Agência de Marketing Digital",
  image: `${siteUrl}/images/mundo-fundo.webp`,
  url: siteUrl,
  telephone: "+55 51 99458-6458",
  email: "contato@connect.com.br",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
    addressRegion: "RS",
    addressLocality: "Brasil",
  },
  areaServed: [
    { "@type": "Country", name: "Brasil" },
    { "@type": "Country", name: "Estados Unidos" },
    { "@type": "Country", name: "Portugal" },
    { "@type": "Country", name: "Irlanda" },
    { "@type": "Country", name: "Austrália" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "150",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Marketing Digital",
  provider: {
    "@type": "Organization",
    name: "Connect — Agência de Marketing Digital",
    url: siteUrl,
  },
  areaServed: [
    { "@type": "Country", name: "Brasil" },
    { "@type": "Country", name: "Estados Unidos" },
    { "@type": "Country", name: "Portugal" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de Marketing Digital",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tráfego Pago (Google Ads e Meta Ads)",
          description:
            "Criação, otimização e escala de campanhas no Google Ads e Meta Ads para alcançar o público ideal no momento exato de compra.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Posicionamento Digital",
          description:
            "Alinhamos a comunicação e a autoridade da sua marca para atrair leads qualificados e filtrar os curiosos antes do clique.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sites e Landing Pages de Alta Conversão",
          description:
            "Desenvolvimento de estruturas ultra-rápidas, focadas na experiência do usuário e desenhadas para transformar o clique do anúncio em faturamento.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Integração de CRM e Automações",
          description:
            "Conexão nativa entre suas páginas e o WhatsApp ou CRM da sua equipe comercial para o lead ser atendido em segundos.",
        },
      },
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Início",
      item: siteUrl,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      </head>
      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
