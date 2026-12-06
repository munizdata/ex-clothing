import Link from 'next/link';

export default function ProductCard({ p, showTag = false }) {
  return (
    <Link href={`/producto/${p.slug}`} className="card zoom">
      <div className="card__img r45">
        <img src={p.img} alt={p.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {showTag && <span className="card__tag">{p.tag}</span>}
      </div>
      <div className="card__meta"><span>{p.name}</span><span className="muted">[Precio]</span></div>
    </Link>
  );
}
