import Link from "next/link";
import { useRouter } from "next/router";
import type { FC } from "react";
import type { MenuItem } from "../Header";

export const Menu: FC<{ menuItems: MenuItem[] }> = ({ menuItems }) => {
  const router = useRouter();

  const activeTabClass =
    "rounded-full px-4 py-2 text-sm font-bold bg-steel-accent-200 text-steel-accent-800";
  const nonActiveTabClass =
    "rounded-full px-4 py-2 text-sm font-medium text-steel-neutral-800 hover:bg-steel-accent-200";

  const ListItems = menuItems.map((item) => {
    return (
      <li key={`MI-${item.id}`}>
        <Link
          href={item.path}
          className={
            router.pathname === item.path ? activeTabClass : nonActiveTabClass
          }
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return <ul className="flex flex-wrap gap-1.5">{ListItems}</ul>;
};
