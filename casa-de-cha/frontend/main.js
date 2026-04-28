/* ─── CASA DE CHÁ — main.js ─────────────────────── */

/* ── TRANSLATIONS ─────────────────────────────────── */
const TRANSLATIONS = {
  pt: {
    'nav.arquitetura': 'Arquitetura',
    'nav.gastronomia': 'Gastronomia',
    'nav.design': 'Design',
    'nav.visitar': 'Visitar',
    'nav.reservar': 'Reservar',
    'nav.login': 'Login',
    'hero.eyebrow': 'Oscar Niemeyer · 1966 · Praça dos Três Poderes',
    'hero.line1': 'Onde a Arquitetura',
    'hero.line2': 'se torna',
    'hero.line3': 'Experiência',
    'hero.sub': 'Uma experiência gastronômica genuinamente brasileira no coração do modernismo de Brasília.',
    'hero.cta': 'Descobrir',
    'hero.cornertag': 'Patrimônio IPHAN',
    'label.arquitetura': 'Arquitetura',
    'label.experiencia': 'A Experiência',
    'label.gastronomia': 'Gastronomia',
    'label.design': 'Design & Identidade',
    'label.visitar': 'Como Visitar',
    'label.reservas': 'Eventos & Reservas',
    'title.arquitetura': 'Uma obra<br><em>semienterrada</em><br>no tempo',
    'title.experiencia': 'O horizonte<br>como<br><em>moldura</em>',
    'title.gastronomia': 'O Brasil<br>em cada <em>prato</em>',
    'title.design': 'O espaço como<br><em>obra total</em>',
    'title.visitar': 'Planeje sua<br><em>visita</em>',
    'title.reservas': 'Reserve o espaço<br>para o seu <em>evento</em>',
    'manifesto.quote': 'Projetada para ser atemporal.<br><em>Inaugurada para ser vivida.</em>',
    'manifesto.body': 'Em 1966, Niemeyer concebeu um espaço que dialoga com o céu de Brasília. Em 2024, o Senac-DF devolveu ao lugar a sua vocação mais profunda: reunir pessoas ao redor do que há de melhor na cultura e na gastronomia brasileira.',
    'arq.body1': 'Projetada entre 1965 e 1966 por Oscar Niemeyer, a Casa de Chá é um dos poucos edifícios em Brasília concebidos para uso civil e cultural na Praça dos Três Poderes — o coração cívico e simbólico do país.',
    'arq.body2': 'Semienterrada, com janelas ao longo de toda a sua extensão, o projeto cria uma visão livre do horizonte que gera uma sensação única de leveza e flutuação — como se o espaço repousasse sobre a paisagem.',
    'arq.quote': '"Uma sensação de leveza e flutuação — como se o espaço pertencesse ao horizonte."',
    'stat.convidados': 'convidados\npor sessão',
    'stat.horas': 'horas de\nexperiência',
    'stat.anos': 'anos de\nhistória',
    'gastro.intro': 'Assinado pelo chef Gil Guimarães, o cardápio é uma viagem sensorial pelos biomas brasileiros — do Cerrado à Amazônia, da Caatinga ao Pantanal. Uma culinária contemporânea que honra a diversidade e a profundidade da cultura nacional.',
    'gastro.tag.almoco': 'Almoço',
    'gastro.tag.cha': 'Chás',
    'gastro.tag.lanches': 'Lanches',
    'gastro.card1.title': 'Meridiano Brasileiro',
    'gastro.card1.desc': 'Uma curadoria de sabores que atravessa os cinco biomas nacionais, reimaginados com técnica contemporânea.',
    'gastro.card2.title': 'Rituais de Infusão',
    'gastro.card2.desc': 'Seleção exclusiva de ervas e flores do Cerrado e arredores, preparados com ritual.',
    'gastro.card3.title': 'Entre Horas',
    'gastro.card3.desc': 'Bocados refinados que traduzem a hospitalidade brasileira em cada detalhe.',
    'gastro.chef.label': 'Curadoria gastronômica',
    'gastro.chef.desc': 'Referência da cozinha brasiliense contemporânea, com foco na representatividade dos ingredientes e culturas do Brasil.',
    'design.marca.title': 'A Marca',
    'design.marca.body': 'O logotipo foi criado pelo designer Paulo Raymundo como homenagem a Niemeyer. As letras são compostas com a própria caligrafia do arquiteto — como se ele mesmo tivesse assinado o espaço que concebeu.',
    'design.marca.detail': 'Design · Paulo Raymundo · Senac-DF',
    'design.mob.cap': 'Mobiliário',
    'design.mob.cap2': 'Poltronas Jean Gillon — Galeria Aquiles',
    'design.mob.title': 'Mobiliário Brasiliense',
    'design.mob.body': 'Em parceria com a Adepro-DF, o espaço foi mobilado com peças assinadas por designers locais. Um catálogo das obras documenta cada peça e seus criadores, celebrando o design produzido no coração do Brasil.',
    'design.mob.detail': 'Curadoria · Adepro-DF',
    'design.map.cap': 'Brasília Design',
    'design.map.cap2': 'Um mapa criativo da cidade',
    'design.mapa.title': 'Mapa Brasília Design',
    'design.mapa.body': 'Um guia turístico e criativo que conecta visitantes aos pontos culturais, arquitetônicos e de design da capital — transformando a visita em roteiro de descobertas.',
    'design.mapa.detail': 'Publicação · Senac-DF',
    'visitar.horarios': 'Horários',
    'visitar.localizacao': 'Localização',
    'visitar.reservas': 'Reservas',
    'visitar.contato': 'Contato',
    'visitar.note.duracao': 'Duração: 3h por sessão',
    'visitar.map': 'Ver no mapa →',
    'visitar.reserva_link': 'Solicitar reserva →',
    'visitar.hours.list': '<li>Terças-feiras</li><li>10h–13h</li><li>11h–14h</li><li>15h–18h</li><li>16h–19h</li>',
    'visitar.address': 'Praça dos Três Poderes<br>Brasília — DF<br>Ao lado do Palácio do Planalto',
    'visitar.reservas.desc': 'Espaço disponível para eventos corporativos exclusivos.',
    'visitar.guests': 'Até 35 convidados',
    'visitar.consumacao': 'Consumação mínima inclusa',
    'reservas.label.locacao': 'Locação',
    'reservas.label.consumacao': 'Consumação mínima',
    'reservas.label.disponibilidade': 'Disponibilidade',
    'reservas.body': 'Um ambiente único, de 35 lugares, com gastronomia assinada e uma das vistas mais icônicas de Brasília. Ideal para encontros corporativos que merecem ser inesquecíveis.',
    'btn.cardapio': 'Ver Cardápio Completo',
    'btn.whatsapp': 'Reservar via WhatsApp',
    'btn.email': 'Enviar e-mail',
    'footer.desc': 'Uma empresa pedagógica Senac-DF.<br>Gastronomia, design e memória na Praça dos Três Poderes.',
    'footer.nav.explorar': 'Explorar',
    'footer.nav.visita': 'Visita',
    'footer.nav.contato': 'Contato',
    'footer.nav.como': 'Como Visitar',
    'footer.nav.eventos': 'Eventos',
    'footer.bottom1': '© 2024 Casa de Chá — Senac-DF · Praça dos Três Poderes, Brasília',
    'footer.bottom2': 'Patrimônio arquitetônico tombado pelo IPHAN',
    'agent.label': 'Assistente',
    'agent.name': 'Assistente Virtual',
    'agent.status': 'Casa de Chá · Disponível',
    'agent.greeting1': 'Olá. Sou o assistente virtual da Casa de Chá.',
    'agent.greeting2': 'Posso ajudá-lo com informações sobre o espaço, horários, reservas, cardápio ou arquitetura. Como posso ajudar?',
    'agent.placeholder': 'Faça uma pergunta…',
    'chip.horarios': 'Horários',
    'chip.reservas': 'Reservas',
    'chip.cardapio': 'Cardápio',
    'chip.arquitetura': 'Arquitetura',
  },
  en: {
    'nav.arquitetura': 'Architecture',
    'nav.gastronomia': 'Gastronomy',
    'nav.design': 'Design',
    'nav.visitar': 'Visit',
    'nav.reservar': 'Reserve',
    'hero.eyebrow': 'Oscar Niemeyer · 1966 · Three Powers Square',
    'hero.line1': 'Where Architecture',
    'hero.line2': 'becomes',
    'hero.line3': 'Experience',
    'hero.sub': "A genuinely Brazilian gastronomic experience in the heart of Brasília's modernism.",
    'hero.cta': 'Discover',
    'hero.cornertag': 'IPHAN Heritage',
    'label.arquitetura': 'Architecture',
    'label.experiencia': 'The Experience',
    'label.gastronomia': 'Gastronomy',
    'label.design': 'Design & Identity',
    'label.visitar': 'Plan Your Visit',
    'label.reservas': 'Events & Reservations',
    'title.arquitetura': 'A work<br><em>half-buried</em><br>in time',
    'title.experiencia': 'The horizon<br>as a<br><em>frame</em>',
    'title.gastronomia': 'Brazil<br>in every <em>dish</em>',
    'title.design': 'The space as<br><em>a total work</em>',
    'title.visitar': 'Plan your<br><em>visit</em>',
    'title.reservas': 'Reserve the space<br>for your <em>event</em>',
    'manifesto.quote': 'Designed to be timeless.<br><em>Inaugurated to be lived.</em>',
    'manifesto.body': 'In 1966, Niemeyer conceived a space in dialogue with the skies of Brasília. In 2024, Senac-DF returned the venue to its deepest calling: bringing people together around the finest Brazilian culture and cuisine.',
    'arq.body1': 'Designed between 1965 and 1966 by Oscar Niemeyer, the Casa de Chá is one of the few buildings in Brasília conceived for civic and cultural use at Three Powers Square — the symbolic heart of the nation.',
    'arq.body2': 'Semi-underground, with windows running the entire length of the building, the design opens an unobstructed view of the horizon — creating a unique sense of lightness, as if the space were floating above the landscape.',
    'arq.quote': '"A feeling of lightness — as though the space belongs to the horizon."',
    'stat.convidados': 'guests\nper session',
    'stat.horas': 'hours of\nexperience',
    'stat.anos': 'years of\nhistory',
    'gastro.intro': "Signed by chef Gil Guimarães, the menu is a sensory journey through Brazil's biomes — from the Cerrado to the Amazon, from the Caatinga to the Pantanal. Contemporary cuisine that honours the diversity and depth of national culture.",
    'gastro.tag.almoco': 'Lunch',
    'gastro.tag.cha': 'Teas',
    'gastro.tag.lanches': 'Light Bites',
    'gastro.card1.title': 'Brazilian Meridian',
    'gastro.card1.desc': "A curation of flavours that traverses Brazil's five biomes, reimagined with contemporary technique.",
    'gastro.card2.title': 'Infusion Rituals',
    'gastro.card2.desc': 'Exclusive selection of herbs and flowers from the Cerrado and surroundings, prepared with ritual.',
    'gastro.card3.title': 'Between Hours',
    'gastro.card3.desc': 'Refined bites that translate Brazilian hospitality into every detail.',
    'gastro.chef.label': 'Gastronomic curation',
    'gastro.chef.desc': 'A reference in contemporary Brasília cuisine, with a focus on representing Brazilian ingredients and cultures.',
    'design.marca.title': 'The Brand',
    'design.marca.body': "The logo was created by designer Paulo Raymundo as a tribute to Niemeyer. The letters are composed using the architect's own handwriting — as if he had personally signed the very space he conceived.",
    'design.marca.detail': 'Design · Paulo Raymundo · Senac-DF',
    'design.mob.cap': 'Furniture',
    'design.mob.cap2': 'Jean Gillon armchairs — Galeria Aquiles',
    'design.mob.title': 'Brasília Furniture',
    'design.mob.body': 'In partnership with Adepro-DF, the space was furnished with pieces signed by local designers. A catalogue documents each piece and its creators, celebrating design produced in the heart of Brazil.',
    'design.mob.detail': 'Curation · Adepro-DF',
    'design.map.cap': 'Brasília Design',
    'design.map.cap2': 'A creative map of the city',
    'design.mapa.title': 'Brasília Design Map',
    'design.mapa.body': 'A tourist and creative guide connecting visitors to the cultural, architectural and design landmarks of the capital — turning a visit into a journey of discovery.',
    'design.mapa.detail': 'Publication · Senac-DF',
    'visitar.horarios': 'Opening Hours',
    'visitar.localizacao': 'Location',
    'visitar.reservas': 'Reservations',
    'visitar.contato': 'Contact',
    'visitar.note.duracao': 'Duration: 3h per session',
    'visitar.map': 'View on map →',
    'visitar.reserva_link': 'Request reservation →',
    'visitar.hours.list': '<li>Tuesdays</li><li>10am – 1pm</li><li>11am – 2pm</li><li>3pm – 6pm</li><li>4pm – 7pm</li>',
    'visitar.address': 'Three Powers Square<br>Brasília — DF<br>Next to Palácio do Planalto',
    'visitar.reservas.desc': 'Space available for exclusive corporate events.',
    'visitar.guests': 'Up to 35 guests',
    'visitar.consumacao': 'Minimum spend included',
    'reservas.label.locacao': 'Venue hire',
    'reservas.label.consumacao': 'Minimum spend',
    'reservas.label.disponibilidade': 'Availability',
    'reservas.body': 'A unique 35-seat venue with signature cuisine and one of the most iconic views in Brasília. Ideal for corporate gatherings that deserve to be unforgettable.',
    'btn.cardapio': 'View Full Menu',
    'btn.whatsapp': 'Reserve via WhatsApp',
    'btn.email': 'Send Email',
    'footer.desc': 'A Senac-DF teaching enterprise.<br>Gastronomy, design and memory at Three Powers Square.',
    'footer.nav.explorar': 'Explore',
    'footer.nav.visita': 'Visit',
    'footer.nav.contato': 'Contact',
    'footer.nav.como': 'How to Visit',
    'footer.nav.eventos': 'Events',
    'footer.bottom1': '© 2024 Casa de Chá — Senac-DF · Three Powers Square, Brasília',
    'footer.bottom2': 'Architectural heritage listed by IPHAN',
    'agent.label': 'Assistant',
    'agent.name': 'Virtual Assistant',
    'agent.status': 'Casa de Chá · Available',
    'agent.greeting1': 'Hello. I\'m the virtual assistant of Casa de Chá.',
    'agent.greeting2': 'I can help you with information about the space, opening hours, reservations, menu, or architecture. How can I help?',
    'agent.placeholder': 'Ask a question…',
    'chip.horarios': 'Hours',
    'chip.reservas': 'Reservations',
    'chip.cardapio': 'Menu',
    'chip.arquitetura': 'Architecture',
  },
  es: {
    'nav.arquitetura': 'Arquitectura',
    'nav.gastronomia': 'Gastronomía',
    'nav.design': 'Diseño',
    'nav.visitar': 'Visitar',
    'nav.reservar': 'Reservar',
    'hero.eyebrow': 'Oscar Niemeyer · 1966 · Plaza de los Tres Poderes',
    'hero.line1': 'Donde la Arquitectura',
    'hero.line2': 'se convierte en',
    'hero.line3': 'Experiencia',
    'hero.sub': 'Una experiencia gastronómica genuinamente brasileña en el corazón del modernismo de Brasilia.',
    'hero.cta': 'Descubrir',
    'hero.cornertag': 'Patrimonio IPHAN',
    'label.arquitetura': 'Arquitectura',
    'label.experiencia': 'La Experiencia',
    'label.gastronomia': 'Gastronomía',
    'label.design': 'Diseño e Identidad',
    'label.visitar': 'Cómo Visitar',
    'label.reservas': 'Eventos y Reservas',
    'title.arquitetura': 'Una obra<br><em>semienterrada</em><br>en el tiempo',
    'title.experiencia': 'El horizonte<br>como<br><em>marco</em>',
    'title.gastronomia': 'Brasil<br>en cada <em>plato</em>',
    'title.design': 'El espacio como<br><em>obra total</em>',
    'title.visitar': 'Planifica tu<br><em>visita</em>',
    'title.reservas': 'Reserva el espacio<br>para tu <em>evento</em>',
    'manifesto.quote': 'Diseñada para ser atemporal.<br><em>Inaugurada para ser vivida.</em>',
    'manifesto.body': 'En 1966, Niemeyer concibió un espacio que dialoga con el cielo de Brasilia. En 2024, Senac-DF devolvió al lugar su vocación más profunda: reunir personas alrededor de lo mejor de la cultura y gastronomía brasileña.',
    'arq.body1': 'Diseñada entre 1965 y 1966 por Oscar Niemeyer, la Casa de Chá es uno de los pocos edificios de Brasilia concebidos para uso civil y cultural en la Plaza de los Tres Poderes — el corazón cívico y simbólico del país.',
    'arq.body2': 'Semienterrada, con ventanas a lo largo de toda su extensión, el proyecto crea una visión libre del horizonte que genera una sensación única de ligereza y flotación — como si el espacio reposara sobre el paisaje.',
    'arq.quote': '"Una sensación de ligereza y flotación — como si el espacio perteneciera al horizonte."',
    'stat.convidados': 'invitados\npor sesión',
    'stat.horas': 'horas de\nexperiencia',
    'stat.anos': 'años de\nhistoria',
    'gastro.intro': 'Firmado por el chef Gil Guimarães, el menú es un viaje sensorial por los biomas brasileños — del Cerrado a la Amazonia, de la Caatinga al Pantanal. Una cocina contemporánea que honra la diversidad y la profundidad de la cultura nacional.',
    'gastro.tag.almoco': 'Almuerzo',
    'gastro.tag.cha': 'Tés',
    'gastro.tag.lanches': 'Bocados',
    'gastro.card1.title': 'Meridiano Brasileño',
    'gastro.card1.desc': 'Una curaduría de sabores que atraviesa los cinco biomas nacionales, reimaginados con técnica contemporánea.',
    'gastro.card2.title': 'Rituales de Infusión',
    'gastro.card2.desc': 'Selección exclusiva de hierbas y flores del Cerrado y sus alrededores, preparadas con ritual.',
    'gastro.card3.title': 'Entre Horas',
    'gastro.card3.desc': 'Bocados refinados que traducen la hospitalidad brasileña en cada detalle.',
    'gastro.chef.label': 'Curaduría gastronómica',
    'gastro.chef.desc': 'Referencia de la cocina brasiliense contemporánea, con enfoque en la representatividad de los ingredientes y culturas de Brasil.',
    'design.marca.title': 'La Marca',
    'design.marca.body': 'El logotipo fue creado por el diseñador Paulo Raymundo como homenaje a Niemeyer. Las letras están compuestas con la propia caligrafía del arquitecto — como si él mismo hubiese firmado el espacio que concibió.',
    'design.marca.detail': 'Diseño · Paulo Raymundo · Senac-DF',
    'design.mob.cap': 'Mobiliario',
    'design.mob.cap2': 'Sillones Jean Gillon — Galeria Aquiles',
    'design.mob.title': 'Mobiliario Brasiliense',
    'design.mob.body': 'En colaboración con Adepro-DF, el espacio fue amueblado con piezas firmadas por diseñadores locales. Un catálogo de las obras documenta cada pieza y sus creadores, celebrando el diseño producido en el corazón de Brasil.',
    'design.mob.detail': 'Curaduría · Adepro-DF',
    'design.map.cap': 'Brasília Design',
    'design.map.cap2': 'Un mapa creativo de la ciudad',
    'design.mapa.title': 'Mapa Brasília Design',
    'design.mapa.body': 'Una guía turística y creativa que conecta a los visitantes con los puntos culturales, arquitectónicos y de diseño de la capital — convirtiendo la visita en un recorrido de descubrimientos.',
    'design.mapa.detail': 'Publicación · Senac-DF',
    'visitar.horarios': 'Horarios',
    'visitar.localizacao': 'Ubicación',
    'visitar.reservas': 'Reservas',
    'visitar.contato': 'Contacto',
    'visitar.note.duracao': 'Duración: 3h por sesión',
    'visitar.map': 'Ver en mapa →',
    'visitar.reserva_link': 'Solicitar reserva →',
    'visitar.hours.list': '<li>Martes</li><li>10h – 13h</li><li>11h – 14h</li><li>15h – 18h</li><li>16h – 19h</li>',
    'visitar.address': 'Plaza de los Tres Poderes<br>Brasilia — DF<br>Junto al Palacio Presidencial',
    'visitar.reservas.desc': 'Espacio disponible para eventos corporativos exclusivos.',
    'visitar.guests': 'Hasta 35 invitados',
    'visitar.consumacao': 'Consumo mínimo incluido',
    'reservas.label.locacao': 'Alquiler',
    'reservas.label.consumacao': 'Consumo mínimo',
    'reservas.label.disponibilidade': 'Disponibilidad',
    'reservas.body': 'Un ambiente único, con 35 lugares, gastronomía firmada y una de las vistas más icónicas de Brasilia. Ideal para encuentros corporativos que merecen ser inolvidables.',
    'btn.cardapio': 'Ver Menú Completo',
    'btn.whatsapp': 'Reservar vía WhatsApp',
    'btn.email': 'Enviar correo',
    'footer.desc': 'Una empresa pedagógica Senac-DF.<br>Gastronomía, diseño y memoria en la Plaza de los Tres Poderes.',
    'footer.nav.explorar': 'Explorar',
    'footer.nav.visita': 'Visita',
    'footer.nav.contato': 'Contacto',
    'footer.nav.como': 'Cómo Visitar',
    'footer.nav.eventos': 'Eventos',
    'footer.bottom1': '© 2024 Casa de Chá — Senac-DF · Plaza de los Tres Poderes, Brasilia',
    'footer.bottom2': 'Patrimonio arquitectónico declarado por el IPHAN',
    'agent.label': 'Asistente',
    'agent.name': 'Asistente Virtual',
    'agent.status': 'Casa de Chá · Disponible',
    'agent.greeting1': 'Hola. Soy el asistente virtual de Casa de Chá.',
    'agent.greeting2': 'Puedo ayudarte con información sobre el espacio, horarios, reservas, menú o arquitectura. ¿Cómo puedo ayudarte?',
    'agent.placeholder': 'Haz una pregunta…',
    'chip.horarios': 'Horarios',
    'chip.reservas': 'Reservas',
    'chip.cardapio': 'Menú',
    'chip.arquitetura': 'Arquitectura',
  }
};

