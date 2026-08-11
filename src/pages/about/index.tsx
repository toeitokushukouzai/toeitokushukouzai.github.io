import Head from "next/head";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import aboutImage from "../../../public/about01.jpg";
import aboutImage2 from "../../../public/about02.jpg";

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "会社概要",
  url: `${SITE_URL}/about`,
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "ホーム", path: "/" },
  { name: "会社概要", path: "/about" },
]);

const COMPANY_INFO = [
  { k: "社名", v: "東栄特殊鋼材株式会社" },
  { k: "代表取締役社長", v: "原 照一郎" },
  { k: "創業", v: "昭和35年3月" },
  { k: "本社", v: "〒132-0022 東京都江戸川区大杉3丁目15番13号" },
  { k: "電話", v: "03-3654-2381" },
  { k: "FAX", v: "03-3674-5261" },
  { k: "事業内容", v: "特殊鋼販売" },
  {
    k: "設備機械",
    v: "バンドソー切断機　PCSAW430（アマダ）／UGA330（大東精機）\n丸鋸切断機　TK5C-102GL（津根精機）\nクレーン 2.8t 1台／クレーン 2t 1台",
  },
  {
    k: "加入団体",
    v: "一般社団法人 全日本特殊鋼流通協会\n東京商工会議所\n公益社団法人 東京青年会議所",
  },
];

export default function About() {
  return (
    <>
      <Head>
        <title>会社概要|東栄特殊鋼材株式会社</title>
        <JsonLd data={aboutPageSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-8">
        <div className="text-xs tracking-widest text-steel-accent-700">
          ABOUT US
        </div>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          会社概要
        </h1>
        <div className="mt-11 grid items-start gap-12 sm:grid-cols-2">
          <div>
            <h2 className="mb-5 font-heading text-xl font-bold">ご挨拶</h2>
            <p className="mb-5 text-[15px]">
              皆様、こんにちは。
              <br />
              昭和35年創業の東栄特殊鋼材と申します。
              <br />
              ハイス鋼をはじめとする特殊鋼からステンレス、普通鋼、非鉄、一般鋼材など様々な鋼種を扱っております。
            </p>
            <p className="mb-5 text-[15px]">
              弊社は創業以来、一貫してハガネを生業として社歴を刻んで参りました。
            </p>
            <p className="mb-5 text-[15px]">
              これも偏に、世界に誇る匠の技を持つ、数多くのお客様から頂きましたご愛顧の賜物と深く感謝申し上げます。
            </p>
            <p className="mb-5 text-[15px]">
              これからも、お客様にご満足、ご信頼頂ける様、培われたノウハウを活かし、幅広い分野で多様なニーズにお応えできる会社を目指して精進して参ります。
            </p>
            <p className="mb-6 text-[15px]">
              今後とも、倍旧のご指導ご鞭撻を賜りますよう、お願い申し上げます。
            </p>
            <p className="text-right text-[15px]">
              東栄特殊鋼材株式会社
              <br />
              <span className="text-lg font-bold">
                代表取締役社長　原 照一郎
              </span>
            </p>
          </div>
          <Image
            src={aboutImage}
            alt="社屋"
            className="w-full rounded-2xl object-cover shadow-steel-md"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-8">
        <h2 className="mb-6 font-heading text-2xl font-bold">会社情報</h2>
        <div className="overflow-hidden rounded-2xl bg-steel-neutral-100 shadow-steel-sm">
          {COMPANY_INFO.map((row) => (
            <div
              key={row.k}
              className="grid grid-cols-[140px_1fr] gap-6 border-b border-steel-divider px-6 py-5 last:border-b-0 sm:grid-cols-[220px_1fr] sm:px-8"
            >
              <div className="text-sm font-bold text-steel-accent2-700">
                {row.k}
              </div>
              <div className="whitespace-pre-line text-[15px]">{row.v}</div>
            </div>
          ))}
        </div>
        <Image
          src={aboutImage2}
          alt="工場"
          className="mt-10 w-1/3 rounded-2xl object-cover"
        />
      </section>
    </>
  );
}
