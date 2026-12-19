import { esc } from "../../tools/lib/util.mjs";
import { pageHeader } from "./partials.mjs";

export const contact = {
  key: "contact",
  section: "contact",
  path: { es: "es/contacto/", en: "en/contact/" },
  title: { es: "Contacto", en: "Contact" },
  description: {
    es: "Escribe a Camino del Agua A.C. para colaborar, proponer una alianza o hacer preguntas.",
    en: "Write to Camino del Agua A.C. to collaborate, propose an alliance or ask a question.",
  },
  render(c) {
    const L = c.L;
    const ct = c.site.contact || {};
    const endpoint = ct.endpoint || "";
    const live = Boolean(endpoint);
    const phone = ct.phone || {};
    const showPhone = phone.verified || c.drafts;
    const email = ct.emailVerified && ct.email;
    const msgs = {
      required: L("Este campo es obligatorio.", "This field is required."),
      email: L("Escribe un correo electrónico válido, por ejemplo nombre@dominio.com.", "Enter a valid email address, for example name@domain.com."),
      phone: L("Escribe un número de teléfono válido, con código de país si es posible.", "Enter a valid phone number, with country code if possible."),
      phoneRequired: L("Para devolverte la llamada necesitamos tu número de teléfono.", "We need your phone number to call you back."),
      privacy: L("Necesitamos tu consentimiento para responderte.", "We need your consent in order to reply."),
      summary: L("Revisa los campos marcados.", "Please check the highlighted fields."),
      sending: L("Enviando…", "Sending…"),
      success: L("Gracias. Tu mensaje fue recibido; te responderemos pronto.", "Thank you. Your message was received; we will reply soon."),
      failure: L("No pudimos enviar tu mensaje. Tu texto sigue aquí; intenta de nuevo en unos minutos.", "We could not send your message. Your text is still here; please try again in a few minutes."),
    };
    const dataMsgs = Object.entries(msgs).map(([k, v]) => `data-msg-${k}="${esc(v)}"`).join(" ");
    const subjects = [
      ["general", L("Consulta general", "General enquiry")],
      ["projects", L("Proyectos", "Projects")],
      ["partnerships", L("Alianzas y colaboraciones", "Alliances and partnerships")],
      ["volunteering", L("Voluntariado", "Volunteering")],
      ["media", L("Prensa y medios", "Press and media")],
      ["other", L("Otro", "Other")],
    ];

    return `
${pageHeader(c, {
  kicker: L("Contacto", "Contact"),
  title: L("Conversemos", "Let’s talk"),
  lead: L("Damos la bienvenida al diálogo, la colaboración y las preguntas.", "We welcome dialogue, collaboration and questions."),
  seed: 37,
})}
<section class="section">
  <div class="container contact-grid">
    <div>
      <h2 class="visually-hidden">${L("Formulario de contacto", "Contact form")}</h2>
      ${live ? "" : `<p class="notice" id="form-off">${L(
        "El formulario se activará en cuanto el servicio de envío esté verificado. Mientras tanto, no es posible enviar mensajes desde aquí.",
        "The form will be enabled once its delivery service has been verified. Until then, messages cannot be sent from here."
      )}</p>`}
      <form class="form" method="post" novalidate data-contact-form ${live ? `action="${esc(endpoint)}"` : `aria-describedby="form-off"`} ${dataMsgs}>
        <fieldset class="form" ${live ? "" : "disabled"}>
          <legend class="visually-hidden">${L("Tus datos y tu mensaje", "Your details and message")}</legend>
          <div class="form-status" role="status" aria-live="polite" data-form-status></div>
          <div class="field-row">
            <div class="field">
              <label for="f-name">${L("Nombre", "Name")}</label>
              <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="e-name" maxlength="120">
              <p class="field-error" id="e-name" data-error-for="name"></p>
            </div>
            <div class="field">
              <label for="f-email">${L("Correo electrónico", "Email")}</label>
              <input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="e-email" maxlength="200" spellcheck="false">
              <p class="field-error" id="e-email" data-error-for="email"></p>
            </div>
          </div>
          <fieldset class="field">
            <legend>${L("¿Cómo prefieres que te contactemos?", "How would you prefer us to contact you?")}</legend>
            <div class="choice-row">
              <label class="choice"><input type="radio" name="preferred_contact" value="email" checked> ${L("Correo electrónico", "Email")}</label>
              <label class="choice"><input type="radio" name="preferred_contact" value="phone"> ${L("Llamada telefónica", "Phone call")}</label>
            </div>
          </fieldset>
          <div class="field">
            <label for="f-phone">${L("Teléfono", "Phone")} <span class="optional" data-phone-optional>${L("(opcional)", "(optional)")}</span></label>
            <input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" aria-describedby="h-phone e-phone" maxlength="40">
            <p class="field-hint" id="h-phone">${L("Incluye el código de país, por ejemplo +52.", "Include the country code, for example +52.")}</p>
            <p class="field-error" id="e-phone" data-error-for="phone"></p>
          </div>
          <div class="field">
            <label for="f-subject">${L("Motivo", "Subject")}</label>
            <select id="f-subject" name="subject">
              ${subjects.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="f-message">${L("Mensaje", "Message")}</label>
            <textarea id="f-message" name="message" required aria-describedby="h-message e-message" maxlength="5000"></textarea>
            <p class="field-hint" id="h-message">${L("Por favor, no compartas información cultural sensible, médica o confidencial.", "Please do not share sensitive cultural, medical or confidential information.")}</p>
            <p class="field-error" id="e-message" data-error-for="message"></p>
          </div>
          <div class="field">
            <label class="choice"><input type="checkbox" name="privacy_ack" value="yes" required aria-describedby="e-privacy"> <span>${L("Acepto que usen mis datos solo para responder a este mensaje.", "I agree that my details will be used only to reply to this message.")} <a href="${c.link("privacy")}">${L("Privacidad", "Privacy")}</a></span></label>
            <p class="field-error" id="e-privacy" data-error-for="privacy_ack"></p>
          </div>
          <div class="hp-field" aria-hidden="true">
            <label for="f-hp">${L("No completes este campo", "Leave this field empty")}</label>
            <input id="f-hp" name="${esc(ct.honeypotField || "_gotcha")}" type="text" tabindex="-1" autocomplete="off">
          </div>
          <input type="hidden" name="language" value="${c.lang}">
          <div><button class="button" type="submit">${L("Enviar mensaje", "Send message")}</button></div>
        </fieldset>
      </form>
    </div>
    <aside class="contact-aside" aria-labelledby="ways-title">
      <h2 id="ways-title">${L("Otras formas de contacto", "Other ways to reach us")}</h2>
      <dl>
        ${email ? `<div><dt>${L("Correo", "Email")}</dt><dd><a href="mailto:${esc(email)}">${esc(email)}</a><br><small class="muted">${L("Abre tu aplicación de correo.", "Opens your email app.")}</small></dd></div>` : ""}
        ${showPhone ? `<div><dt>${L("Teléfono", "Phone")}</dt><dd>${phone.verified && phone.international ? `<a href="tel:${esc(phone.international)}">${esc(phone.display)}</a>` : esc(phone.display)}${phone.verified ? "" : `<span class="provisional">${L("Provisional · sin verificar", "Provisional · unverified")}</span>`}</dd></div>` : ""}
      </dl>
      ${!email && !showPhone ? `<p class="muted">${L("Pronto publicaremos nuestros datos de contacto verificados.", "Our verified contact details will be published soon.")}</p>` : ""}
      <div>
        <h2>${L("Colaboraciones", "Collaborations")}</h2>
        <p class="muted">${L("Si escribes en nombre de una comunidad u organización, cuéntanos un poco sobre ella y sobre lo que imaginas que podríamos hacer juntos.", "If you write on behalf of a community or organisation, tell us a little about it and what you imagine we might do together.")}</p>
      </div>
    </aside>
  </div>
</section>`;
  },
};

