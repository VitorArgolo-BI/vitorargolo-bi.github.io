// Edite só este arquivo para atualizar o site.
// estado: 'pronto' (painel conferido e repositório no ar) ou 'andamento' (painel em revisão).
// cores: identidade da empresa no cartão do projeto; para voltar ao visual neutro, apague marca e cores.
// links: preencha o endereço quando existir; os vazios não aparecem no site.

const CONTATO = {
  github: 'https://github.com/VitorArgolo-BI',
  linkedin: 'https://www.linkedin.com/in/vitorgargolo',
  email: 'vitorgargolo@gmail.com'
};

const PROJETOS = [
  { titulo: 'Curva ABC e desempenho de vendas', setor: 'Varejo', empresa: 'Casa Cerrado',
    marca: 'imagens/marcas/1-casa-cerrado.svg', cores: { escura: '#0f2e28', principal: '#007a5e', fundo: '#e9eeeb', filete: '#e5a823' },
    problema: 'O faturamento cresce, mas o lucro não. Quais produtos, lojas e descontos explicam isso?',
    abordagem: 'Limpei as vendas, montei a curva ABC no Excel e comparei preço, custo e desconto por produto, loja e vendedor em SQL.',
    achado: 'A receita subiu 7,2% e o lucro bruto caiu 9,4%. A perda está nos materiais básicos, onde o custo subiu mais que o preço e a campanha de desconto não se pagou.',
    recomendacao: 'Encerrar ou restringir a campanha dos Básicos, repassar o aumento de custo e exigir aprovação para desconto acima de 5%.',
    imagem: 'imagens/1-varejo-painel.png', alt: 'Prévia do painel de vendas de 2025: lucro bruto de R$ 2,82 milhões, queda de 9,4%. Os Básicos perderam R$ 409 mil e as outras seis categorias ganharam pouco.',
    ferramentas: 'Power Query, SQL, Excel, Power BI', estado: 'andamento',
    links: { 'Ver análise completa': 'caso.html', 'Repositório': 'https://github.com/VitorArgolo-BI/casa-cerrado-vendas', 'Painel': '' } },
  { titulo: 'Turnover e absenteísmo', setor: 'Recursos humanos', empresa: 'Meia Ponte Serviços Terceirizados',
    marca: 'imagens/marcas/2-meia-ponte.svg', cores: { escura: '#3b1538', principal: '#7b3a78', fundo: '#f3eff4', filete: '#e2553d' },
    problema: 'A rotatividade alta encarece os contratos. Em quais postos, cargos e gestores ela se concentra?',
    abordagem: 'Calculei o turnover esperado para os cargos de cada gestor, para separar o efeito do cargo do efeito da equipe.',
    achado: 'O turnover subiu de 39,9% para 44,6% por causa dos contratos novos. Cinco dos 24 postos concentram 57% das saídas, e uma única equipe teve 77 desligamentos, quando o esperado para os cargos dela era 45.',
    recomendacao: 'Ouvir a equipe que ficou 69% acima do esperado e acompanhar os primeiros 90 dias dos contratados.',
    imagem: 'imagens/2-rh-painel.png', alt: 'Prévia do painel de RH de 2025: turnover de 44,6%, 211 desligamentos e R$ 535 mil em reposição. Os contratos novos rodaram a 86,4%.',
    ferramentas: 'Python (Pandas), SQL, Power BI', estado: 'andamento',
    links: { 'Repositório': 'https://github.com/VitorArgolo-BI/rotatividade-rh', 'Painel': '' } },
  { titulo: 'Notas fiscais retidas e tempo de liberação', setor: 'Gestão hospitalar', empresa: 'Hospital Santa Aurora',
    marca: 'imagens/marcas/3-santa-aurora.svg', cores: { escura: '#0a3442', principal: '#00668c', fundo: '#edf3f5', filete: 'linear-gradient(90deg, #2f8fa3, #e8638a, #f3b48c)' },
    problema: 'Notas paradas atrasam pagamentos e geram multas. Em que etapa o fluxo trava?',
    abordagem: 'Medi o tempo de cada nota nas cinco etapas do fluxo e simulei em SQL e Excel um limite de dias para o ateste.',
    achado: 'A trava é o ateste, com quase metade do tempo de liberação. O Financeiro fica com menos de 10%. Limitar o ateste a 7 dias reduziria os pagamentos em atraso de 730 para 411 notas, segundo a simulação.',
    recomendacao: 'Limitar o ateste a 7 dias corridos, com substituto definido, e exigir pedido de compra antes da entrega.',
    imagem: 'imagens/3-hospital-painel.png', alt: 'Prévia do painel de notas de 2025: 30,9% das notas retidas e R$ 130.929 em multa e juros. O ateste leva 6,5 dias em média, 46,5% do tempo de liberação.',
    ferramentas: 'SQL, Power Query, Excel, Power BI', estado: 'andamento',
    links: { 'Repositório': 'https://github.com/VitorArgolo-BI/santa-aurora-notas', 'Painel': '' } },
  { titulo: 'Conformidade de fornecedores e contratos', setor: 'Suprimentos', empresa: 'Construtora Horizonte Planalto',
    marca: 'imagens/marcas/4-horizonte-planalto.svg', cores: { escura: '#24292e', principal: '#a04f22', fundo: '#eeeff0', filete: '#b5602f' },
    problema: 'Há certidões vencidas e aditivos sem controle. Quais contratos trazem mais risco?',
    abordagem: 'Reconstruí a situação de cada fornecedor no dia de cada pagamento, com SQL e Python.',
    achado: 'Dos 135 contratos ativos, 43 têm alguma pendência. Nas obras do DF, desde abril de 2026, 19,8% dos pagamentos sem conferência foram para fornecedor irregular, contra 1,2% dos conferidos.',
    recomendacao: 'Bloquear pagamento sem conferência, começando pelo DF, e somar os aditivos anteriores antes de aprovar um novo.',
    imagem: 'imagens/4-contratos-painel.png', alt: 'Prévia do painel de contratos: 43 dos 135 contratos ativos têm pendência, somando R$ 26,6 milhões. Cada obra aparece como um prédio em que cada janela é um contrato.',
    ferramentas: 'SQL, Python, Excel, Power BI', estado: 'andamento',
    links: { 'Repositório': 'https://github.com/VitorArgolo-BI/horizonte-contratos', 'Painel': '' } },
  { titulo: 'Inadimplência e fluxo de caixa', setor: 'Financeiro', empresa: 'Distribuidora Araguaia Alimentos',
    marca: 'imagens/marcas/5-araguaia.svg', cores: { escura: '#10213f', principal: '#2a66ae', fundo: '#edf1f7', filete: '#d8a73c' },
    problema: 'A empresa vende bem, mas falta caixa. Para onde foi o dinheiro?',
    abordagem: 'Montei a ponte entre resultado e caixa, calculei os prazos médios e previ os recebimentos pelo histórico de cada grupo de clientes.',
    achado: 'As vendas cresceram 14,3%, e o caixa caiu de R$ 1,14 milhão para R$ 14 mil. O dinheiro ficou com os clientes: o prazo médio de recebimento passou de 27,6 para 44,5 dias.',
    recomendacao: 'Cobrar os cinco maiores devedores, renegociar prazos e bloquear venda a prazo para quem deve há mais de 30 dias.',
    imagem: 'imagens/5-financeiro-painel.png', alt: 'Prévia do painel de caixa de 2025: vendas de R$ 30,4 milhões, alta de 14,3%, e caixa de R$ 14 mil, contra R$ 1,14 milhão em 2024. A inadimplência passou de 2,3% para 10,7%.',
    ferramentas: 'SQL, Python, Power BI (DAX)', estado: 'andamento',
    links: { 'Repositório': 'https://github.com/VitorArgolo-BI/araguaia-caixa', 'Painel': '' } },
  { titulo: 'SLA, atrasos e custo de frete', setor: 'Logística do agro', empresa: 'AgroRota Transportes',
    marca: 'imagens/marcas/6-agrorota.svg', cores: { escura: '#2c1a13', principal: '#8a4724', fundo: '#f3eeea', filete: 'repeating-linear-gradient(90deg, #f0c08a 0 22px, #2c1a13 22px 40px)' },
    problema: 'Atrasos na safra custam caro. Quais rotas e períodos estouram o prazo e o custo?',
    abordagem: 'Separei o tempo de carga, estrada e descarga e usei regressão para comparar motoristas em condições parecidas.',
    achado: 'Os atrasos custaram R$ 868 mil em 2025. Três rotas de porto fazem 19% das viagens e 59% desse custo, e o tempo se perde na fila de descarga, não na estrada.',
    recomendacao: 'Negociar janelas de descarga nos portos antes da safra e carregar pela manhã as rotas de até 250 km.',
    imagem: 'imagens/6-logistica-painel.png', alt: 'Prévia do painel de fretes de 2025: os atrasos custaram R$ 868 mil, alta de 35,3%, e 80,5% das entregas chegaram no prazo. Nos portos, na safra, foram 52,2%.',
    ferramentas: 'SQL, Python (regressão), Power BI', estado: 'andamento',
    links: { 'Repositório': 'https://github.com/VitorArgolo-BI/agrorota-fretes', 'Painel': '' } }
];

// Casa Cerrado, jan/2024 a dez/2025: [receita líquida em R$, margem bruta em %]
const MESES = [
  [905384, 23.5], [837391, 23.8], [987014, 24.0], [1072498, 23.9],
  [1265534, 24.0], [1188623, 23.7], [1351160, 23.7], [1327178, 23.8],
  [1159261, 23.9], [1153832, 23.7], [988088, 23.8], [816177, 24.1],
  [906620, 22.1], [882330, 22.1], [1092218, 20.0], [1175891, 19.4],
  [1342173, 19.9], [1271521, 19.6], [1493698, 20.1], [1367121, 19.8],
  [1305703, 20.4], [1261993, 19.4], [990590, 20.2], [896566, 20.1]
];
