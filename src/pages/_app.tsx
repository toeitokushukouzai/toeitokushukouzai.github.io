import type { AppProps } from "next/app";
import "../app/globals.css";
import { Caprasimo, Zen_Maru_Gothic } from "next/font/google";
import Head from "next/head";
import { Footer } from "@/components/Footer";
import GoogleAnalytics from "@/components/Head/GoogleAnalytics";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const zenMaruGothic = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-body",
  display: "swap",
});

const caprasimo = Caprasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>鋼材卸売/切断販売|東栄特殊鋼材株式会社</title>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </Head>
      <GoogleAnalytics />
      <div
        className={`${zenMaruGothic.variable} ${caprasimo.variable} font-body flex min-h-screen flex-col bg-steel-bg text-steel-text`}
      >
        <Header />
        <main className="flex-1 bg-steel-bg">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;
