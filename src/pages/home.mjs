import { esc, pick } from "../../tools/lib/util.mjs";
import { heroArt, rippleDivider, waterArt, prophecyArt, continentArt } from "../../tools/lib/art.mjs";
import { textLink, status, eventItem, albumCard } from "./partials.mjs";
import { logoImg } from "../../tools/lib/layout.mjs";

export const home = {
  key: "home",
  section: "home",
  path: { es: "", en: "en/" },
  title: { es: "El agua nos une", en: "Water connects us" },
  description: {
    es: "Asociación civil mexicana dedicada al patrimonio biocultural de los pueblos originarios: lengua, memoria, conocimiento, agua y territorio.",
    en: "A Mexican civil association dedicated to the biocultural heritage of Indigenous peoples: language, memory, knowledge, water and territory.",
  },
  render(c) {
    const L = c.L;
    const flagship = c.projects.find((p) => p.flagship);
    const others = c.projects.filter((p) => !p.flagship);
    const upcoming = c.upcoming.slice(0, 3);
    const latestAlbum = c.albums[0];

    return `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero-text">
    <p class="kicker">${L("Asociación civil · México", "Civil association · Mexico")}</p>
    <h1 id="hero-title">${L("El agua nos une.", "Water connects us.")}</h1>
    <p class="hero-sub">${L("Un camino de memoria, conocimiento y culturas vivas.", "A path of memory, knowledge and living cultures.")}</p>
    ${textLink(c.link("work"), L("Conoce nuestro trabajo", "Discover our work"))}
  </div>
  <div class="hero-art">${heroArt({ title: L("Ilustración: un río nace entre montañas bajo el sol", "Illustration: a river rising between mountains beneath the sun") })}</div>
</section>

<section class="section" aria-labelledby="mission-title">
  <div class="container split split--wide-text">
    <div>
      <p class="kicker" id="mission-title">${L("Quiénes somos", "Who we are")}</p>
      <p class="statement-lg serif">${L(
        "Camino del Agua es una asociación civil mexicana dedicada al patrimonio biocultural de los pueblos originarios: sus lenguas, sus tradiciones vivas, su conocimiento ancestral, el agua y el territorio.",
        "Camino del Agua is a Mexican civil association dedicated to the biocultural heritage of Indigenous peoples: their languages, living traditions, ancestral knowledge, water and territory."
      )}</p>
    </div>
    <div class="mission-aside">
      <p>${L(
        "Caminamos junto a las comunidades, desde sus propias voces y prioridades, y tendemos puentes de colaboración entre culturas.",
        "We walk alongside communities, guided by their own voices and priorities, and build bridges of collaboration between cultures."
      )}</p>
      ${textLink(c.link("about"), L("Nuestra historia", "Our story"))}
    </div>
  </div>
</section>

${flagship ? `
<section class="section section--water" aria-labelledby="flagship-title">
  <div class="container split">
    <div class="art-panel art-panel--water">${waterArt(11)}</div>
    <div>
      <p class="kicker">${L("Proyecto principal", "Flagship project")} · ${esc(pick(flagship.kind, c.lang))}</p>
      <h2 id="flagship-title">${esc(pick(flagship.title, c.lang))}</h2>
      <p class="lead">${esc(pick(flagship.purpose, c.lang))}</p>
      <p>${status(c, flagship.status)}</p>
      ${textLink(c.link("flagship"), L("Sobre el documental", "About the documentary"))}
    </div>
  </div>
</section>` : ""}

<section class="section" aria-labelledby="work-title">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="kicker">${L("Nuestro trabajo", "Our work")}</p>
        <h2 id="work-title">${L("Caminos que se cruzan", "Paths that meet")}</h2>
      </div>
      <p>${L("Lengua, memoria, territorio y educación: iniciativas que nacen de la escucha.", "Language, memory, territory and education: initiatives that begin with listening.")}</p>
    </div>
    <ol class="work-list" role="list">
      ${others.map((p, i) => `<li class="work-item"><a href="${c.link("work")}#${p.id}">
        <span class="work-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="work-title">${esc(pick(p.title, c.lang))}</span>
        <span class="work-summary">${esc(pick(p.purpose, c.lang))}</span>
        ${status(c, p.status)}
      </a></li>`).join("")}
    </ol>
  </div>
</section>

<section class="quiet-line" aria-label="${L("Principio", "Principle")}">
  <div class="container">
    ${rippleDivider()}
    <p class="statement">${L(
      "El agua guarda memoria. <em>La palabra lleva identidad.</em> El territorio sostiene la vida.",
      "Water holds memory. <em>The word carries identity.</em> Territory sustains life."
    )}</p>
  </div>
</section>

<section class="section section--night home-prophecy" aria-labelledby="prophecy-title">
  <div class="container split split--reverse">
    <div class="art-panel prophecy-panel">${prophecyArt()}</div>
    <div>
      <p class="kicker">${L("Visión", "Vision")}</p>
      <h2 id="prophecy-title">${L("Cuando el águila y el cóndor vuelen juntos", "When the eagle and the condor fly together")}</h2>
      <p>${L(
        "Una profecía compartida entre pueblos del continente habla del reencuentro de los caminos del norte y del sur. La escuchamos como un llamado a la colaboración.",
        "A prophecy shared among peoples of this continent speaks of the reunion of the paths of the north and the south. We hear it as a call to collaborate."
      )}</p>
      ${textLink(c.link("prophecies"), L("Profecías que acompañan el camino", "Prophecies that accompany the path"))}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="alliances-title">
  <div class="container split">
    <div class="art-panel art-panel--wide continent-panel">${continentArt()}</div>
    <div>
      <p class="kicker">${L("Alianzas", "Alliances")}</p>
      <h2 id="alliances-title">${L("Pueblos del norte, del centro y del sur", "Peoples of the north, centre and south")}</h2>
      <p>${L(
        "Nuestro trabajo crece en relación con pueblos y comunidades de Abya Yala, con respeto a la autonomía y la voz propia de cada uno.",
        "Our work grows in relationship with peoples and communities across Abya Yala, respecting each one's autonomy and voice."
      )}</p>
      ${textLink(c.link("alliances"), L("Conoce las alianzas", "About our alliances"))}
    </div>
  </div>
</section>

${upcoming.length ? `
<section class="section section--alt" aria-labelledby="events-title">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="kicker">${L("Encuentros", "Gatherings")}</p>
        <h2 id="events-title">${L("Próximos encuentros", "Upcoming gatherings")}</h2>
      </div>
      ${textLink(c.link("gatherings"), L("Ver todos", "View all"))}
    </div>
    <ul class="event-list" role="list">${upcoming.map((e) => eventItem(c, e)).join("")}</ul>
  </div>
</section>` : ""}

${latestAlbum ? `
<section class="section" aria-labelledby="gallery-title">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="kicker">${L("Galería", "Gallery")}</p>
        <h2 id="gallery-title">${L("Memoria de los encuentros", "Memory of our gatherings")}</h2>
      </div>
      ${textLink(c.link("gallery"), L("Todos los álbumes", "All albums"))}
    </div>
    ${albumCard(c, latestAlbum, { level: 3 })}
  </div>
</section>` : ""}

<section class="section section--tight contact-invite" aria-labelledby="invite-title">
  <div class="container container--narrow">
    ${logoImg(c.asset, "emblem", "section-emblem", { eager: false })}
    <h2 id="invite-title" class="serif">${L("Damos la bienvenida al diálogo, la colaboración y las preguntas.", "We welcome dialogue, collaboration and questions.")}</h2>
    ${textLink(c.link("contact"), L("Escríbenos", "Write to us"))}
  </div>
</section>`;
  },
};
