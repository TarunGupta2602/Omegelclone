import Link from 'next/link';

export default function RelatedLinks({ links }) {
  return (
    <nav aria-label="Related Barfi guides" className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">Related guides</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="font-medium text-pink-700 underline underline-offset-2 hover:text-pink-800">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
