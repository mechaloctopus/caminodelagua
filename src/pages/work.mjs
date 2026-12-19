import { esc, pick } from "../../tools/lib/util.mjs";
import { motif, waterArt, rippleDivider } from "../../tools/lib/art.mjs";
import { pageHeader, textLink, status } from "./partials.mjs";

export const work = {
  key: "work",
  section: "work",
  path: { es: "es/proyectos/", en: "en/projects/" },
  title: { es: "Nuestro trabajo", en: "Our work" },
  description: {
    es: "Proyectos de Camino del Agua: Pueblos del Agua, Nakawé, Círculos de la Palabra, Memoria Viva, Agua y Territorio y Educación Intercultural.",
    en: "Camino del Agua projects: Peoples of the Water, Nakawé, Circles of the Word, Living Memory, Water & Territory and Intercultural Education.",
  },
  render(c) {
    const L = c.L;
    return `
${pageHeader(c, {
  kicker: L("Nuestro trabajo", "Our work"),
  title: L("Iniciativas que nacen de la escucha", "Initiatives born from listening"),
  lead: L("Cada proyecto se construye con las comunidades. Indicamos con honestidad en qué etapa se encuentra.", "Each project is built with communities. We state honestly what stage each one is in."),
  seed: 9,
})}
<div class="container">
  ${c.projects.map((p, i) => `
  <article class="project" id="${p.id}" aria-labelledby="${p.id}-t">
    <div>${motif(p.motif)}</div>
    <div>
      <p class="kicker kicker--plain">${String(i + 1).padStart(2, "0")} · ${esc(pick(p.kind, c.lang))}</p>
      <h2 id="${p.id}-t">${esc(pick(p.title, c.lang))}</h2>
      <p>${status(c, p.status)}</p>
    </div>
    <div class="project-body">
      <p class="lead">${esc(pick(p.purpose, c.lang))}</p>
      ${p.objectives ? `<details class="disclosure">
        <summary>${L("Objetivos del proyecto", "Project objectives")}</summary>
        <div class="disclosure-body"><ul>${pick(p.objectives, c.lang).map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>
      </details>` : ""}
      ${p.flagship ? textLink(c.link("flagship"), L("Sobre el documental", "About the documentary")) : ""}
    </div>
  </article>`).join("")}
</div>
<section class="section quiet-line" aria-labelledby="collab-title">
  <div class="container container--narrow">
    ${rippleDivider()}
    <h2 id="collab-title" class="statement">${L("¿Quieres colaborar en alguno de estos caminos?", "Would you like to walk one of these paths with us?")}</h2>
    <p>${textLink(c.link("contact"), L("Conversemos", "Let’s talk"))}</p>
  </div>
</section>`;
  },
};

export const flagship = {
  key: "flagship",
  section: "work",
  path: { es: "es/proyectos/pueblos-del-agua/", en: "en/projects/peoples-of-the-water/" },
  title: { es: "Pueblos del Agua", en: "Peoples of the Water" },
  description: {
    es: "Pueblos del Agua: documental sobre el agua, la cultura y el territorio, contado desde las voces de las comunidades.",
    en: "Peoples of the Water: a documentary on water, culture and territory, told through the voices of communities.",
  },
  render(c) {
    const L = c.L;
    const p = c.projects.find((x) => x.id === "pueblos-del-agua");
    return `
${pageHeader(c, {
  kicker: `${L("Proyecto principal", "Flagship project")} · ${L("Documental", "Documentary")}`,
  title: L("Pueblos del Agua", "Peoples of the Water"),
  lead: esc(pick(p.purpose, c.lang)),
  seed: 13,
})}
<section class="section" aria-labelledby="synopsis-title">
  <div class="container split">
    <div class="prose">
      <p>${status(c, p.status)}</p>
      <h2 id="synopsis-title">${L("Sinopsis", "Synopsis")}</h2>
      <p class="lead">${L(
        "Ríos, manantiales, lagunas y mares guardan la memoria de quienes viven junto a ellos. Pueblos del Agua es un recorrido documental por esa relación: cómo el agua da forma a la lengua, a las ceremonias, al trabajo y a la manera de habitar el territorio.",
        "Rivers, springs, lagoons and seas hold the memory of those who live beside them. Peoples of the Water is a documentary journey through that relationship: how water shapes language, ceremony, work and ways of dwelling in a territory."
      )}</p>
      <p>${L(
        "El documental se construye junto con las comunidades participantes, que deciden qué se filma, qué se comparte y cómo se cuenta su historia.",
        "The film is made together with participating communities, who decide what is filmed, what is shared and how their story is told."
      )}</p>
      <details class="disclosure">
        <summary>${L("Lo que explora", "What it explores")}</summary>
        <div class="disclosure-body"><ul>
          <li>${L("El agua como fuente de vida, memoria y espiritualidad.", "Water as a source of life, memory and spirituality.")}</li>
          <li>${L("La relación entre lengua, territorio y conocimiento ecológico.", "The relationship between language, territory and ecological knowledge.")}</li>
          <li>${L("Las voces de mujeres, mayores y jóvenes que cuidan el agua.", "The voices of women, elders and young people who care for water.")}</li>
        </ul></div>
      </details>
      <details class="disclosure">
        <summary>${L("Cómo se hace", "How it is made")}</summary>
        <div class="disclosure-body"><ul>
          ${pick(p.objectives, c.lang).map((o) => `<li>${esc(o)}</li>`).join("")}
          <li>${L("No se revelan lugares sagrados ni conocimiento restringido.", "Sacred places and restricted knowledge are not revealed.")}</li>
        </ul></div>
      </details>
    </div>
    <div class="art-panel art-panel--water">${waterArt(23)}</div>
  </div>
</section>
<section class="section section--alt" aria-labelledby="updates-title">
  <div class="container container--narrow">
    <p class="kicker">${L("Avances", "Updates")}</p>
    <h2 id="updates-title">${L("El camino del documental", "The film’s journey")}</h2>
    <p class="lead muted">${L(
      "Compartiremos aquí avances, imágenes y fechas cuando estén confirmados y autorizados por las comunidades.",
      "We will share updates, images and dates here once they are confirmed and authorised by the communities."
    )}</p>
    <p>${textLink(c.link("contact"), L("Colaborar con el documental", "Collaborate on the film"))}</p>
  </div>
</section>`;
  },
};
