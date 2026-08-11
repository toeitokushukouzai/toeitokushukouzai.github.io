import Link from "next/link";

const NAV_ITEMS = [
  { id: "Home", label: "ホーム", path: "/" },
  { id: "About", label: "会社概要", path: "/about" },
  { id: "Product", label: "取り扱い製品", path: "/product" },
  { id: "Contact", label: "お問い合わせ", path: "/contact" },
  { id: "Access", label: "アクセス", path: "/access" },
];

export const Footer = () => {
  return (
    <footer className="mt-24 bg-steel-accent2-900 text-steel-neutral-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-8">
        <div>
          <div className="font-heading text-xl">東栄特殊鋼材株式会社</div>
          <div className="mt-3 text-sm opacity-80">
            〒132-0022　東京都江戸川区大杉3丁目15番13号
            <br />
            TEL 03-3654-2381　FAX 03-3674-5261
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.path}
              className="text-sm text-steel-neutral-200 hover:text-steel-accent-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="text-sm opacity-80">
          ハガネ屋として半世紀
          <br />
          創業 昭和35年3月
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs opacity-70 sm:px-8">
          Copyright © 東栄特殊鋼材株式会社 All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
