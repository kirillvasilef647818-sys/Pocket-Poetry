import poets from '@/data/poets.json';
import poems from '@/data/poems.json';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return poets.map(p => ({ slug: p.slug }));
}

export default function Page({ params }: { params: { slug: string }}) {
  const poet = poets.find(p => p.slug === params.slug);
  if (!poet) return notFound();
  const works = poems.filter(poem => poem.poet?.slug === poet.slug);
  return (
    <article>
      <h1>{poet.name}</h1>
      <p>{poet.bio}</p>
      <h2>Works</h2>
      <ul>
        {works.map(w => (<li key={w.slug}><a href={`/poems/${w.slug}`}>{w.title}</a></li>))}
      </ul>
    </article>
  );
}
