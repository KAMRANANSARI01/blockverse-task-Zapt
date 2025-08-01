// navItems.ts
export interface NavItem {
  title: string;
  link?: string;
  dropdown?: {
    title: string;
    link: string;
  }[];
}

export const navItems: NavItem[] = [
  { title: "Buy Crypto", link: "/buy-crypto" },
  { title: "Markets", link: "/markets" },
  {
    title: "Trade",
    dropdown: [
      { title: "Spot", link: "/trade/spot" },
      { title: "Margin", link: "/trade/margin" },
    ],
  },
  { title: "Futures", link: "/futures" },
  {
    title: "Earn",
    dropdown: [
      { title: "Staking", link: "/earn/staking" },
      { title: "Savings", link: "/earn/savings" },
    ],
  },
];