let currentLang = 'pt';

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.pt[key] ?? key;
}

function applyTranslations(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = t(key);
    if (text) {
      if (el.tagName === 'INPUT') el.placeholder = text;
      else el.innerHTML = text;
    }
  });

  /* Update stat labels (contain <br>) */
  document.querySelectorAll('[data-i18n-stat]').forEach(el => {
    const key = el.dataset.i18nStat;
    const text = t(key);
    if (text) el.innerHTML = text.replace('\n', '<br>');
  });

  /* Mark active language */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* Update html lang attr */
  document.documentElement.lang = lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'pt-BR';
}

/* ── READY ──────────────────────────────────────────── */
function ready(fn) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

ready(function () {
  /* ── LOADER (independent — runs first, no deps) ─ */
  const loader = document.getElementById('loader');
  let loaderDone = false;
  let initHeroReveal = function () {};   /* overridden below if GSAP available */

  function dismissLoader() {
    if (loaderDone) return;
    loaderDone = true;
    if (loader) loader.classList.add('hidden');
    initHeroReveal();
  }

  setTimeout(dismissLoader, 2200);      /* absolute maximum wait */
  window.addEventListener('load', function () { setTimeout(dismissLoader, 1200); });

  /* ── NAV REFS (declared early so anchor handler can use them) ── */
  const nav       = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  /* ── LENIS SMOOTH SCROLL ─────────────────────── */
  let lenis;
  try {
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.2,
        easing: function(t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        orientation: 'vertical',
        smooth: true,
      });

      (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);

      if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
      }

      /* Agent chat — prevent Lenis from intercepting mouse wheel */
      var agentMsgs = document.getElementById('agentMessages');
      if (agentMsgs) {
        agentMsgs.addEventListener('wheel', function(e) {
          e.stopPropagation();
        }, { passive: true });
      }
    }
  } catch (e) {
    console.warn('[Casa de Chá] Lenis init failed:', e);
    lenis = null;
  }

  /* ── SMOOTH ANCHOR NAVIGATION ─────────────────── */
  function smoothScrollTo(targetSelector) {
    var target = document.querySelector(targetSelector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 1.5,
        easing: function(t) { return 1 - Math.pow(1 - t, 4); },
        offset: -80,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (document.querySelector(href)) {
        e.preventDefault();
        smoothScrollTo(href);
        if (nav) nav.classList.remove('menu-open');
        if (navMenu) navMenu.classList.remove('open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ── GSAP SETUP ──────────────────────────────── */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      gsap.ticker.add(function(time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    /* Set initial hidden states via JS — CSS no longer hides these,
       so they are fully visible if GSAP/scripts fail to load */
    gsap.set('.hero__eyebrow, .hero__sub, .hero__cta', { opacity: 0, y: 20 });
    gsap.set('.hero__title .reveal-line', { opacity: 0, y: 40 });
    gsap.set('.reveal-up', { opacity: 0, y: 30 });

    /* Override the no-op — now runs the hero animation */
    initHeroReveal = function () {
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.hero__eyebrow',            { opacity: 1, y: 0, duration: 0.9, delay: 0.1 })
        .to('.hero__title .reveal-line', { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, '-=0.5')
        .to('.hero__sub',                { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
        .to('.hero__cta',                { opacity: 1, y: 0, duration: 0.7 }, '-=0.4');
    };

    /* ── PARALLAX ──────────────────────────────── */
    [['#heroBg', '#hero'], ['#expBg', '#experiencia']].forEach(([el, trigger]) => {
      const node = document.getElementById(el.slice(1));
      if (node) {
        gsap.to(node, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger, start: 'top top', end: 'bottom top', scrub: true }
        });
      }
    });

    const arqImg = document.getElementById('arqImg');
    if (arqImg) {
      gsap.to(arqImg, {
        yPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '.arquitetura', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }

    /* ── REVEAL-UP ─────────────────────────────── */
    gsap.utils.toArray('.reveal-up').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    /* ── MANIFESTO ─────────────────────────────── */
    gsap.from('.manifesto__quote p', {
      opacity: 0, y: 40, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.manifesto', start: 'top 75%', once: true }
    });
    gsap.from('.manifesto__body', {
      opacity: 0, y: 25, duration: 1, ease: 'power3.out', delay: 0.2,
      scrollTrigger: { trigger: '.manifesto', start: 'top 70%', once: true }
    });

    /* ── STATS COUNTER ─────────────────────────── */
    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      let triggered = false;
      ScrollTrigger.create({
        trigger: el, start: 'top 85%',
        onEnter: () => {
          if (triggered) return;
          triggered = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.val); }
          });
        }
      });
    });

    /* ── GASTRO CARDS ──────────────────────────── */
    gsap.from('.gastro__card', {
      opacity: 0, y: 40, stagger: 0.12, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.gastro__grid', start: 'top 82%', once: true }
    });

    /* ── FOOTER ────────────────────────────────── */
    gsap.from('.footer__brand', {
      opacity: 0, y: 30, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer', start: 'top 85%', once: true }
    });
    gsap.from('.footer__nav-col', {
      opacity: 0, y: 20, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer', start: 'top 80%', once: true }
    });

    /* Refresh after fonts swap in — prevents wrong trigger positions
       when Cormorant Garamond loads and shifts layout */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function() { ScrollTrigger.refresh(); });
    }

  } else {
    /* Fallback — show everything without animation */
    document.querySelectorAll('.reveal-up, .hero__eyebrow, .hero__sub, .hero__cta, .hero__title .reveal-line')
      .forEach(function(el) { el.style.opacity = '1'; el.style.transform = 'none'; });
    dismissLoader();
  }

  /* ── DRAG SCROLL (DESIGN TRACK) ──────────────── */
  initDragScroll();

  /* ── NAVIGATION ──────────────────────────────── */
  window.addEventListener('scroll', function() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (navToggle) {
    navToggle.addEventListener('click', function() {
      var open = nav.classList.toggle('menu-open');
      if (navMenu) navMenu.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ── THEME TOGGLE ────────────────────────────── */
  initTheme();

  /* ── LANGUAGE SWITCHER ───────────────────────── */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;
      applyTranslations(lang);
      /* Re-init agent greeting in new language */
      reinitAgentGreeting();
    });
  });

  /* ── CUSTOM CURSOR ───────────────────────────── */
  const cursorDot  = document.querySelector('.cursor__dot');
  const cursorRing = document.querySelector('.cursor__ring');

  if (cursorDot && cursorRing && window.matchMedia('(pointer:fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.transform = `translate(calc(-50% + ${mx}px), calc(-50% + ${my}px))`;
    });

    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      cursorRing.style.transform = `translate(calc(-50% + ${rx}px), calc(-50% + ${ry}px))`;
      requestAnimationFrame(animRing);
    })();

    const classes = { link: 'cursor-link', text: 'cursor-text', drag: 'cursor-drag' };
    Object.entries(classes).forEach(([attr, cls]) => {
      document.querySelectorAll(`[data-cursor="${attr}"]`).forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add(cls));
        el.addEventListener('mouseleave', () => document.body.classList.remove(cls));
      });
    });
  }

  /* ── AI AGENT ──────────────────────────────── */
  initAgent();
});

