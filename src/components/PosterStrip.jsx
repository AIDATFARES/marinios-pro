import Image from 'next/image';

const posters = Array.from({ length: 20 }, (_, i) => `/images/posters/mr-poster-${String(i + 1).padStart(2, '0')}.webp`);
const rowA = posters.slice(0, 10);
const rowB = posters.slice(10);

function Row({ list, reverse, offset }) {
  const doubled = [...list, ...list];
  return (
    <div className={`poster-row${reverse ? ' poster-row--rev' : ''}`}>
      {doubled.map((src, i) => (
        <Image
          key={`${src}-${i}`}
          src={src}
          alt={i < list.length ? `Movie poster ${offset + i + 1} from the Marinios IPTV on-demand library` : ''}
          aria-hidden={i < list.length ? undefined : true}
          width={120}
          height={180}
          sizes="120px"
          loading="lazy"
          unoptimized
        />
      ))}
    </div>
  );
}

/** Two slow marquee rows of movie posters; pauses on hover, static and scrollable with reduced motion. */
export default function PosterStrip() {
  return (
    <div className="poster-band" aria-label="A sample of the movie and series library">
      <Row list={rowA} offset={0} />
      <Row list={rowB} reverse offset={10} />
    </div>
  );
}
