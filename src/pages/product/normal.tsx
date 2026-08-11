import Head from "next/head";
import { JsonLd } from "@/components/JsonLd";
import { PRODUCTS } from "@/data/product";
import { buildBreadcrumbSchema, productCollectionSchema } from "@/lib/schema";

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "ホーム", path: "/" },
  { name: "取り扱い製品", path: "/product" },
  { name: "常時在庫の薄板", path: "/product/normal" },
]);

export default function Product() {
  const trs = PRODUCTS.map((product) => {
    return (
      <tr key={product.name}>
        <td className="border">{product.name}</td>
        <td className="border">
          {product.shapes && `【${product.shapes}】\n`}
          {product.grades.join("，")}
        </td>
      </tr>
    );
  });
  return (
    <div className="container p-3">
      <Head>
        <title>取り扱い製品|東栄特殊鋼材株式会社</title>
        <JsonLd data={productCollectionSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>
      <table className="table-fixed border-collapse">
        <thead>
          <tr>
            <td className="border bg-steel-accent-200" colSpan={2}>
              取り扱い製品
            </td>
          </tr>
        </thead>
        <tbody>{trs}</tbody>
      </table>
    </div>
  );
}
