import poems from '@/data/poems.json';
import Link from 'next/link';

export default function Page() {
  const latest = poems.slice(0, 3);
  return (
    <section>
      <h1>Pocket Poetry</h1>
      <p>Read, collect, and share poetry. This is a static preview.</p>
      <h2>Latest poems</h2>
      <ul>
        {latest.map(p => (
          <li key={p.slug}>
            <Link href={`/poems/${p.slug}`}>{p.title}</Link> — <em>{p.poet?.name}</em>
          </li>
        ))}
      </ul>
    </section>
  );
}
