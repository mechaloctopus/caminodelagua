import { rippleDivider } from "../../tools/lib/art.mjs";
import { pageHeader, textLink } from "./partials.mjs";
import { logoImg } from "../../tools/lib/layout.mjs";

export const about = {
  key: "about",
  section: "about",
  path: { es: "es/nosotros/", en: "en/about/" },
  title: { es: "Nosotros", en: "About" },
  description: {
    es: "Misión, visión y valores de Camino del Agua A.C., asociación civil mexicana dedicada al patrimonio biocultural indígena.",
    en: "The mission, vision and values of Camino del Agua A.C., a Mexican civil association dedicated to Indigenous biocultural heritage.",
  },
  render(c) {
    const L = c.L;
    const values = [
      [L("Respeto", "Respect"), L("Cada pueblo es autoridad sobre su propia historia, su lengua y su conocimiento.", "Each people holds authority over its own story, language and knowledge.")],
      [L("Escucha", "Listening"), L("Antes de proponer, escuchamos. Las prioridades las definen las comunidades.", "Before proposing, we listen. Communities define the priorities.")],
      [L("Consentimiento", "Consent"), L("Nada se registra ni se publica sin autorización clara, libre e informada.", "Nothing is recorded or published without clear, free and informed permission.")],
      [L("Reciprocidad", "Reciprocity"), L("Lo que se comparte con nosotros regresa a quien lo compartió.", "What is shared with us returns to those who shared it.")],
      [L("Humildad", "Humility"), L("No hablamos en nombre de los pueblos originarios. Acompañamos.", "We do not speak for Indigenous peoples. We walk alongside.")],
      [L("Cuidado del agua", "Care for water"), L("El agua es el hilo que une lengua, memoria, territorio y vida.", "Water is the thread joining language, memory, territory and life.")],
    ];
    return `
${pageHeader(c, {
  kicker: L("Nosotros", "About us"),
  title: L("Un camino que se recorre en compañía", "A path walked in company"),
  lead: L("Camino del Agua A.C. es una asociación civil mexicana que acompaña el patrimonio biocultural de los pueblos originarios.", "Camino del Agua A.C. is a Mexican civil association that accompanies the biocultural heritage of Indigenous peoples."),
  seed: 5,
})}

<section class="section" aria-labelledby="story-title">
  <div class="container split split--wide-text">
    <div class="prose">
      <h2 id="story-title" class="visually-hidden">${L("Nuestra historia", "Our story")}</h2>
      <p class="lead">${L(
        "Nacimos de una convicción sencilla: las lenguas, los saberes y las tradiciones vivas de los pueblos originarios están unidos al agua y al territorio que los sostienen. Cuidar uno es cuidar los otros.",
        "We were born from a simple conviction: the languages, knowledge and living traditions of Indigenous peoples are bound to the water and territory that sustain them. To care for one is to care for the others."
      )}</p>
      <p>${L(
        "Trabajamos en colaboración con comunidades y personas portadoras de conocimiento, desde sus propias voces y prioridades. Documentamos solo lo que se nos autoriza, creamos espacios de diálogo entre culturas y buscamos que cada proyecto deje algo valioso en la comunidad que lo hace posible.",
        "We work in collaboration with communities and knowledge holders, guided by their own voices and priorities. We document only what we are authorised to, create spaces for dialogue between cultures, and seek to make sure every project leaves something of value in the community that makes it possible."
      )}</p>
    </div>
    <dl class="mv-list">
      <div>
        <dt class="kicker">${L("Misión", "Mission")}</dt>
        <dd>${L(
          "Acompañar y fortalecer el patrimonio biocultural de los pueblos originarios —lengua, memoria, conocimiento y territorio— con respeto a su autonomía.",
          "To accompany and strengthen the biocultural heritage of Indigenous peoples — language, memory, knowledge and territory — with respect for their autonomy."
        )}</dd>
      </div>
      <div>
        <dt class="kicker">${L("Visión", "Vision")}</dt>
        <dd>${L(
          "Culturas vivas y aguas cuidadas por las comunidades que las han guardado por generaciones, en diálogo con el mundo.",
          "Living cultures and waters cared for by the communities who have kept them for generations, in dialogue with the world."
        )}</dd>
      </div>
    </dl>
  </div>
</section>

<section class="section section--alt" aria-labelledby="values-title">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="kicker">${L("Valores", "Values")}</p>
        <h2 id="values-title">${L("Lo que guía nuestros pasos", "What guides our steps")}</h2>
      </div>
    </div>
    <ul class="values" role="list">
      ${values.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="how-title">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="kicker">${L("Cómo trabajamos", "How we work")}</p>
        <h2 id="how-title">${L("Principios de colaboración", "Principles of collaboration")}</h2>
      </div>
    </div>
    <ol class="principles" role="list">
      <li><div><h3>${L("Las comunidades deciden", "Communities decide")}</h3><p>${L("Qué se documenta, qué se comparte y de qué manera. El conocimiento sagrado o restringido no se publica.", "What is documented, what is shared and how. Sacred or restricted knowledge is not published.")}</p></div></li>
      <li><div><h3>${L("Cada voz es propia", "Every voice is its own")}</h3><p>${L("Distinguimos con claridad entre testimonio directo, traducción e interpretación.", "We clearly distinguish direct testimony, translation and interpretation.")}</p></div></li>
      <li><div><h3>${L("Lo documentado regresa", "What is documented returns")}</h3><p>${L("Los materiales vuelven a la comunidad que los hizo posibles.", "Materials return to the community that made them possible.")}</p></div></li>
      <li><div><h3>${L("Sin promesas vacías", "No empty promises")}</h3><p>${L("Hablamos solo de lo que existe. Lo que está en preparación se nombra así.", "We speak only of what exists. What is in preparation is named as such.")}</p></div></li>
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="org-title">
  <div class="container container--narrow center-block">
    ${logoImg(c.asset, "logo", "section-emblem section-logo", { alt: "Camino del Agua A.C.", eager: false })}
    <h2 id="org-title" class="visually-hidden">${L("La organización", "The organisation")}</h2>
    <p class="lead">${L(
      "Camino del Agua es una Asociación Civil (A.C.) mexicana. Publicaremos aquí la información institucional verificada a medida que esté disponible.",
      "Camino del Agua is a Mexican Civil Association (Asociación Civil, A.C.). Verified institutional information will be published here as it becomes available."
    )}</p>
    <p class="center-links">${textLink(c.link("work"), L("Nuestro trabajo", "Our work"))} ${textLink(c.link("contact"), L("Contacto", "Contact"))}</p>
  </div>
</section>`;
  },
};
