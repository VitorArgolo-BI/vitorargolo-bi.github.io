{
  const $ = id => document.getElementById(id);
  const icone = n => `<i class="ic" style="--i:url(imagens/icones/${n}.svg)"></i>`;
  const ESTADOS = { pronto: 'Concluído', andamento: 'Análise concluída, painel em revisão' };
  const ICONES = { 'SQL': 'sql', 'Python': 'python', 'Python (Pandas)': 'pandas', 'Python (regressão)': 'python',
    'Excel': 'microsoftexcel', 'Power BI': 'powerbi', 'Power BI (DAX)': 'powerbi', 'Power Query': 'powerquery' };

  // Modo escuro: a escolha fica guardada no navegador do visitante.
  const pintarBotao = () => {
    const escuro = document.documentElement.dataset.tema === 'escuro';
    const texto = escuro ? 'Ativar modo claro' : 'Ativar modo escuro';
    $('tema').innerHTML = icone(escuro ? 'sol' : 'lua');
    $('tema').title = texto;
    $('tema').setAttribute('aria-label', texto);
  };
  $('tema').addEventListener('click', () => {
    const tema = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem('tema', tema); } catch (e) {}
    pintarBotao();
  });
  pintarBotao();

  if ($('abrir')) {
    const alternar = aberto => { $('menu').classList.toggle('aberto', aberto); $('abrir').setAttribute('aria-expanded', aberto); };
    $('abrir').addEventListener('click', () => alternar(!$('menu').classList.contains('aberto')));
    $('menu').addEventListener('click', e => e.target.closest('a') && alternar(false));
  }

  // Botão Explorar: 40 s por volta em repouso e 8 s com o mouse em cima, sem salto na troca.
  const explorar = document.querySelector('.explorar');
  const giro = explorar?.querySelector('rect').getAnimations?.()[0];
  if (giro) {
    let quadro;
    const acelerar = alvo => {
      cancelAnimationFrame(quadro);
      const passo = () => {
        const falta = alvo - giro.playbackRate;
        giro.playbackRate = Math.abs(falta) < .02 ? alvo : giro.playbackRate + falta * .08;
        if (giro.playbackRate !== alvo) quadro = requestAnimationFrame(passo);
      };
      passo();
    };
    for (const e of ['mouseenter', 'focus']) explorar.addEventListener(e, () => acelerar(5));
    for (const e of ['mouseleave', 'blur']) explorar.addEventListener(e, () => acelerar(1));
  }

  if ($('lista')) {
    const celula = (titulo, texto) => `<div><h4>${titulo}</h4><p>${texto}</p></div>`;
    const identidade = c => c ? ` style="--escura:${c.escura};--principal:${c.principal};--claro-marca:${c.fundo};--filete:${c.filete}"` : '';
    $('lista').innerHTML = PROJETOS.map((p, i) => `<article class="projeto${p.cores ? ' marca' : ''}"${identidade(p.cores)}>
      <header>
        <div class="empresa">${p.marca ? `<img src="${p.marca}" alt="" width="48" height="36">` : ''}<p>${p.empresa}<small>${p.setor}</small></p></div>
        <p class="selo">${ESTADOS[p.estado]}</p>
        <h3>${i + 1}. ${p.titulo}</h3>
      </header>
      <div class="celulas">${celula('Problema', p.problema)}${celula('Abordagem', p.abordagem)}${celula('Resultado', p.achado)}${celula('Recomendação', p.recomendacao)}</div>
      <img src="${p.imagem}" alt="${p.alt}" loading="lazy">
      <ul class="chips">${p.ferramentas.split(', ').map(f => `<li>${icone(ICONES[f] || 'graficos')}${f}</li>`).join('')}</ul>
      <div class="links">${Object.entries(p.links).filter(([, u]) => u).map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>
    </article>`).join('');

    $('contatos').innerHTML = [
      CONTATO.email && ['gmail', 'E-mail', CONTATO.email, 'mailto:' + CONTATO.email],
      CONTATO.linkedin && ['linkedin', 'LinkedIn', CONTATO.linkedin.split('/in/')[1], CONTATO.linkedin],
      CONTATO.github && ['github', 'GitHub', CONTATO.github.split('/').pop(), CONTATO.github]
    ].filter(Boolean).map(([i, t, v, u]) => `<a href="${u}">${icone(i)}<small>${t}</small>${v}</a>`).join('');
  }

  if ($('escala')) {
    const NOMES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const mes = i => `${NOMES[i % 12]}/${2024 + Math.floor(i / 12)}`;
    const reais = v => 'R$ ' + v.toLocaleString('pt-BR');
    const pct = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 1 }) + '%';
    $('tabela').innerHTML = MESES.map(([r, m], i) => `<tr><td>${mes(i)}</td><td>${reais(r)}</td><td>${pct(m)}</td></tr>`).join('');
  
    const svg = $('escala'), cursor = $('mes');
  
    // Dois painéis com o mesmo eixo de meses: receita em cima, margem embaixo, ambos a partir de zero.
    function desenhar() {
      const L = svg.clientWidth, A = svg.clientHeight, passo = L / 24, sel = +cursor.value;
      const alt = (A - 84) / 2, base1 = 24 + alt, base2 = base1 + 30 + alt;
      const vao = Math.max(2, passo * .22);
      const barras = (k, max, base) => MESES.map((d, i) => {
        const h = d[k] / max * alt;
        const cor = i === sel ? 'var(--sinal)' : i < 12 ? 'var(--barra)' : 'var(--cinza)';
        return `<rect x="${i * passo + vao / 2}" y="${base - h}" width="${passo - vao}" height="${h}" fill="${cor}"/>`;
      }).join('');
      svg.setAttribute('viewBox', `0 0 ${L} ${A}`);
      svg.innerHTML = `<text x="0" y="13">Receita líquida por mês</text>${barras(0, 1500000, base1)}
        <text x="0" y="${base1 + 21}">Margem bruta (% da receita)</text>${barras(1, 25, base2)}
        <path d="M0 ${base2 + .5}H${L}M${L / 2} ${base2}v26" stroke="var(--tinta)" fill="none"/>
        <text x="0" y="${base2 + 20}">2024: margem de 23,8%</text><text x="${L / 2 + 8}" y="${base2 + 20}">2025: margem de 20,2%</text>`;
      const [r, m] = MESES[sel];
      $('leitura').innerHTML = `${mes(sel)}: <b>${reais(r)}</b> de receita, <b>${pct(m)}</b> de margem`;
      cursor.setAttribute('aria-valuetext', `${mes(sel)}, receita ${reais(r)}, margem ${pct(m)}`);
    }
  
    function apontar(e) {
      const q = svg.getBoundingClientRect();
      const i = Math.max(0, Math.min(23, Math.floor((e.clientX - q.left) / q.width * 24)));
      if (i !== +cursor.value) { cursor.value = i; desenhar(); }
    }
    svg.addEventListener('pointermove', apontar);
    svg.addEventListener('pointerdown', apontar);
    cursor.addEventListener('input', desenhar);
    const observador = new ResizeObserver(desenhar);
    observador.observe(svg);
  }
}
