import type { ActivityTileData } from '../types';

export default function ActivityTile({ item }: { item: ActivityTileData }) {
  const content = (
    <>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <a className="tile-link" href="#events">See events <span>→</span></a>
    </>
  );

  return (
    <article className={item.featured ? 'tile feature' : 'tile'} tabIndex={0}>
      <div className="tile-slides" aria-hidden="true">
        {item.images.map((image) => (
          <img key={image.src} src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />
        ))}
      </div>
      {item.featured ? <div>{content}</div> : content}
    </article>
  );
}
