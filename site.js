{
  const $ = id => document.getElementById(id);
  const ESTADOS = { pronto: 'Concluído', andamento: 'Análise concluída, painel em revisão' };
  const link = (texto, url) => `<a href="${url}">${texto}</a>`;

  $('lista').innerHTML = PROJETOS.map((p, i) => `<li class="${p.estado}">
    <span class="num">${i + 1}</span>
    <div class="texto">
      <h3>${p.titulo}</h3><small>${p.setor}, ${p.empresa}</small>
      <p class="pergunta">${p.problema}</p>
      <p>${p.achado}</p>
      <small>${p.ferramentas}</small>
      <span class="estado">${ESTADOS[p.estado]}</span>
      <div class="links">${Object.entries(p.links).filter(([, u]) => u).map(([t, u]) => link(t, u)).join('')}</div>
    </div>
    <img src="${p.imagem}" alt="${p.alt}" loading="lazy">
  </li>`).join('');

  $('contatos').innerHTML = [
    CONTATO.email && link(CONTATO.email, 'mailto:' + CONTATO.email),
    CONTATO.linkedin && link(CONTATO.linkedin.replace('https://www.', ''), CONTATO.linkedin),
    CONTATO.github && link(CONTATO.github.replace('https://', ''), CONTATO.github)
  ].filter(Boolean).map(a => `<li>${a}</li>`).join('');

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
      <path d="M0 ${base2 + .5}H${L}M${L / 2} ${base2}v26" stroke="var(--ink)" fill="none"/>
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
