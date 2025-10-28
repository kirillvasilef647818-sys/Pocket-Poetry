import collections from '@/data/collections.json';
import Link from 'next/link';

export default function Page() {
  return (
    <section>
      <h1>Collections</h1>
      <ul>
        {collections.map(c => (
          <li key={c.slug}>
            <Link href={`/collections/${c.slug}`}>{c.title}</Link> — {c.description}
          </li>
        ))}
      </ul>
    </section>
  );
}