/* ── THEME TOGGLE ─────────────────────────────────── */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  function applyTheme(dark) {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    if (dark) {
      root.setAttribute('data-theme', 'dark');
      toggle.setAttribute('aria-label', 'Ativar modo claro');
    } else {
      root.removeAttribute('data-theme');
      toggle.setAttribute('aria-label', 'Ativar modo escuro');
    }
    localStorage.setItem('cdc-theme', dark ? 'dark' : 'light');
    setTimeout(function() { root.classList.remove('theme-transition'); }, 500);
  }

  toggle.addEventListener('click', function() {
    applyTheme(document.documentElement.getAttribute('data-theme') !== 'dark');
  });

  /* Set initial aria-label */
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  toggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
}

/* ── DRAG SCROLL ─────────────────────────────────── */
function initDragScroll() {
  const wrap = document.getElementById('designTrack');
  if (!wrap) return;
  let isDown = false, startX, scrollLeft;

  wrap.addEventListener('mousedown', e => {
    isDown = true;
    wrap.classList.add('dragging');
    startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
    document.body.style.userSelect = 'none';
  });
  document.addEventListener('mouseup', () => {
    isDown = false;
    wrap.classList.remove('dragging');
    document.body.style.userSelect = '';
  });
  document.addEventListener('mousemove', e => {
    if (!isDown) return;
    const x = e.pageX - wrap.offsetLeft;
    wrap.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });
  let touchStart;
  wrap.addEventListener('touchstart', e => {
    touchStart = e.touches[0].clientX;
    scrollLeft = wrap.scrollLeft;
  }, { passive: true });
  wrap.addEventListener('touchmove', e => {
    wrap.scrollLeft = scrollLeft + (touchStart - e.touches[0].clientX);
  }, { passive: true });
}

