// import ReactQueryProvider from "../../../utils/providers/react-query-provider";
import ScrollHandler from "../../components/scrollHandler";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { Noto_Sans_Arabic, Poppins } from "next/font/google";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-noto-sans-arabic",
});

const geist = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-geist",
});

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const dir = locale === "ar" ? "rtl" : "ltr";

  const fontClass =
    locale === "ar" ? notoSansArabic.className : geist.className;

  return (
    <html lang={locale} dir={dir} className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={`${fontClass}`}>
        {/* <ReactQueryProvider> */}
        <ScrollHandler />

        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {/* </ReactQueryProvider> */}
      </body>
    </html>
  );
}
