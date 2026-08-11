import { PRODUCTS } from "@/data/product";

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
