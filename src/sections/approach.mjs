const copy = {
  en: { eyebrow: 'OUR APPROACH', title: 'A clear path from<br>“what if” to launch.', steps: [['Understand', 'We start with your idea, your users, and the problem worth solving.'], ['Shape & build', 'We turn the essentials into a working product, with you involved at every step.'], ['Launch & evolve', 'We help you launch, learn from real use, and decide what comes next.']] },
  es: { eyebrow: 'NUESTRA FORMA DE TRABAJAR', title: 'Un camino claro<br>de la idea al lanzamiento.', steps: [['Entender', 'Comenzamos con tu idea, tus usuarios y el problema que quieres resolver.'], ['Diseñar y construir', 'Convertimos lo esencial en un producto funcional, contigo en cada paso.'], ['Lanzar y evolucionar', 'Te acompañamos al lanzar, aprender del uso real y definir lo que sigue.']] },
};

export default lang => {
  const t = copy[lang];
  return `<section id="approach" class="approach section"><div class="wrap approach-layout"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><ol class="steps">${t.steps.map(([title, text], i) => `<li><span class="step-number">0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol></div></section>`;
};
