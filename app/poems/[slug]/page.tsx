import poems from '@/data/poems.json';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return poems.map(p => ({ slug: p.slug }));
}

export default function Page({ params }: { params: { slug: string }}) {
  const poem = poems.find(p => p.slug === params.slug);
  if (!poem) return notFound();
  return (
    <article>
      <h1>{poem.title}</h1>
      <p><em>{poem.poet?.name}</em></p>
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', lineHeight: 1.6 }}>{poem.body}</pre>
      <hr />
      <p><strong>Tags:</strong> {poem.tags?.join(', ')}</p>
    </article>
  );
}
