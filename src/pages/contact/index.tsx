import Head from "next/head";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "お問い合わせ",
  url: `${SITE_URL}/contact`,
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "ホーム", path: "/" },
  { name: "お問い合わせ", path: "/contact" },
]);

export default function Contact() {
  return (
    <>
      <Head>
        <title>お問い合わせ|東栄特殊鋼材株式会社</title>
        <JsonLd data={contactPageSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-8">
        <div className="text-xs tracking-widest text-steel-accent-700">
          CONTACT
        </div>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          お問い合わせ
        </h1>
        <div className="mt-10 grid items-start gap-11 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4.5">
            <div className="rounded-2xl bg-steel-neutral-100 p-8 shadow-steel-sm">
              <div className="text-xs tracking-widest text-steel-accent-700">
                お電話
              </div>
              <a
                href="tel:03-3654-2381"
                className="mt-1.5 block text-3xl font-bold"
              >
                03-3654-2381
              </a>
              <div className="mt-2.5 text-sm text-steel-neutral-700">
                FAX：03-3674-5261
                <br />
                担当：原達德
              </div>
            </div>
            <div className="rounded-2xl bg-steel-accent2-200 p-8">
              <p className="text-sm text-steel-accent2-900">
                価格、納期、鋼種、寸法など、どんなことでもお気軽にご相談ください。社員ー同ご連絡心よりお待ちしております。
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-steel-neutral-100 p-4.5 shadow-steel-sm">
            <iframe
              title="お問い合わせフォーム"
              src="https://docs.google.com/forms/d/e/1FAIpQLSdbX_flUQEwQJ0ZBsBIxZf-Wih9xnkK1nTyuqC_teTjYnZL0w/viewform?embedded=true"
              className="h-225 w-full rounded-xl border-0"
            >
              読み込んでいます…
            </iframe>
          </div>
        </div>
      </section>
    </>
  );
}
