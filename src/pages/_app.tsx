import type { AppProps } from "next/app";
import "../app/globals.css";
import Head from "next/head";
import { Footer } from "@/components/Footer";
import GoogleAnalytics from "@/components/Head/GoogleAnalytics";
import { Header } from "@/components/Header";

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>鋼材卸売/切断販売|東栄特殊鋼材株式会社</title>
      </Head>
      <GoogleAnalytics />
      <Header />
      <main className="bg-my-bg">
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
};

export default App;
