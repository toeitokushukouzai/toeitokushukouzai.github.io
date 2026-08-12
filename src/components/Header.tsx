import { Menu } from "./Header/Menu";

export type MenuItem = {
  id: string;
  label: string;
  path: string;
};

export const Header = () => {
  const menuItems = [
    { id: "Home", label: "ホーム", path: "/" },
    { id: "About", label: "会社概要", path: "/about" },
    { id: "Product", label: "取り扱い製品", path: "/product" },
    { id: "Contact", label: "お問い合わせ", path: "/contact" },
    { id: "Access", label: "アクセス", path: "/access" },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-steel-divider bg-steel-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-7 px-4 py-3 sm:px-8">
        <div className="mr-auto flex flex-col gap-0.5">
          <div className="font-heading text-lg tracking-wide sm:text-xl">
            東栄特殊鋼材株式会社
          </div>
          <div className="text-[11px] tracking-widest text-steel-accent2-700 sm:text-xs">
            ハガネ屋として半世紀 ／ 創業 昭和35年
          </div>
        </div>
        <Menu menuItems={menuItems} />
        <a
          href="tel:03-3654-2381"
          className="flex flex-col items-start rounded-full bg-steel-accent px-5 py-2 text-white shadow-steel-sm transition-colors hover:bg-steel-accent-600"
        >
          <span className="text-[10px] tracking-widest opacity-85">TEL</span>
          <span className="text-base font-bold leading-tight sm:text-lg">
            03-3654-2381
          </span>
        </a>
      </div>
    </header>
  );
};
