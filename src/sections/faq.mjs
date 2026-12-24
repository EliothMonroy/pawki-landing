const copy = {
  en: {
    eyebrow: 'COMMON QUESTIONS', title: 'Before you write.',
    questions: [
      ['How much does it cost?', 'It depends on what you need. We agree on the scope and the price before any work starts.'],
      ['How long does it take?', 'It depends on the scope. The timeline comes with the proposal. We start with the smallest version that is useful to you.'],
      ['Who owns the code?', 'We agree in writing, before we start, who owns the code, the accounts and the data.'],
      ['What happens after launch?', 'That depends on how much help you need. We agree on the support together.'],
      ['Do I need a finished plan first?', 'No. Just tell us how you work today and what slows you down.'],
    ],
  },
  es: {
    eyebrow: 'PREGUNTAS FRECUENTES', title: 'Antes de escribirnos.',
    questions: [
      ['¿Cuánto cuesta?', 'Depende de lo que necesites. Acordamos el alcance y el precio antes de empezar.'],
      ['¿Cuánto tarda?', 'Depende del alcance. Los tiempos vienen en la propuesta. Empezamos con la versión más pequeña que ya te sirva.'],
      ['¿De quién es el código?', 'Antes de empezar dejamos por escrito de quién son el código, las cuentas y los datos.'],
      ['¿Qué pasa después del lanzamiento?', 'Depende de cuánta ayuda necesites. Acordamos juntos el soporte.'],
      ['¿Necesito tener un plan listo?', 'No. Basta con que nos cuentes cómo trabajas hoy y qué te frena.'],
    ],
  },
};

export default lang => {
  const t = copy[lang];
  return `<section id="faq" class="faq section"><div class="wrap faq-layout"><div><p class="eyebrow">${t.eyebrow}</p><h2>${t.title}</h2></div><div class="faq-list">${t.questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></div></section>`;
};
