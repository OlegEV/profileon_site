import type { Metadata } from "next";
import { Montserrat, Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Script from "next/script";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://profileon.ru"),
  title: "Поликарбонатные трубы — купить от производителя | Профилеон",
  description: "Поликарбонатные трубы для дома, хобби и творчества. Прозрачные, опаловые и белые трубы диаметром от 8 до 284 мм, крышки-заглушки в наличии. Российское производство, доставка по России.",
  keywords: ["поликарбонатные трубы", "прозрачные трубы", "трубы для аквариума", "трубы для светильников", "DIY", "творчество", "Профилеон", "российское производство"],
  authors: [{ name: "Профилеон" }],
  icons: {
    icon: "/logo.png",
  },
  alternates: {
    canonical: "https://profileon.ru",
  },
  openGraph: {
    title: "Профилеон — Поликарбонатные трубы",
    description: "Поликарбонатные трубы для дома, хобби и творчества. Прозрачность стекла и прочность пластика.",
    url: "https://profileon.ru",
    siteName: "Профилеон",
    type: "website",
    images: ["https://profileon.ru/many_tubes.jpeg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Профилеон",
  url: "https://profileon.ru",
  logo: "https://profileon.ru/logo.png",
  email: "info@profileon.ru",
  telephone: "+7 931 119-73-78",
  sameAs: ["https://www.ozon.ru/seller/profileon/"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Профилеон",
  url: "https://profileon.ru",
  inLanguage: "ru",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Чем режутся поликарбонатные трубы?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Поликарбонатные трубы легко режутся различными инструментами: ножовкой по металлу, электролобзиком, циркулярной пилой с мелкозубым диском, болгаркой с отрезным кругом. Для тонких труб можно использовать специальные ножницы для пластика. При резке рекомендуется использовать низкие обороты, чтобы избежать плавления краёв.",
      },
    },
    {
      "@type": "Question",
      name: "Как соединяются поликарбонатные трубы?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Существует несколько способов соединения: склеивание специальными клеями для поликарбоната, механическое соединение с помощью фитингов и муфт, сварка горячим воздухом (для опытных пользователей), соединение на саморезы или заклёпки. Для герметичных соединений рекомендуется использовать силиконовые герметики.",
      },
    },
    {
      "@type": "Question",
      name: "Чем отличается цвет опал и белый?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Опаловые трубы имеют коэффициент светопропускания 60-65% и визуально напоминают матовое стекло — они «светят», пропуская свет и создавая мягкое рассеянное свечение. Белые трубы более плотные с коэффициентом 50-55% — они «светятся», создавая равномерную подсветку без бликов. Белый цвет более насыщенный и непрозрачный.",
      },
    },
    {
      "@type": "Question",
      name: "Можно ли гнуть поликарбонатные трубы?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Да, поликарбонатные трубы можно гнуть при нагреве до температуры около 150-180°C. Для этого используют строительный фен или термопистолет. Важно нагревать трубу равномерно по всей длине изгиба. После остывания труба сохраняет заданную форму. При комнатной температуре трубы остаются жёсткими.",
      },
    },
    {
      "@type": "Question",
      name: "Какой срок службы поликарбонатных труб?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "При правильном подборе сырья с УФ-защитой и правильной эксплуатации поликарбонатные трубы не желтеют и не мутнеют в течение 10-15 лет и более. Срок службы зависит от условий эксплуатации: при использовании внутри помещений трубы служат значительно дольше, чем при постоянном воздействии прямых солнечных лучей.",
      },
    },
    {
      "@type": "Question",
      name: "Безопасны ли поликарбонатные трубы для аквариумов?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Да, поликарбонат экологически безопасен и не выделяет токсичных веществ. Он химически инертен к воде и безопасен для рыб и растений. Поликарбонат широко используется в аквариумистике для изготовления фильтров, переливов и декоративных элементов. Материал не влияет на pH воды и не содержит бисфенола-А в безопасных марках.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        {/* Yandex.Metrika counter */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=106948090', 'ym');

            ym(106948090, 'init', {
              ssr: true,
              webvisor: true,
              clickmap: true,
              ecommerce: "dataLayer",
              referrer: document.referrer,
              url: location.href,
              accurateTrackBounce: true,
              trackLinks: true
            });
          `}
        </Script>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/106948090"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        {/* /Yandex.Metrika counter */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${roboto.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
