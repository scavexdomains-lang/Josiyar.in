import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
}) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs tracking-wide ${
          isDark ? "text-[#FAF8F1]/70" : "text-[#465A53]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={
              isDark ? "hover:text-[#E7CB78] transition-colors" : "hover:text-[#006B4B] transition-colors"
            }
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#D5AD3F]">
              /
            </span>
            {item.href ? (
              <Link
                href={item.href}
                className={
                  isDark
                    ? "hover:text-[#E7CB78] transition-colors"
                    : "hover:text-[#006B4B] transition-colors"
                }
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={isDark ? "text-[#E7CB78] font-medium" : "text-[#092F26] font-medium"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