/* ── AI AGENT ─────────────────────────────────────── */
const KB = {
  pt: [
    {
      keys: ['horário','hora','funciona','abre','fecha','quando','aberto','funcionamento'],
      reply: 'A Casa de Chá funciona às <strong>terças-feiras</strong>, com os seguintes horários:<br><br>• 10h – 13h<br>• 11h – 14h<br>• 15h – 18h<br>• 16h – 19h<br><br>Cada sessão tem duração de <strong>3 horas</strong>, com tolerância de 30 minutos.'
    },
    {
      keys: ['reserva','reservar','evento','agendar','contratar','locar'],
      reply: 'O espaço está disponível para <strong>eventos corporativos exclusivos</strong> às terças-feiras.<br><br>• Locação: <strong>R$ 6.000</strong><br>• Consumação mínima: <strong>R$ 3.850</strong><br>• Capacidade: até <strong>35 convidados</strong><br><br>Entre em contato pelo WhatsApp <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a>.'
    },
    {
      keys: ['cardápio','menu','comida','prato','comer','beber','bebida','chá','chef','gastronomia','almoço'],
      reply: 'O cardápio é assinado pelo chef <strong>Gil Guimarães</strong> e celebra a gastronomia brasileira contemporânea, com referências aos <strong>biomas do Brasil</strong>.<br><br>Acesse o <a href="cardapio.html" style="color:#B89354">cardápio completo →</a>'
    },
    {
      keys: ['história','origem','fundação','senac','inauguração'],
      reply: 'Projetada entre <strong>1965 e 1966</strong> por <strong>Oscar Niemeyer</strong>, na Praça dos Três Poderes. Em <strong>2024</strong>, o Senac-DF inaugurou o espaço como empresa pedagógica de gastronomia.'
    },
    {
      keys: ['arquitetura','niemeyer','patrimônio','iphan','modernismo','janelas','horizonte'],
      reply: 'Projetada por <strong>Oscar Niemeyer</strong>, é uma obra modernista <strong>semienterrada</strong>, com janelas panorâmicas ao longo de toda a extensão — criando uma visão livre do horizonte de Brasília.<br><br>Tombada pelo <strong>IPHAN</strong> como patrimônio histórico.'
    },
    {
      keys: ['onde','localização','endereço','brasília','praça','três poderes'],
      reply: '<strong>Praça dos Três Poderes, Brasília — DF</strong><br><br>Ao lado do Palácio do Planalto, do STF e do Congresso Nacional. <a href="https://maps.google.com/?q=Praça+dos+Três+Poderes+Brasília" target="_blank" style="color:#B89354">Ver no mapa →</a>'
    },
    {
      keys: ['móvel','mobiliário','cadeira','jean gillon','decoração'],
      reply: 'O interior conta com peças de designers brasilienses, em parceria com a <strong>Adepro-DF</strong>, incluindo as icônicas poltronas de <strong>Jean Gillon</strong> da Galeria Aquiles.'
    },
    {
      keys: ['contato','telefone','whatsapp','email','instagram'],
      reply: '• WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a><br>• E-mail: <a href="mailto:casadecha@df.senac.br" style="color:#B89354">casadecha@df.senac.br</a><br>• Instagram: <a href="https://instagram.com/casadechasenacdf" target="_blank" style="color:#B89354">@casadechasenacdf</a>'
    },
    {
      keys: ['capacidade','quantas pessoas','convidados'],
      reply: 'A Casa de Chá comporta até <strong>35 convidados</strong> por sessão — ideal para eventos corporativos exclusivos com atmosfera única.'
    },
    {
      keys: ['preço','valor','quanto custa'],
      reply: '• Locação do espaço: <strong>R$ 6.000</strong><br>• Consumação mínima: <strong>R$ 3.850</strong><br>• Capacidade: até 35 convidados · Duração: 3 horas<br><br>Contato: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a>'
    },
  ],
  en: [
    {
      keys: ['hours','opening','open','schedule','when','time'],
      reply: 'Casa de Chá is open on <strong>Tuesdays</strong>, with the following time slots:<br><br>• 10am – 1pm<br>• 11am – 2pm<br>• 3pm – 6pm<br>• 4pm – 7pm<br><br>Each session lasts <strong>3 hours</strong> (30-min grace period).'
    },
    {
      keys: ['reserv','booking','event','hire'],
      reply: 'The space is available for <strong>exclusive corporate events</strong> on Tuesdays.<br><br>• Venue hire: <strong>R$ 6,000</strong><br>• Minimum spend: <strong>R$ 3,850</strong><br>• Capacity: up to <strong>35 guests</strong><br><br>Contact us on WhatsApp <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a>.'
    },
    {
      keys: ['menu','food','dish','eat','drink','tea','chef','gastronomy','lunch'],
      reply: 'The menu is curated by chef <strong>Gil Guimarães</strong>, celebrating contemporary Brazilian cuisine inspired by the <strong>biomes of Brazil</strong>.<br><br>View the <a href="cardapio.html" style="color:#B89354">full menu →</a>'
    },
    {
      keys: ['history','origin','founded','senac','inauguration'],
      reply: 'Designed between <strong>1965 and 1966</strong> by <strong>Oscar Niemeyer</strong> at Three Powers Square. In <strong>2024</strong>, Senac-DF opened the space as a gastronomic teaching enterprise.'
    },
    {
      keys: ['architecture','niemeyer','heritage','modernism','windows','horizon'],
      reply: 'Designed by <strong>Oscar Niemeyer</strong>, it\'s a semi-underground modernist work with panoramic windows along the entire perimeter — offering an unobstructed view of Brasília\'s skyline.<br><br>Listed as a national heritage site by <strong>IPHAN</strong>.'
    },
    {
      keys: ['where','location','address','brasilia','square'],
      reply: '<strong>Three Powers Square (Praça dos Três Poderes), Brasília — DF</strong><br><br>Next to the Presidential Palace, Supreme Court, and National Congress. <a href="https://maps.google.com/?q=Praça+dos+Três+Poderes+Brasília" target="_blank" style="color:#B89354">View on map →</a>'
    },
    {
      keys: ['furniture','chair','design','decor'],
      reply: 'The interior features pieces by local Brasília designers, in partnership with <strong>Adepro-DF</strong>, including iconic armchairs by <strong>Jean Gillon</strong> from Galeria Aquiles.'
    },
    {
      keys: ['contact','phone','whatsapp','email','instagram'],
      reply: '• WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a><br>• Email: <a href="mailto:casadecha@df.senac.br" style="color:#B89354">casadecha@df.senac.br</a><br>• Instagram: <a href="https://instagram.com/casadechasenacdf" target="_blank" style="color:#B89354">@casadechasenacdf</a>'
    },
  ],
  es: [
    {
      keys: ['horario','hora','funciona','abre','cierra','cuándo','abierto'],
      reply: 'Casa de Chá abre los <strong>martes</strong>, con los siguientes horarios:<br><br>• 10h – 13h<br>• 11h – 14h<br>• 15h – 18h<br>• 16h – 19h<br><br>Cada sesión dura <strong>3 horas</strong> (tolerancia de 30 min).'
    },
    {
      keys: ['reserva','reservar','evento','contratar','alquilar'],
      reply: 'El espacio está disponible para <strong>eventos corporativos exclusivos</strong> los martes.<br><br>• Alquiler: <strong>R$ 6.000</strong><br>• Consumo mínimo: <strong>R$ 3.850</strong><br>• Capacidad: hasta <strong>35 invitados</strong><br><br>WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a>'
    },
    {
      keys: ['menú','menu','comida','plato','comer','beber','bebida','té','chef','gastronomía'],
      reply: 'El menú está firmado por el chef <strong>Gil Guimarães</strong> y celebra la gastronomía brasileña contemporánea, con referencias a los <strong>biomas de Brasil</strong>.<br><br>Ver el <a href="cardapio.html" style="color:#B89354">menú completo →</a>'
    },
    {
      keys: ['historia','origen','fundación','senac','inauguración'],
      reply: 'Diseñada entre <strong>1965 y 1966</strong> por <strong>Oscar Niemeyer</strong>, en la Plaza de los Tres Poderes. En <strong>2024</strong>, Senac-DF inauguró el espacio como empresa pedagógica de gastronomía.'
    },
    {
      keys: ['arquitectura','niemeyer','patrimonio','modernismo','ventanas','horizonte'],
      reply: 'Obra modernista <strong>semienterrada</strong> de <strong>Oscar Niemeyer</strong>, con ventanas panorámicas en toda su extensión — ofreciendo una vista libre del horizonte de Brasilia.<br><br>Declarada patrimonio histórico por el <strong>IPHAN</strong>.'
    },
    {
      keys: ['dónde','ubicación','dirección','brasilia','plaza'],
      reply: '<strong>Plaza de los Tres Poderes, Brasilia — DF</strong><br><br>Junto al Palacio Presidencial, el Tribunal Supremo y el Congreso Nacional. <a href="https://maps.google.com/?q=Praça+dos+Três+Poderes+Brasília" target="_blank" style="color:#B89354">Ver en mapa →</a>'
    },
    {
      keys: ['mueble','mobiliario','silla','diseño','decoración'],
      reply: 'El interior cuenta con piezas de diseñadores de Brasilia, en colaboración con <strong>Adepro-DF</strong>, incluyendo los icónicos sillones de <strong>Jean Gillon</strong> de la Galeria Aquiles.'
    },
  ],
};

