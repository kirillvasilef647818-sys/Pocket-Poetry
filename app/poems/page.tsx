import poems from '@/data/poems.json';
import Link from 'next/link';

export const metadata = { title: 'Poems' };

export default function Page() {
  return (
    <section>
      <h1>All Poems</h1>
      <ul>
        {poems.map(p => (
          <li key={p.slug}>
            <Link href={`/poems/${p.slug}`}>{p.title}</Link> — <em>{p.poet?.name}</em>
          </li>
        ))}
      </ul>
    </section>
  );
}