export const privacy = {
  key: "privacy",
  section: "privacy",
  path: { es: "es/privacidad/", en: "en/privacy/" },
  title: { es: "Privacidad", en: "Privacy" },
  description: {
    es: "Cómo trata este sitio la información de quienes lo visitan.",
    en: "How this site handles visitors’ information.",
  },
  render(c) {
    const L = c.L;
    return `
${pageHeader(c, {
  kicker: L("Privacidad", "Privacy"),
  title: L("Tu información", "Your information"),
  lead: L("Una explicación sencilla de lo que este sitio hace, y no hace, con tus datos.", "A plain explanation of what this site does, and does not do, with your data."),
  seed: 41,
  sun: false,
})}
<section class="section">
  <div class="container prose">
    <h2>${L("Lo que no hacemos", "What we do not do")}</h2>
    <ul>
      <li>${L("No usamos cookies, analítica, publicidad ni rastreadores.", "We use no cookies, analytics, advertising or trackers.")}</li>
      <li>${L("Las tipografías y los recursos del sitio se sirven desde el propio sitio, sin terceros.", "Fonts and site resources are served from the site itself, with no third parties.")}</li>
      <li>${L("Tu preferencia de modo claro u oscuro se guarda solo en tu navegador.", "Your light or dark mode preference is stored only in your browser.")}</li>
    </ul>
    <h2>${L("Formulario de contacto", "Contact form")}</h2>
    <p>${L(
      "El formulario de contacto todavía no está activo. Antes de activarlo publicaremos aquí nuestro aviso de privacidad completo, conforme a la legislación mexicana aplicable, indicando quién recibe tus datos, para qué se usan, cuánto tiempo se conservan y cómo ejercer tus derechos.",
      "The contact form is not active yet. Before it is enabled, we will publish our full privacy notice here, in accordance with applicable Mexican law, explaining who receives your data, what it is used for, how long it is kept and how to exercise your rights."
    )}</p>
    <h2>${L("Imágenes y testimonios", "Images and testimony")}</h2>
    <p>${L(
      "Las fotografías y voces que aparecen en este sitio se comparten con autorización. Si apareces en una imagen y deseas que se retire, escríbenos y la retiraremos.",
      "Photographs and voices on this site are shared with permission. If you appear in an image and would like it removed, write to us and we will remove it."
    )} <a href="${c.link("contact")}">${L("Contacto", "Contact")}</a></p>
  </div>
</section>`;
  },
};