const FALLBACK = {
  pt: 'Para informações detalhadas, entre em contato:<br><br>• WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a><br>• E-mail: <a href="mailto:casadecha@df.senac.br" style="color:#B89354">casadecha@df.senac.br</a>',
  en: 'For detailed information, please contact us:<br><br>• WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a><br>• Email: <a href="mailto:casadecha@df.senac.br" style="color:#B89354">casadecha@df.senac.br</a>',
  es: 'Para información detallada, contáctenos:<br><br>• WhatsApp: <a href="https://wa.me/556137719818" target="_blank" style="color:#B89354">(61) 3771-9818</a><br>• Correo: <a href="mailto:casadecha@df.senac.br" style="color:#B89354">casadecha@df.senac.br</a>',
};

function findReply(text) {
  const t = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const kb = KB[currentLang] ?? KB.pt;
  let best = null, bestScore = 0;
  for (const entry of kb) {
    let score = 0;
    for (const k of entry.keys) {
      const kn = k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (t.includes(kn)) score++;
    }
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  return bestScore > 0 ? best.reply : FALLBACK[currentLang] ?? FALLBACK.pt;
}

function reinitAgentGreeting() {
  const messages = document.getElementById('agentMessages');
  if (!messages) return;
  messages.innerHTML = `
    <div class="agent__message agent__message--bot">
      <p data-i18n="agent.greeting1">${t('agent.greeting1')}</p>
      <p data-i18n="agent.greeting2">${t('agent.greeting2')}</p>
    </div>
    <div class="agent__suggestions" id="agentSuggestions">
      <button class="agent__suggestion" data-query="${t('chip.horarios')}" data-i18n-query="chip.horarios">${t('chip.horarios')}</button>
      <button class="agent__suggestion" data-query="${t('chip.reservas')}" data-i18n-query="chip.reservas">${t('chip.reservas')}</button>
      <button class="agent__suggestion" data-query="${t('chip.cardapio')}" data-i18n-query="chip.cardapio">${t('chip.cardapio')}</button>
      <button class="agent__suggestion" data-query="${t('chip.arquitetura')}" data-i18n-query="chip.arquitetura">${t('chip.arquitetura')}</button>
    </div>`;
  /* Re-bind suggestion chips */
  messages.querySelectorAll('.agent__suggestion').forEach(btn => {
    btn.addEventListener('click', () => agentSend(btn.dataset.query));
  });
}

let agentSend;

function initAgent() {
  const agentEl   = document.getElementById('aiAgent');
  const toggle    = document.getElementById('agentToggle');
  const panel     = document.getElementById('agentPanel');
  const closeBtn  = document.getElementById('agentClose');
  const input     = document.getElementById('agentInput');
  const sendBtn   = document.getElementById('agentSend');
  const messages  = document.getElementById('agentMessages');
  const suggestions = document.getElementById('agentSuggestions');

  if (!toggle || !panel) return;

  function openPanel() {
    panel.hidden = false;
    agentEl.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    setTimeout(() => input?.focus(), 50);
  }
  function closePanel() {
    panel.hidden = true;
    agentEl.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
  closeBtn?.addEventListener('click', closePanel);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) closePanel(); });

  function addMessage(content, role) {
    const msg = document.createElement('div');
    msg.className = `agent__message agent__message--${role}`;
    const p = document.createElement('p');
    p.innerHTML = content;
    msg.appendChild(p);
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function addTyping() {
    const msg = document.createElement('div');
    msg.className = 'agent__message agent__message--bot agent__message--typing';
    msg.innerHTML = '<p><span class="dot"></span><span class="dot"></span><span class="dot"></span></p>';
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
    return msg;
  }

  agentSend = function send(text) {
    if (!text?.trim()) return;
    suggestions?.remove();
    addMessage(text, 'user');
    if (input) input.value = '';
    const typing = addTyping();
    setTimeout(() => {
      typing.remove();
      addMessage(findReply(text), 'bot');
    }, 800 + Math.random() * 500);
  };

  sendBtn?.addEventListener('click', () => agentSend(input?.value));
  input?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); agentSend(input.value); }
  });

  suggestions?.querySelectorAll('.agent__suggestion').forEach(btn => {
    btn.addEventListener('click', () => agentSend(btn.dataset.query));
  });
}

