/**
 * Grilla de modelos agrupada por marca: un subtítulo por marca ("Canestrari · 15 modelos") y sus tarjetas.
 * Con una sola marca (o ninguna) igual muestra el subtítulo si hay marca, para que se lea de quién es la línea.
 */
import { groupByBrand, type CatalogProduct } from "@/lib/catalog"
import { imageDims } from "@/lib/image-dims"
import { v2Ficha } from "@/lib/v2"

function ModelCard({ p }: { p: CatalogProduct }) {
  const photo = p.images.find((i) => i.src)
  return (
    <li className="v2-card">
      <a href={v2Ficha(p.slug)}>
        <span className="v2-card__photo">
          {photo && (
            <img
              src={photo.src}
              srcSet={photo.srcSet}
              sizes={photo.srcSet && "(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw"}
              alt={photo.alt || `${p.kind} ${p.name}`}
              loading="lazy"
              decoding="async"
              {...imageDims(photo.src)}
            />
          )}
        </span>
        <span className="v2-card__body">
          <span className="v2-card__kind">{p.brand ? `${p.brand} · ${p.kind}` : p.kind}</span>
          <span className="v2-card__name">{p.name}</span>
          <span className="v2-card__go">Ver ficha →</span>
        </span>
      </a>
    </li>
  )
}

export function ModelGrid({ list }: { list: CatalogProduct[] }) {
  const groups = groupByBrand(list)
  return (
    <div className="v2-brands">
      {groups.map((g) => (
        <section key={g.brand ?? "otros"} className="v2-brand" aria-label={g.brand ?? "Otros modelos"}>
          {(g.brand || groups.length > 1) && (
            <h3 className="v2-brand__head">
              {g.brand ?? "Otros"}
              <span>
                {g.list.length} {g.list.length === 1 ? "modelo" : "modelos"}
              </span>
            </h3>
          )}
          <ul className="v2-grid">
            {g.list.map((p) => (
              <ModelCard key={p.slug} p={p} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
