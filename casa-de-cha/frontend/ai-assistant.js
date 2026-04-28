/* ─── AI ASSISTANT (Casa de Chá Admin) ─────────────────────
 * Chatbot inteligente que analisa os dados reais do painel
 * (cardápio, pedidos, mesas, reservas, usuários) e gera
 * sugestões, ideias e respostas contextuais.
 * Funciona 100% local — sem API externa necessária.
 * ──────────────────────────────────────────────────────── */
(function () {
  if (typeof CDC === 'undefined') return;

  /* ─── Helpers de análise ─── */
  function analisar() {
    const d = CDC.getData();
    const totalReceita = d.pedidos.reduce((s, p) => s + p.total, 0);
    const ticketMedio = d.pedidos.length ? totalReceita / d.pedidos.length : 0;
    const ocupadas = d.mesas.filter(m => m.status === 'ocupada').length;
    const livres = d.mesas.filter(m => m.status === 'livre').length;
    const reservadas = d.mesas.filter(m => m.status === 'reservada').length;
    const ocupacao = Math.round(ocupadas / d.mesas.length * 100);

    // Ranking itens
    const counts = {};
    d.pedidos.forEach(p => p.itens.forEach(i => counts[i.nome] = (counts[i.nome] || 0) + i.qtd));
    const ranking = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    // Itens menos vendidos / inativos
    const vendidos = new Set(Object.keys(counts));
    const semVenda = d.cardapio.filter(c => c.ativo && !vendidos.has(c.nome));
    const inativos = d.cardapio.filter(c => !c.ativo);

    // Categorias
    const porCat = {};
    d.cardapio.forEach(c => porCat[c.categoria] = (porCat[c.categoria] || 0) + 1);

    // Preço médio
    const precoMedio = d.cardapio.reduce((s, c) => s + c.preco, 0) / d.cardapio.length;

    // Reservas pendentes
    const pendentes = d.reservas.filter(r => r.status === 'pendente');

    return {
      d, totalReceita, ticketMedio, ocupadas, livres, reservadas, ocupacao,
      ranking, semVenda, inativos, porCat, precoMedio, pendentes
    };
  }

  function fmt(n) { return 'R$ ' + n.toFixed(2).replace('.', ','); }

  /* ─── Geradores de resposta ─── */
  const respostas = {
    overview() {
      const a = analisar();
      const top = a.ranking[0];
      return `Aqui vai um <strong>raio-x</strong> rápido da casa hoje:
        <ul>
          <li>📈 Receita do dia: <strong>${fmt(a.totalReceita)}</strong> — ticket médio <strong>${fmt(a.ticketMedio)}</strong></li>
          <li>🪑 Ocupação: <strong>${a.ocupacao}%</strong> (${a.ocupadas} ocupadas, ${a.livres} livres, ${a.reservadas} reservadas)</li>
          <li>🏆 Item campeão: <strong>${top ? top[0] : '—'}</strong>${top ? ` (${top[1]} pedidos)` : ''}</li>
          <li>📅 Reservas pendentes: <strong>${a.pendentes.length}</strong></li>
        </ul>
        Quer que eu sugira ações para hoje?`;
    },

    sugestoes() {
      const a = analisar();
      const ideias = [];
      if (a.ocupacao < 40) ideias.push('Promova um <strong>"Chá da Tarde Express"</strong> (50% off em chás entre 14h-16h) — sua ocupação está em ' + a.ocupacao + '%.');
      if (a.semVenda.length) ideias.push(`Há <strong>${a.semVenda.length}</strong> item(ns) ativo(s) sem nenhum pedido hoje — ex.: <em>${a.semVenda.slice(0, 2).map(x => x.nome).join(', ')}</em>. Considere uma <strong>combinação especial</strong> ou destaque visual no cardápio.`);
      if (a.ranking[0]) ideias.push(`Crie um <strong>combo "${a.ranking[0][0]} + bebida quente"</strong> com 10% de desconto — é seu carro-chefe.`);
      if (a.pendentes.length) ideias.push(`Confirme as <strong>${a.pendentes.length} reservas pendentes</strong> agora para reduzir no-show.`);
      if (a.ticketMedio < 80) ideias.push('Treine a equipe para sugerir <strong>sobremesas</strong> ao final — pode elevar o ticket médio em 15-20%.');
      ideias.push('Compartilhe uma foto do <strong>High Tea Completo</strong> no Instagram às 11h — horário de pico de engajamento gastronômico.');
      ideias.push('Implemente um <strong>programa de fidelidade</strong>: a cada 10 chás, o 11º é cortesia. Aumenta retorno em até 30%.');

      return `Separei <strong>${ideias.length} ideias</strong> baseadas nos dados de agora:
        <ul>${ideias.map(i => `<li>${i}</li>`).join('')}</ul>`;
    },

    cardapio() {
      const a = analisar();
      const cats = Object.entries(a.porCat).map(([c, n]) => `${c} (${n})`).join(', ');
      const partes = [];
      partes.push(`Seu cardápio tem <strong>${a.d.cardapio.length} itens</strong> — distribuídos em: ${cats}.`);
      partes.push(`Preço médio: <strong>${fmt(a.precoMedio)}</strong>.`);
      if (a.inativos.length) partes.push(`Há <strong>${a.inativos.length} item(ns) inativo(s)</strong> — revise se ainda fazem sentido manter.`);
      partes.push(`<br><strong>Sugestões de novidades:</strong>`);
      const novidades = [
        '🌸 <em>Chá Sakura</em> — flor de cerejeira com toque de hibisco (sazonal)',
        '🍯 <em>Latte de Matchá com mel de laranjeira</em> — apelo fotogênico',
        '🥐 <em>Croissant amêndoa & damasco</em> — combina com o Earl Grey',
        '🫖 <em>Kit "Tea Tasting"</em> — degustação de 4 chás (R$ 65)',
      ];
      partes.push('<ul>' + novidades.map(n => `<li>${n}</li>`).join('') + '</ul>');
      return partes.join('<br>');
    },

    receita() {
      const a = analisar();
      const proj = a.totalReceita * 30;
      const meta = proj * 1.18;
      return `Análise financeira:
        <ul>
          <li>💰 Receita do dia: <strong>${fmt(a.totalReceita)}</strong></li>
          <li>📊 Projeção mensal: <strong>${fmt(proj)}</strong></li>
          <li>🎯 Meta sugerida (+18%): <strong>${fmt(meta)}</strong></li>
        </ul>
        <strong>Como atingir:</strong>
        <ul>
          <li>Aumente o ticket médio com upsell de sobremesas (+R$ 12/pedido em média)</li>
          <li>Abra terças com programação musical para preencher dias fracos</li>
          <li>Pacotes corporativos: "Reuniões com chá" — alta margem</li>
        </ul>`;
    },

    reservas() {
      const a = analisar();
      const pessoas = a.d.reservas.reduce((s, r) => s + r.pessoas, 0);
      let txt = `Você tem <strong>${a.d.reservas.length} reserva(s)</strong> agendada(s) — total de <strong>${pessoas} pessoa(s)</strong>.<br>`;
      if (a.pendentes.length) {
        txt += `<br>⚠️ <strong>${a.pendentes.length} pendente(s)</strong> — confirme via WhatsApp ou e-mail para evitar no-show.<br>`;
      }
      txt += `<br><strong>Boas práticas:</strong>
        <ul>
          <li>Envie lembrete 24h antes (reduz no-show em ~40%)</li>
          <li>Pergunte preferências (alergias, ocasião especial) ao confirmar</li>
          <li>Para grupos 6+, peça pré-pagamento simbólico de 30%</li>
        </ul>`;
      return txt;
    },

    marketing() {
      return `Ideias de <strong>marketing</strong> para a Casa de Chá:
        <ul>
          <li>📸 <strong>Reels semanais</strong>: "O ritual do chá" — preparo lento e estético</li>
          <li>🎨 Parceria com <strong>artistas locais</strong> — exposições rotativas no salão</li>
          <li>💌 <strong>Newsletter mensal</strong>: receitas, história dos chás, eventos</li>
          <li>🎁 <strong>"Indique e ganhe"</strong>: cliente indica amigo e ganha sobremesa cortesia</li>
          <li>📅 <strong>Calendário sazonal</strong>: cardápio especial outono/inverno com chás quentes</li>
          <li>🏛️ Conte a história da arquitetura de Niemeyer no menu — diferencia a experiência</li>
        </ul>`;
    },

    equipe() {
      const a = analisar();
      const colabs = a.d.usuarios.filter(u => u.role === 'colaborador').length;
      const clientes = a.d.usuarios.filter(u => u.role === 'usuario').length;
      return `Sua equipe e base:
        <ul>
          <li>👥 <strong>${colabs}</strong> colaborador(es) ativo(s)</li>
          <li>🧑‍🤝‍🧑 <strong>${clientes}</strong> cliente(s) cadastrado(s)</li>
        </ul>
        <strong>Sugestões de gestão:</strong>
        <ul>
          <li>Reuniões semanais de 15min para alinhar pratos do dia</li>
          <li>Treinamento mensal de <strong>história dos chás</strong> — eleva atendimento</li>
          <li>Sistema de gorjetas transparente e dividido em equipe</li>
        </ul>`;
    },

    ajuda() {
      return `Posso ajudar com:
        <ul>
          <li>📊 <strong>Visão geral</strong> do dia (receita, ocupação, top item)</li>
          <li>💡 <strong>Sugestões</strong> e ideias baseadas nos seus dados</li>
          <li>🍽️ <strong>Análise do cardápio</strong> e novidades</li>
          <li>💰 <strong>Análise de receita</strong> e metas</li>
          <li>📅 <strong>Reservas</strong> e gestão de agenda</li>
          <li>📣 <strong>Marketing</strong> e divulgação</li>
          <li>👥 <strong>Equipe</strong> e clientes</li>
        </ul>
        Basta perguntar — ou tocar nas sugestões abaixo!`;
    }
  };

  /* ─── Roteamento por palavras-chave ─── */
  function responder(msg) {
    const t = msg.toLowerCase().trim();
    if (!t) return 'Conte-me como posso ajudar — quer ver o resumo do dia?';

    if (/oi|olá|ola|bom dia|boa tarde|boa noite|hello|hey/.test(t)) {
      const u = CDC.currentUser();
      const nome = u ? u.name.split(' ')[0] : '';
      return `Olá${nome ? ', ' + nome : ''}! ☕ Sou seu assistente. Posso analisar dados, sugerir ações e dar ideias. Por onde começamos?`;
    }
    if (/ajuda|help|comand|o que voc[eê] faz|menu/.test(t)) return respostas.ajuda();
    if (/sugest|ideia|recomend|dica/.test(t)) return respostas.sugestoes();
    if (/receit|venda|faturament|dinheiro|finance|lucro/.test(t)) return respostas.receita();
    if (/cardapi|menu|prato|item|comida|bebida|ch[aá]/.test(t)) return respostas.cardapio();
    if (/reserva|agend|mesa.*marca|marcad/.test(t)) return respostas.reservas();
    if (/marketing|divulga|instagram|redes|cliente.*atra|publicidade|propaganda/.test(t)) return respostas.marketing();
    if (/equipe|funcion|colaborad|usuari[oa]s|gente/.test(t)) return respostas.equipe();
    if (/resumo|vis[aã]o|geral|overview|hoje|panorama|status/.test(t)) return respostas.overview();
    if (/obrig|valeu|thanks|tks/.test(t)) return 'Por nada! 🌿 Estou aqui sempre que precisar.';

    // Fallback: oferece opções
    return `Não tenho certeza do que você quer dizer com "<em>${msg.slice(0, 60)}</em>". Posso te ajudar com:
      <ul>
        <li>Resumo do dia / sugestões / cardápio / receita / reservas / marketing / equipe</li>
      </ul>
      Use as sugestões rápidas abaixo ou digite uma pergunta específica.`;
  }

  /* ─── UI ─── */
  const SUGESTOES_RAPIDAS = [
    { label: '📊 Resumo do dia', q: 'Me dê uma visão geral' },
    { label: '💡 Sugerir ideias', q: 'Quais sugestões você tem?' },
    { label: '🍽️ Analisar cardápio', q: 'Analise meu cardápio' },
    { label: '💰 Receita & metas', q: 'Como está a receita?' },
    { label: '📅 Reservas', q: 'Status das reservas' },
    { label: '📣 Marketing', q: 'Ideias de marketing' },
  ];

  function build() {
    if (document.getElementById('aiFab')) return;

    // FAB
    const fab = document.createElement('button');
    fab.id = 'aiFab';
    fab.className = 'ai-fab';
    fab.setAttribute('aria-label', 'Abrir assistente IA');
    fab.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2L13.5 7.5L19 9L13.5 10.5L12 16L10.5 10.5L5 9L10.5 7.5z"/>
        <path d="M19 14l.8 2.7L22 17.5l-2.2 .8L19 21l-.8-2.7L16 17.5l2.2-.8z"/>
        <path d="M5 17l.6 1.8L7 19.5l-1.4 .7L5 22l-.6-1.8L3 19.5l1.4-.7z"/>
      </svg>
      <span class="ai-fab__badge">IA</span>
    `;

    // Panel
    const panel = document.createElement('div');
    panel.id = 'aiPanel';
    panel.className = 'ai-panel';
    panel.innerHTML = `
      <div class="ai-panel__head">
        <div class="ai-panel__avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L13.5 7.5L19 9L13.5 10.5L12 16L10.5 10.5L5 9L10.5 7.5z"/>
          </svg>
        </div>
        <div class="ai-panel__title">
          <strong>Camélia</strong>
          <small>Assistente IA · online</small>
        </div>
        <button class="ai-panel__close" id="aiClose" aria-label="Fechar">
          <svg viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>
      <div class="ai-panel__body" id="aiBody"></div>
      <div class="ai-panel__foot">
        <textarea id="aiInput" class="ai-input" placeholder="Pergunte algo ou peça uma ideia…" rows="1"></textarea>
        <button id="aiSend" class="ai-send" aria-label="Enviar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9z"/>
          </svg>
        </button>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const body = panel.querySelector('#aiBody');
    const input = panel.querySelector('#aiInput');
    const send = panel.querySelector('#aiSend');
    const close = panel.querySelector('#aiClose');

    function addMsg(html, who) {
      const div = document.createElement('div');
      div.className = 'ai-msg ' + who;
      div.innerHTML = `
        <div class="ai-msg__avatar">${who === 'bot' ? '☕' : (CDC.currentUser()?.name?.[0] || 'A')}</div>
        <div class="ai-msg__bubble">${html}</div>
      `;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
      return div;
    }

    function addTyping() {
      const div = document.createElement('div');
      div.className = 'ai-msg bot';
      div.id = 'aiTyping';
      div.innerHTML = `<div class="ai-msg__avatar">☕</div><div class="ai-msg__bubble"><div class="ai-typing"><span></span><span></span><span></span></div></div>`;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }

    function addSuggestions() {
      const wrap = document.createElement('div');
      wrap.className = 'ai-suggestions';
      SUGESTOES_RAPIDAS.forEach(s => {
        const c = document.createElement('button');
        c.className = 'ai-chip';
        c.textContent = s.label;
        c.onclick = () => handleSend(s.q);
        wrap.appendChild(c);
      });
      body.appendChild(wrap);
      body.scrollTop = body.scrollHeight;
    }

    function handleSend(forced) {
      const text = (forced ?? input.value).trim();
      if (!text) return;
      addMsg(text.replace(/</g, '&lt;'), 'user');
      input.value = '';
      input.style.height = 'auto';
      addTyping();
      setTimeout(() => {
        document.getElementById('aiTyping')?.remove();
        addMsg(responder(text), 'bot');
      }, 550 + Math.random() * 400);
    }

    // Saudação inicial
    const u = CDC.currentUser();
    const nome = u ? u.name.split(' ')[0] : 'admin';
    addMsg(`Olá, <strong>${nome}</strong>! ☕<br>Sou a <strong>Camélia</strong>, sua assistente de gestão. Analiso seus dados em tempo real e sugiro ações para a Casa de Chá.<br><br>Por onde começamos?`, 'bot');
    addSuggestions();

    // Eventos
    fab.onclick = () => {
      const open = panel.classList.toggle('is-open');
      fab.classList.toggle('is-open', open);
      if (open) setTimeout(() => input.focus(), 350);
    };
    close.onclick = () => { panel.classList.remove('is-open'); fab.classList.remove('is-open'); };
    send.onclick = () => handleSend();
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
    });
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 90) + 'px';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
