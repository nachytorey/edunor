/**
 * /modelos — índice de todos los modelos (lanchas y Polaris), agrupados por línea y, dentro de cada una, por marca. Cada tarjeta abre su ficha v2.
 */
import type { Metadata } from "next"
import { SectionTitle } from "@/components/v2/chrome"
import { ModelGrid } from "@/components/v2/model-grid"
import { cuatriciclos, lanchas } from "@/lib/catalog"
import { shareMeta } from "@/lib/site"

const title = "Modelos | Edunor Náutica"
const description = "Todos los modelos de lanchas y Polaris de Edunor Náutica, con fotos y consulta directa."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...shareMeta({ title, description, path: "/modelos" }),
}

const LINES = [
  {
    slug: "embarcaciones",
    kicker: "Embarcaciones",
    title: "Lanchas",
    list: lanchas,
  },
  {
    slug: "polaris",
    kicker: "Polaris",
    title: "Cuatriciclos y UTV",
    list: cuatriciclos,
  },
]

export default function V2ModelosPage() {
  return (
    <div className="v2-catpage v2-wrap">
      <nav className="v2-tabs" aria-label="Líneas">
        {LINES.map((l) => (
          <a key={l.slug} href={`#${l.slug}`}>
            {l.kicker}
          </a>
        ))}
        <a href={`/generac`}>Generac</a>
      </nav>

      {LINES.map((l) => (
        <section key={l.slug} id={l.slug} className="v2-models-line" aria-labelledby={`v2-line-${l.slug}`}>
          <SectionTitle id={`v2-line-${l.slug}`} kicker={l.kicker}>
            {l.title} <em>({l.list.length})</em>
          </SectionTitle>
          <ModelGrid list={l.list} />
        </section>
      ))}
    </div>
  )
}
