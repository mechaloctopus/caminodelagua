import { esc, pick } from "../../tools/lib/util.mjs";
import { prophecyArt, sunsArt, dawnArt, continentArt, rippleDivider } from "../../tools/lib/art.mjs";
import { pageHeader, textLink } from "./partials.mjs";

export const prophecies = {
  key: "prophecies",
  section: "about",
  path: { es: "es/profecias/", en: "en/prophecies/" },
  title: { es: "Profecías", en: "Prophecies" },
  description: {
    es: "El Águila y el Cóndor, el Quinto Sol y la consigna de Cuauhtémoc: relatos que inspiran el camino de Camino del Agua.",
    en: "The Eagle and the Condor, the Fifth Sun and the message attributed to Cuauhtémoc: stories that inspire Camino del Agua.",
  },
  render(c) {
    const L = c.L;
    return `
${pageHeader(c, {
  kicker: L("Visión", "Vision"),
  title: L("Profecías que acompañan el camino", "Prophecies that accompany the path"),
  lead: L(
    "Muchos pueblos del continente guardan relatos sobre los ciclos del tiempo y el reencuentro de los caminos. Los compartimos como inspiración, con respeto a sus muchas versiones y sin hablar en nombre de quienes los custodian.",
    "Many peoples of this continent keep stories about the cycles of time and the reunion of paths. We share them as inspiration, respecting their many versions and without speaking for those who keep them."
  ),
  seed: 29,
})}

<article class="prophecy" aria-labelledby="eagle-condor">
  <div class="container prophecy-grid">
    <div class="art-panel prophecy-panel section--night">${prophecyArt()}</div>
    <div class="prose">
      <p class="kicker">I</p>
      <h2 id="eagle-condor">${L("El Águila y el Cóndor", "The Eagle and the Condor")}</h2>
      <p class="origin">${L("Relato asociado con pueblos andinos y amazónicos", "A story associated with Andean and Amazonian peoples")}</p>
      <p class="lead">${L(
        "Se cuenta que, hace mucho tiempo, los pueblos de la Tierra se separaron en dos caminos: el del Águila y el del Cóndor.",
        "It is told that, long ago, the peoples of the Earth divided onto two paths: that of the Eagle and that of the Condor."
      )}</p>
      <p>${L(
        "El camino del Águila se relaciona con la mente, la razón y la fuerza material; el del Cóndor, con el corazón, la intuición y la relación profunda con la Tierra. La profecía dice que llegaría un tiempo en que el Águila dominaría al Cóndor hasta casi hacerlo desaparecer. Pasado ese tiempo, se abriría la posibilidad de que ambos volaran juntos, en el mismo cielo, y de ese vuelo compartido naciera una nueva manera de estar en el mundo.",
        "The Eagle's path is related to the mind, reason and material strength; the Condor's, to the heart, intuition and a deep relationship with the Earth. The prophecy says a time would come when the Eagle would dominate the Condor until it nearly disappeared. After that time, the possibility would open for both to fly together, in the same sky, and from that shared flight a new way of being in the world would be born."
      )}</p>
      <p class="pull">${L(
        "No se trata de que uno venza al otro, sino de aprender a volar juntos.",
        "It is not about one defeating the other, but about learning to fly together."
      )}</p>
      <p>${L(
        "Algunas versiones contemporáneas suman al quetzal, ave de las tierras del centro, donde los vuelos del norte y del sur se encuentran. Para nosotros, desde México, esa imagen tiene un sentido especial: el centro como lugar de encuentro.",
        "Some contemporary versions add the quetzal, bird of the central lands, where the flights of north and south meet. For us, in Mexico, that image holds special meaning: the centre as a place of meeting."
      )}</p>
      <p class="provenance"><strong>${L("Sobre esta profecía.", "About this prophecy.")}</strong> ${L(
        "Se transmite de forma oral y existen muchas versiones; algunas la vinculan con ciclos de quinientos años, o <em lang=\"qu\">pachakuti</em>, el tiempo en que el mundo se voltea. Se ha difundido ampliamente en las últimas décadas a través de encuentros entre pueblos del continente. La presentamos como inspiración, no como enseñanza de un pueblo en particular.",
        "It is passed on orally and has many versions; some link it to cycles of five hundred years, or <em lang=\"qu\">pachakuti</em>, the time when the world turns over. It has spread widely in recent decades through gatherings of peoples across the continent. We present it as inspiration, not as the teaching of any one people."
      )}</p>
    </div>
  </div>
</article>

<article class="prophecy" aria-labelledby="fifth-sun">
  <div class="container prophecy-grid">
    <div class="art-panel">${sunsArt()}</div>
    <div class="prose">
      <p class="kicker">II</p>
      <h2 id="fifth-sun">${L("El Quinto Sol", "The Fifth Sun")}</h2>
      <p class="origin">${L("Cosmovisión mexica", "Mexica cosmovision")}</p>
      <p class="lead">${L(
        "Para los antiguos mexicas, el mundo ha atravesado distintas eras, o soles, cada una creada y concluida por las fuerzas del universo.",
        "For the ancient Mexica, the world has passed through several ages, or suns, each created and brought to an end by the forces of the universe."
      )}</p>
      <p>${L(
        "Vivimos en el Quinto Sol, <span lang=\"nah\">Nahui Ollin</span>, “Cuatro Movimiento”. Fuentes como la Leyenda de los Soles y la Piedra del Sol dan testimonio de esta visión del tiempo como ciclos de creación y renovación, en la que el equilibrio del mundo se sostiene con el esfuerzo y la reciprocidad de todos los seres.",
        "We live in the Fifth Sun, <span lang=\"nah\">Nahui Ollin</span>, “Four Movement”. Sources such as the Legend of the Suns and the Sun Stone bear witness to this vision of time as cycles of creation and renewal, in which the balance of the world is sustained by the effort and reciprocity of all beings."
      )}</p>
      <p>${L(
        "Nos recuerda que cada era pide responsabilidad: el equilibrio no se hereda, se cuida.",
        "It reminds us that every age asks for responsibility: balance is not inherited, it is tended."
      )}</p>
      <p class="provenance"><strong>${L("Sobre este relato.", "About this story.")}</strong> ${L(
        "Las fuentes coloniales y arqueológicas ofrecen versiones distintas del número y el orden de los soles. Compartimos aquí su sentido general.",
        "Colonial and archaeological sources give different versions of the number and order of the suns. We share its general meaning here."
      )}</p>
    </div>
  </div>
</article>

<article class="prophecy" aria-labelledby="cuauhtemoc">
  <div class="container prophecy-grid">
    <div class="art-panel">${dawnArt()}</div>
    <div class="prose">
      <p class="kicker">III</p>
      <h2 id="cuauhtemoc">${L("La consigna de Cuauhtémoc", "The message of Cuauhtémoc")}</h2>
      <p class="origin">${L("Memoria popular mexicana", "Mexican popular memory")}</p>
      <blockquote><p>${L(
        "Nuestro sol se ocultó, nuestro sol se ha perdido de vista… pero sabemos que otra vez volverá a salir, que otra vez nos alumbrará.",
        "Our sun has set, our sun has hidden its face… but we know it will rise again, that it will shine on us once more."
      )}</p></blockquote>
      <p>${L(
        "Este mensaje, atribuido a Cuauhtémoc, último <span lang=\"nah\">huey tlatoani</span> de Tenochtitlan, en 1521, habla de guardar en el corazón lo más querido —la lengua, la memoria, las costumbres— hasta que llegue el tiempo de volver a florecer.",
        "This message, attributed to Cuauhtémoc, the last <span lang=\"nah\">huey tlatoani</span> of Tenochtitlan, in 1521, speaks of keeping what is most dear — language, memory, customs — in the heart until the time comes to flourish again."
      )}</p>
      <p class="provenance"><strong>${L("Sobre este texto.", "About this text.")}</strong> ${L(
        "Circula ampliamente en México y se recita en ceremonias y escuelas; su origen histórico es objeto de debate. Lo compartimos por la esperanza que encierra.",
        "It circulates widely in Mexico and is recited at ceremonies and in schools; its historical origin is debated. We share it for the hope it carries."
      )}</p>
    </div>
  </div>
</article>

<section class="quiet-line" aria-labelledby="closing-title">
  <div class="container container--narrow">
    ${rippleDivider()}
    <h2 id="closing-title" class="statement">${L("Ninguna profecía sustituye la voz de los pueblos que la custodian.", "No prophecy replaces the voice of the peoples who keep it.")}</h2>
    <p class="muted center-text">${L("Si tu comunidad guarda un relato y desea compartirlo, será bajo sus propios términos.", "If your community keeps a story and wishes to share it, it will be on its own terms.")}</p>
    <p class="center-text">${textLink(c.link("contact"), L("Escríbenos", "Write to us"))}</p>
  </div>
</section>`;
  },
};

