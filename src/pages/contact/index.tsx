import Head from "next/head";

export default function Contact() {
  const questionaireStyle = {
    border: "none",
    padding: "0",
  };
  return (
    <>
      <Head>
        <title>連絡先|東栄特殊鋼材株式会社</title>
      </Head>
      <div className="container p-3">
        <iframe
          title="お問い合わせフォーム"
          src="https://docs.google.com/forms/d/e/1FAIpQLSdbX_flUQEwQJ0ZBsBIxZf-Wih9xnkK1nTyuqC_teTjYnZL0w/viewform?embedded=true"
          width="800"
          height="1500"
          style={questionaireStyle}
        >
          読み込んでいます…
        </iframe>
      </div>
    </>
  );
}