/* ── ANNOUNCEMENT BANNER ───────────────────────────── */
function initAnnouncementBanner() {
  const banner    = document.getElementById('announcementBanner');
  const closeBtn  = document.getElementById('bannerClose');
  if (!banner) return;

  // Check if dismissed this session
  if (sessionStorage.getItem('cdc-banner-dismissed')) {
    banner.classList.add('hidden');
    document.body.classList.add('banner-hidden');
    return;
  }

  closeBtn?.addEventListener('click', () => {
    banner.classList.add('hidden');
    document.body.classList.add('banner-hidden');
    sessionStorage.setItem('cdc-banner-dismissed', '1');
  });

  // Close when CTA link is clicked (scroll to reservas)
  document.getElementById('bannerCta')?.addEventListener('click', () => {
    banner.classList.add('hidden');
    document.body.classList.add('banner-hidden');
    sessionStorage.setItem('cdc-banner-dismissed', '1');
  });
}

/* ── LOGIN MODAL ───────────────────────────────────── */
function initLoginModal() {
  const modal       = document.getElementById('loginModal');
  const backdrop    = document.getElementById('loginBackdrop');
  const closeBtn    = document.getElementById('loginClose');
  const navLoginBtn = document.getElementById('navLoginBtn');
  const loginView   = document.getElementById('loginView');
  const registerView= document.getElementById('registerView');
  const successView = document.getElementById('successView');
  const showRegister= document.getElementById('showRegister');
  const showLogin   = document.getElementById('showLogin');
  const loginSubmit = document.getElementById('loginSubmit');
  const regSubmit   = document.getElementById('regSubmit');
  const successClose= document.getElementById('successClose');

  if (!modal) return;

  function openModal() {
    modal.hidden = false;
    document.body.classList.add('login-open');
    requestAnimationFrame(() => modal.classList.add('open'));
    document.getElementById('loginEmail')?.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('login-open');
    setTimeout(() => { modal.hidden = true; }, 550);
    // Reset to login view
    setTimeout(() => {
      loginView && (loginView.hidden = false);
      registerView && (registerView.hidden = true);
      successView && (successView.hidden = true);
    }, 600);
  }

  navLoginBtn?.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // Switch views
  showRegister?.addEventListener('click', () => {
    loginView.hidden = true;
    registerView.hidden = false;
    document.getElementById('regName')?.focus();
  });
  showLogin?.addEventListener('click', () => {
    registerView.hidden = true;
    loginView.hidden = false;
    document.getElementById('loginEmail')?.focus();
  });

  // Simulate login/register success
  function handleSuccess() {
    loginView && (loginView.hidden = true);
    registerView && (registerView.hidden = true);
    successView && (successView.hidden = false);
  }

  loginSubmit?.addEventListener('click', () => {
    const email = document.getElementById('loginEmail')?.value;
    const pass  = document.getElementById('loginPassword')?.value;
    if (!email || !pass) {
      // Shake effect on empty
      loginSubmit.style.animation = 'none';
      loginSubmit.offsetHeight;
      loginSubmit.style.animation = 'shake 0.4s var(--ease-out)';
      return;
    }
    handleSuccess();
  });

  regSubmit?.addEventListener('click', () => {
    const name  = document.getElementById('regName')?.value;
    const email = document.getElementById('regEmail')?.value;
    const pass  = document.getElementById('regPassword')?.value;
    if (!name || !email || !pass) {
      regSubmit.style.animation = 'none';
      regSubmit.offsetHeight;
      regSubmit.style.animation = 'shake 0.4s var(--ease-out)';
      return;
    }
    handleSuccess();
  });

  successClose?.addEventListener('click', closeModal);
}