const REGIONS = [
  ["norte", { es: "Norte", en: "North" }, { es: "Isla Tortuga y el norte de México", en: "Turtle Island and northern Mexico" }],
  ["centro", { es: "Centro", en: "Centre" }, { es: "Mesoamérica y el Caribe", en: "Mesoamerica and the Caribbean" }],
  ["sur", { es: "Sur", en: "South" }, { es: "Andes, Amazonía y el Cono Sur", en: "Andes, Amazonia and the Southern Cone" }],
];

export const alliances = {
  key: "alliances",
  section: "about",
  path: { es: "es/alianzas/", en: "en/alliances/" },
  title: { es: "Alianzas", en: "Alliances" },
  description: {
    es: "Alianzas de Camino del Agua con pueblos, comunidades y organizaciones del norte, centro y sur de Abya Yala.",
    en: "Camino del Agua's alliances with peoples, communities and organisations of the north, centre and south of Abya Yala.",
  },
  render(c) {
    const L = c.L;
    const list = c.alliances.filter((a) => a.confirmed && a.publish);
    return `
${pageHeader(c, {
  kicker: L("Alianzas", "Alliances"),
  title: L("Pueblos del norte, del centro y del sur", "Peoples of the north, centre and south"),
  lead: L(
    "Camino del Agua crece en relación con pueblos, comunidades y organizaciones de Abya Yala. Cada alianza nace del diálogo y respeta la autonomía de quien participa.",
    "Camino del Agua grows in relationship with peoples, communities and organisations across Abya Yala. Each alliance is born from dialogue and respects the autonomy of those who take part."
  ),
  seed: 33,
})}
<section class="section" aria-labelledby="abya-yala">
  <div class="container split">
    <div class="art-panel">${continentArt()}</div>
    <div class="prose">
      <p class="kicker">Abya Yala</p>
      <h2 id="abya-yala">${L("Un solo continente, muchos pueblos", "One continent, many peoples")}</h2>
      <p>${L(
        "<span lang=\"cuk\">Abya Yala</span> es el nombre que el pueblo guna da al continente, “tierra en plena madurez”, y que hoy utilizan muchos movimientos indígenas para nombrar a las Américas desde su propia mirada.",
        "<span lang=\"cuk\">Abya Yala</span> is the name the Guna people give to the continent, “land in full maturity”, now used by many Indigenous movements to name the Americas from their own perspective."
      )}</p>
      <p>${L(
        "Como el agua, que corre de norte a sur sin reconocer fronteras, buscamos tejer relaciones de respeto mutuo entre pueblos que comparten la tarea de cuidar la vida.",
        "Like water, which flows from north to south without recognising borders, we seek to weave relationships of mutual respect between peoples who share the work of caring for life."
      )}</p>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="principles-title">
  <div class="container">
    <div class="section-head"><div><p class="kicker">${L("Acuerdos", "Agreements")}</p><h2 id="principles-title">${L("Cómo caminamos juntos", "How we walk together")}</h2></div></div>
    <ol class="principles" role="list">
      <li><div><h3>${L("Cada pueblo habla por sí mismo", "Each people speaks for itself")}</h3><p>${L("Una alianza no nos autoriza a representar a nadie.", "An alliance does not authorise us to represent anyone.")}</p></div></li>
      <li><div><h3>${L("Acuerdos claros", "Clear agreements")}</h3><p>${L("Lo que se hace en conjunto se acuerda en conjunto.", "What is done together is agreed together.")}</p></div></li>
      <li><div><h3>${L("Reciprocidad", "Reciprocity")}</h3><p>${L("Las alianzas se sostienen cuando todas las partes reciben y dan.", "Alliances endure when every party gives and receives.")}</p></div></li>
      <li><div><h3>${L("Nombres con permiso", "Names with permission")}</h3><p>${L("Cada pueblo u organización aparece aquí solo con su autorización y como desea ser nombrado.", "Each people or organisation appears here only with its permission, and as it wishes to be named.")}</p></div></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="circle-title">
  <div class="container">
    <div class="section-head"><div><p class="kicker">${L("El círculo", "The circle")}</p><h2 id="circle-title">${L("Quienes caminan con nosotros", "Those who walk with us")}</h2></div></div>
    ${list.length ? `<div class="alliance-regions">${REGIONS.map(([id, name, desc]) => {
      const items = list.filter((a) => a.region === id);
      if (!items.length) return "";
      return `<section class="alliance-region" aria-labelledby="r-${id}"><h3 id="r-${id}">${name[c.lang]} <span class="meta">· ${desc[c.lang]}</span></h3><ul role="list">${items.map((a) => `<li><span class="name">${a.url ? `<a href="${esc(a.url)}" rel="noopener noreferrer">${esc(pick(a.name, c.lang))}</a>` : esc(pick(a.name, c.lang))}</span>${pick(a.place, c.lang) ? `<span class="where">${esc(pick(a.place, c.lang))}</span>` : ""}</li>`).join("")}</ul></section>`;
    }).join("")}</div>` : `<div class="empty-state">
      <p class="serif">${L("Estamos acordando con cada pueblo la manera en que desea ser presentado.", "We are agreeing with each people how it wishes to be presented.")}</p>
      <p>${L("Sus nombres aparecerán aquí con su autorización.", "Their names will appear here with their permission.")}</p>
    </div>`}
  </div>
</section>

<section class="quiet-line" aria-labelledby="join-title">
  <div class="container container--narrow">
    ${rippleDivider()}
    <h2 id="join-title" class="statement">${L("¿Tu comunidad u organización desea caminar con nosotros?", "Would your community or organisation like to walk with us?")}</h2>
    <p class="center-text">${textLink(c.link("contact"), L("Iniciemos el diálogo", "Let’s begin a dialogue"))}</p>
  </div>
</section>`;
  },
};
