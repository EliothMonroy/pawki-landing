import { site } from '../site.mjs';
import { arrow } from '../icons.mjs';

const copy = {
  en: {
    eyebrow: 'HAVE SOMETHING IN MIND?', title: 'Tell us what<br>you need.', body: 'A few lines about your business and what slows you down are enough to start.',
    action: 'Write us an email', address: 'Our email address', copy: 'Copy address', copied: 'Copied', selected: 'Address selected, ready to copy',
    subject: 'An idea for Pawki',
    message: ['Hi Pawki,', '', 'What my business does:', '', '', 'What I want to build or fix:', '', '', 'When I need it:', '', ''],
  },
  es: {
    eyebrow: '¿TIENES ALGO EN MENTE?', title: 'Cuéntanos qué<br>necesitas.', body: 'Para empezar, bastan unas líneas sobre tu negocio y lo que te frena.',
    action: 'Escríbenos un correo', address: 'Nuestro correo', copy: 'Copiar correo', copied: 'Copiado', selected: 'Correo seleccionado, listo para copiar',
    subject: 'Una idea para Pawki',
    message: ['Hola, Pawki:', '', 'A qué se dedica mi negocio:', '', '', 'Qué quiero crear o arreglar:', '', '', 'Para cuándo lo necesito:', '', ''],
  },
};

export default lang => {
  const t = copy[lang];
  const mailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(t.subject)}&amp;body=${encodeURIComponent(t.message.join('\r\n'))}`;
  return `<section id="contact" class="contact section wrap"><div class="contact-intro"><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2><p>${t.body}</p></div><div class="contact-actions"><a class="button primary" href="${mailto}">${t.action}${arrow}</a><p class="contact-label">${t.address}</p><div class="contact-address"><span class="contact-email">${site.contactEmail}</span><button type="button" class="copy-email" data-copy-email data-copied="${t.copied}" data-selected="${t.selected}" hidden>${t.copy}</button></div><p class="copy-status" aria-live="polite"></p></div></section>`;
};
