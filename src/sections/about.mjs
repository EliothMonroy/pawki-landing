const copy = {
  en: {
    eyebrow: 'WHO IS BEHIND PAWKI', title: 'Hi, I’m Elioth Monroy.',
    paragraphs: ['I’m the person behind Pawki Technologies. When you write to us, you get in touch with me directly.', 'The demos on this site are our own work, built so you can see what we make. They are not client projects.'],
  },
  es: {
    eyebrow: 'QUIÉN ESTÁ DETRÁS DE PAWKI', title: 'Hola, soy Elioth Monroy.',
    paragraphs: ['Soy la persona detrás de Pawki Technologies. Cuando nos escribes, te comunicas directamente conmigo.', 'Las demos de este sitio son trabajo propio, para que veas lo que hacemos. No son proyectos de clientes.'],
  },
};

export default lang => {
  const t = copy[lang];
  return `<section id="about" class="about section wrap"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><div class="about-text">${t.paragraphs.map(text => `<p>${text}</p>`).join('')}</div></section>`;
};
