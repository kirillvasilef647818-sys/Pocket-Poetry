import collections from '@/data/collections.json';
import poems from '@/data/poems.json';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return collections.map(c => ({ slug: c.slug }));
}

export default function Page({ params }: { params: { slug: string }}) {
  const collection = collections.find(c => c.slug === params.slug);
  if (!collection) return notFound();
  const items = poems.filter(p => collection.item_slugs.includes(p.slug));
  return (
    <article>
      <h1>{collection.title}</h1>
      <p>{collection.description}</p>
      <ul>
        {items.map(p => (<li key={p.slug}><a href={`/poems/${p.slug}`}>{p.title}</a></li>))}
      </ul>
    </article>
  );
}
