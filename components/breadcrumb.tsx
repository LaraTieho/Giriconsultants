import Link from "next/link";

export function Breadcrumb({ page }: { page: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-brand-charcoal/90">
      <ol className="flex items-center gap-2">
        <li>
          <Link href="/" className="hover:text-brand-green">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-brand-charcoal">
          {page}
        </li>
      </ol>
    </nav>
  );
}
