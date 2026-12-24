import { site } from '../site.mjs';
import { arrow } from '../icons.mjs';

const copy = {
  en: { eyebrow: 'HAVE SOMETHING IN MIND?', title: 'Great things start<br>with a conversation.', body: 'Tell us what you’re imagining. Let’s find the right way to build it.', action: 'Let’s build your idea', subject: 'An idea for Pawki' },
  es: { eyebrow: '¿TIENES ALGO EN MENTE?', title: 'Todo empieza<br>con una conversación.', body: 'Cuéntanos lo que imaginas. Encontremos la mejor forma de construirlo.', action: 'Hagamos realidad tu idea', subject: 'Una idea para Pawki' },
};

export default lang => {
  const t = copy[lang];
  return `<section id="contact" class="contact section wrap"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2><p>${t.body}</p></div><a class="button primary" href="mailto:${site.contactEmail}?subject=${encodeURIComponent(t.subject)}">${t.action}${arrow}</a></section>`;
};
