import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/schema";
import topImage from "../../public/top.jpg";

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "ホーム",
  url: SITE_URL,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const STOCK_GRADES = ["SKH51", "SUS440C", "SKS2", "SKD11", "SUJ2", "SUS420J2"];

const TROUBLES = [
  {
    n: "01",
    text: "特定の材質の平角材が欲しいのに、丸材しかないと言われた事はございませんか？",
  },
  { n: "02", text: "材料が素早く手に入らず、お困りではございませんか？" },
  {
    n: "03",
    text: "個人のお客様で、少量の鋼材が必要な際、購入に関してお困りの事はございませんか？",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <JsonLd data={homePageSchema} />
      </Head>
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 sm:grid-cols-2 sm:px-8 sm:pt-20">
        <div className="flex flex-col gap-6">
          <span className="self-start rounded-full bg-steel-accent2-200 px-4 py-1.5 text-sm text-steel-accent2-800">
            特殊鋼・非鉄・一般鋼材　卸売／切断販売
          </span>
          <h1 className="font-heading text-4xl font-bold leading-snug sm:text-5xl">
            はい、東栄です。
            <br />
            毎度ありがとうございます！
          </h1>
          <p className="max-w-prose text-base">
            東栄特殊鋼材株式会社は、特殊鋼を中心に非鉄、一般鋼材など、様々なブランドの、多様な鋼種を取り扱っております。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/product"
              className="rounded-full bg-steel-accent px-7 py-3 text-base font-bold text-white shadow-steel-sm transition-colors hover:bg-steel-accent-600"
            >
              取り扱い製品を見る
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-2 border-steel-accent-400 px-6 py-2.5 text-base font-bold text-steel-accent-700 transition-colors hover:bg-steel-accent-100"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-x-4 -top-6 bottom-6 rounded-[50%_46%_52%_48%] bg-steel-accent2-200" />
          <Image
            src={topImage}
            alt="東栄特殊鋼材 社屋"
            className="relative h-105 w-full rounded-2xl object-cover shadow-steel-lg"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-10 rounded-2xl bg-steel-surface p-8 sm:grid-cols-2 sm:p-12">
          <div>
            <div className="text-xs tracking-widest text-steel-accent-700">
              ALWAYS IN STOCK
            </div>
            <h2 className="mt-2 font-heading text-2xl font-bold">
              常時在庫の薄板
            </h2>
            <p className="mt-3 text-sm text-steel-neutral-800">
              機械工業用刃物などに使用される薄板を常に在庫しております。切断販売もおこなっております。
            </p>
            <p>
              <Link href="/product" className="text-steel-accent-700 underline">
                👉 取り扱い製品一覧はこちら
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap content-center gap-3">
            {STOCK_GRADES.map((g) => (
              <span
                key={g}
                className="rounded-full border border-steel-neutral-300 bg-steel-bg px-5 py-2.5 text-base font-bold text-steel-neutral-900"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-8">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">
          こんなこと、ございませんか？
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {TROUBLES.map((t) => (
            <div
              key={t.n}
              className="flex flex-col gap-4 rounded-2xl bg-steel-neutral-100 p-7 shadow-steel-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-steel-accent-200 font-heading text-lg text-steel-accent-800">
                {t.n}
              </span>
              <p className="text-sm">{t.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-lg leading-loose">
          弊社の目指すところは、様々なご要望に、柔軟に対応できるハガネ屋です。
          <br />
          価格、納期、鋼種、寸法など、どんなことでもお気軽にご相談ください。
          <br />
          社員ー同ご連絡心よりお待ちしております。
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-8">
        <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-steel-accent2-800 p-10 text-steel-neutral-100 sm:p-12">
          <div className="min-w-70 flex-1">
            <h2 className="font-heading text-2xl font-bold">
              お見積り・在庫のご確認
            </h2>
            <p className="mt-3 text-sm opacity-90">
              少量からのご相談も承ります。お電話またはフォームよりお気軽にどうぞ。
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="tel:03-3654-2381"
              className="rounded-full bg-steel-accent-400 px-7 py-3.5 text-base font-bold text-steel-accent-900 transition-colors hover:bg-steel-accent-300"
            >
              03-3654-2381
            </a>
            <Link
              href="/contact"
              className="rounded-full border-2 border-white/50 px-7 py-3 text-base font-bold text-steel-neutral-100 transition-colors hover:bg-white/10"
            >
              お問い合わせフォーム
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
