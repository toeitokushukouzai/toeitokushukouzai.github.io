import Head from "next/head";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import accessImage from "../../../public/access01.jpg";

const accessPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "アクセス",
  url: `${SITE_URL}/access`,
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "ホーム", path: "/" },
  { name: "アクセス", path: "/access" },
]);

const ROUTES = [
  {
    station: "都営新宿線 一之江駅（約7分）",
    lines: [
      "一之江駅前 京成バス「シャトルセブン環07（急行）」小岩駅行",
      "一之江駅前 京成バス「シャトルセブン環08（急行）」亀有駅行",
      "一之江駅前 都営バス「新小20」東新小岩四丁目行",
    ],
  },
  {
    station: "JR 小岩駅（約15分）",
    lines: [
      "小岩駅南口 京成バス「シャトルセブン環07（急行）」ディズニーリゾート行",
    ],
  },
  {
    station: "JR 新小岩駅（約15分）",
    lines: ["新小岩駅北口 都営バス「新小20」ー之江駅前行"],
  },
];

export default function Access() {
  return (
    <>
      <Head>
        <title>アクセス|東栄特殊鋼材株式会社</title>
        <JsonLd data={accessPageSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-8">
        <div className="text-xs tracking-widest text-steel-accent-700">
          ACCESS
        </div>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          アクセス
        </h1>
        <p className="mt-3.5 text-base">
          〒132-0022　東京都江戸川区大杉3丁目15番13号
        </p>
        <iframe
          title="会社所在地の地図"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.9239851196494!2d139.8804782943925!3d35.70348816401153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018864f08e2168b%3A0xe9c0edb8a445deb3!2z5p2x5qCE54m55q6K6Yu85p2Q77yI5qCq77yJ!5e0!3m2!1sja!2sjp!4v1534131934013"
          className="mt-6.5 h-105 w-full rounded-2xl border-0 shadow-steel-sm"
        />

        <div className="mt-12 grid items-start gap-11 sm:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h2 className="mb-2 font-heading text-xl font-bold">
              バスでお越しの方
            </h2>
            <p className="mb-6 text-base">
              全路線「大杉第二小学校前」バス停下車、徒歩5分。
            </p>
            <div className="flex flex-col gap-4">
              {ROUTES.map((r) => (
                <div
                  key={r.station}
                  className="rounded-2xl bg-steel-neutral-100 p-6 shadow-steel-sm"
                >
                  <div className="text-base font-bold text-steel-accent2-800">
                    {r.station}
                  </div>
                  <div className="mt-2.5 flex flex-col gap-1.5">
                    {r.lines.map((l) => (
                      <div key={l} className="text-sm text-steel-neutral-800">
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <h2 className="mt-10 mb-2 font-heading text-xl font-bold">
              お車でお越しの方
            </h2>
            <p className="text-base">京葉陸橋と環状7号線の交差点よりすぐ</p>
          </div>
          <Image
            src={accessImage}
            alt="外観"
            className="h-130 w-full rounded-2xl object-cover shadow-steel-md"
          />
        </div>
      </section>
    </>
  );
}
