import type { NavItem } from "~/config/site";

export function NavLink({ item }: { item: NavItem }) {
  return (
    <a
      href={item.href}
      className="text-sm font-medium py-3 text-ink/80 hover:text-accent-light transition-colors"
    >
      {item.label}
    </a>
  );
}