/* ── INIT ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initAnnouncementBanner();
  initLoginModal();
});

/* ── SCROLL PROGRESS BAR ───────────────────────────── */
function initScrollProgress() {
  const bar      = document.getElementById('scrollProgress');
  const fill     = document.getElementById('scrollFill');
  const pct      = document.getElementById('scrollPct');
  const sections = bar?.querySelectorAll('.scroll-progress__section');
  if (!bar || !fill) return;

  const targets = ['hero','arquitetura','gastronomia','design','visitar','reservas'];

  // Section click → scroll
  sections?.forEach((sec, i) => {
    sec.style.pointerEvents = 'all';
    sec.addEventListener('click', () => {
      const el = document.getElementById(targets[i]);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  });

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(scrollTop / docH, 1) : 0;
    const pctVal = Math.round(progress * 100);

    // Desktop: vertical fill
    if (window.innerWidth > 768) {
      fill.style.height = pctVal + '%';
    } else {
      fill.style.width = pctVal + '%';
    }

    if (pct) pct.textContent = pctVal + '%';

    // Show bar after first scroll
    if (scrollTop > 80) {
      bar.classList.add('visible');
    }

    // Highlight active section dot
    sections?.forEach((sec, i) => {
      const el = document.getElementById(targets[i]);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      sec.classList.toggle('active', rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2);
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ── MASCOT ────────────────────────────────────────── */
function initMascot() {
  const mascot    = document.getElementById('mascot');
  const btn       = document.getElementById('mascotBtn');
  const bubble    = document.getElementById('mascotBubble');
  const bubbleText= document.getElementById('mascotText');
  const bubbleClose = document.getElementById('mascotBubbleClose');
  if (!mascot || !btn) return;

  const messages = [
    'Bem-vindo à Casa de Chá! ☕ Projetada por Niemeyer em 1966.',
    'Você sabia? O espaço tem vista panorâmica para o Eixo Monumental de Brasília!',
    'O chef Gil Guimarães assina um cardápio com ingredientes dos 5 biomas brasileiros 🌿',
    'Somos patrimônio IPHAN — arquitetura que dialoga com o céu de Brasília.',
    'Sessões exclusivas às terças-feiras. Vagas limitadas a 35 convidados!',
    'O mobiliário foi curado pela Adepro-DF, com peças de designers brasilienses.',
    'Uma experiência de 3 horas onde arquitetura e gastronomia se encontram ✨',
    'Clique em "Login" para gerenciar suas reservas exclusivas!',
  ];

  // Scroll-triggered messages by section
  const sectionMessages = {
    'arquitetura': 'Uau! Você chegou na seção de Arquitetura 🏛️ Niemeyer foi genial, né?',
    'gastronomia': 'Com fome? ☕ O cardápio do Chef Gil vai te surpreender!',
    'design': 'Design é tudo! Cada peça deste espaço tem uma história.',
    'visitar': 'Planejando visitar? Terças-feiras são mágicas aqui! 📅',
    'reservas': 'Reserve agora! Vagas são limitadas — 35 convidados por sessão.',
  };

  let msgIndex = 0;
  let bubbleTimer = null;
  let hasShownWelcome = false;
  let lastSection = '';

  function showBubble(text, duration = 5000) {
    if (bubbleText) bubbleText.innerHTML = text;
    bubble.hidden = false;
    clearTimeout(bubbleTimer);
    if (duration > 0) {
      bubbleTimer = setTimeout(() => hideBubble(), duration);
    }
  }

  function hideBubble() {
    bubble.hidden = true;
    clearTimeout(bubbleTimer);
  }

  // Initial welcome after 2s
  setTimeout(() => {
    if (!hasShownWelcome) {
      hasShownWelcome = true;
      showBubble(messages[0], 6000);
      msgIndex = 1;
    }
  }, 2000);

  // Click mascot: cycle messages
  btn.addEventListener('click', () => {
    if (!bubble.hidden) {
      hideBubble();
      return;
    }
    showBubble(messages[msgIndex % messages.length], 5000);
    msgIndex++;
  });

  bubbleClose?.addEventListener('click', (e) => {
    e.stopPropagation();
    hideBubble();
  });

  // Scroll: show section-specific messages
  const sectionTargets = ['arquitetura','gastronomia','design','visitar','reservas'];
  function onScroll() {
    for (const id of sectionTargets) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.2) {
        if (lastSection !== id) {
          lastSection = id;
          setTimeout(() => showBubble(sectionMessages[id], 5000), 400);
        }
        break;
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Idle wink: after 20s of no interaction, wave hello
  let idleTimer;
  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (bubble.hidden) showBubble('Precisa de ajuda? Clique em mim! 👋', 4000);
    }, 20000);
  }
  document.addEventListener('mousemove', resetIdle, { passive: true });
  document.addEventListener('scroll', resetIdle, { passive: true });
  resetIdle();
}

/* ── INIT additions ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initMascot();
});
