import poets from '@/data/poets.json';
import Link from 'next/link';

export default function Page() {
  return (
    <section>
      <h1>Poets</h1>
      <ul>
        {poets.map(poet => (
          <li key={poet.slug}><Link href={`/poets/${poet.slug}`}>{poet.name}</Link></li>
        ))}
      </ul>
    </section>
  );
}
