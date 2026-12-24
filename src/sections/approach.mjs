const copy = {
  en: {
    eyebrow: 'HOW WE WORK', title: 'You see the work<br>at every step.',
    steps: [
      ['Understand', 'You tell us how you work today and what slows you down. You get a proposal that says what we would build first, and its price, before any work starts.'],
      ['Build', 'We start with the smallest version that is useful. You try the parts as they are ready and tell us what to change.'],
      ['Launch and adjust', 'You start using it with your real orders and data. Together we see what works and what gets in the way, and agree on what comes next.'],
    ],
  },
  es: {
    eyebrow: 'CÓMO TRABAJAMOS', title: 'Ves el avance<br>en cada paso.',
    steps: [
      ['Entender', 'Nos cuentas cómo trabajas hoy y qué te frena. Antes de empezar, recibes una propuesta que dice qué construiríamos primero y cuánto cuesta.'],
      ['Construir', 'Empezamos con la versión más pequeña que ya te sirva. Pruebas cada parte cuando está lista y nos dices qué cambiar.'],
      ['Lanzar y ajustar', 'Empiezas a usarlo con tus pedidos y datos reales. Juntos vemos qué funciona y qué estorba, y acordamos qué sigue.'],
    ],
  },
};

export default lang => {
  const t = copy[lang];
  return `<section id="approach" class="approach section"><div class="wrap approach-layout"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><ol class="steps">${t.steps.map(([title, text], i) => `<li><span class="step-number">0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol></div></section>`;
};
