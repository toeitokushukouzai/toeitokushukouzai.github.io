import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PRODUCT_GROUPS, PRODUCTS } from "@/data/product";
import { buildBreadcrumbSchema, productCollectionSchema } from "@/lib/schema";

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "ホーム", path: "/" },
  { name: "取り扱い製品", path: "/product" },
]);

export default function Product() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("すべて");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesGroup = group === "すべて" || p.group === group;
      const haystack =
        `${p.name} ${p.shapes} ${p.grades.join(" ")}`.toLowerCase();
      return matchesGroup && (!q || haystack.includes(q));
    });
  }, [query, group]);

  return (
    <>
      <Head>
        <title>取り扱い製品|東栄特殊鋼材株式会社</title>
        <JsonLd data={productCollectionSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-8">
        <div className="text-xs tracking-widest text-steel-accent-700">
          PRODUCTS
        </div>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          取り扱い製品
        </h1>
        <p className="mt-3 max-w-prose text-[15px]">
          鋼種名・形状・区分で検索できます。掲載以外の在庫もございます。お気軽にお問合せください。
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <input
            type="search"
            placeholder="鋼種名で検索（例：SKH51、SUS304、レーザー）"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-80 flex-1 rounded-full border-2 border-steel-neutral-300 bg-steel-neutral-100 px-6 py-3.5 text-base text-steel-text outline-none focus:border-steel-accent-400"
          />
          <div className="flex flex-wrap gap-2">
            {PRODUCT_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={
                  g === group
                    ? "rounded-full border border-steel-accent2-700 bg-steel-accent2-700 px-5 py-2.5 text-sm text-steel-neutral-100"
                    : "rounded-full border border-steel-neutral-300 bg-steel-neutral-100 px-5 py-2.5 text-sm text-steel-neutral-800 hover:bg-steel-neutral-200"
                }
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 text-sm text-steel-neutral-600">
          {filtered.length} 区分を表示中（全 {PRODUCTS.length} 区分）
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {filtered.map((p) => (
            <div
              key={p.name}
              className="flex flex-col gap-3.5 rounded-2xl bg-steel-neutral-100 p-7 shadow-steel-sm"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="font-heading text-xl font-bold">{p.name}</h3>
                <span className="rounded-full bg-steel-accent2-200 px-3.5 py-0.5 text-xs text-steel-accent2-800">
                  {p.group}
                </span>
              </div>
              {p.shapes && (
                <div className="text-sm text-steel-neutral-700">
                  形状：{p.shapes}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {p.grades.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-steel-neutral-300 bg-steel-bg px-3.5 py-1 text-sm"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-11 mb-20 flex flex-wrap items-center gap-8 rounded-2xl bg-steel-surface p-9 sm:p-11">
          <div className="min-w-65 flex-1">
            <h2 className="font-heading text-xl font-bold">
              その他在庫ございます。
            </h2>
            <p className="mt-2.5 text-base">
              お気軽にお問合せください。　担当：原達德
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:03-3654-2381"
              className="rounded-full bg-steel-accent px-7 py-3.5 text-base font-bold text-white hover:bg-steel-accent-600"
            >
              03-3654-2381
            </a>
            <Link
              href="/contact"
              className="rounded-full border-2 border-steel-accent-400 px-6 py-3 text-base font-bold text-steel-accent-700 hover:bg-steel-accent-100"
            >
              お問合せ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
