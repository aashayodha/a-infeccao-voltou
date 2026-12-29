/* A infecção voltou: material de apoio à aula de SSM. O aplicativo não envia nada; as respostas ficam no localStorage. */
(function () {
  'use strict';
  const CHAVE = 'infeccao.v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pagina = document.body.dataset.pagina;
  let guarda = true;
  function ler() {
    try { const d = JSON.parse(localStorage.getItem(CHAVE)); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; }
    catch (e) { return {}; }
  }
  let dados = ler();
  if (!(dados.n >= 2 && dados.n <= 5)) dados.n = 3;
  function gravar() {
    if (!guarda) return;
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); }
    catch (e) { avisar('Não foi possível salvar neste navegador. Baixe ou imprima antes de sair.'); }
  }
  const v = (k, d) => String((d || dados)[k] || '').trim();
  let relogio;
  function avisar(t) {
    const a = $('#aviso'); a.textContent = ''; clearTimeout(relogio);
    setTimeout(() => { a.textContent = t; }, 30);
    relogio = setTimeout(() => { a.textContent = ''; }, 9000);
  }
  const ponto = t => (/[.!?…]$/.test(t) ? t : t + '.');

  /* ---------- exemplo do caso ---------- */
  const EXEMPLO = Object.assign({ n: 5 }, {
    "situacao": "a infecção no joelho de Dona Célia",
    "ambiente": "Anvisa, vigilância sanitária, ANS, CFM, Cofen, Direitos do Paciente e LGPD",
    "e1-setor": "Esterilização",
    "e1-pessoa": "Esterilização (CME)",
    "e1-fala": "O teste sai amanhã. A cirurgia é hoje.",
    "e1-conflito": "pressa × teste",
    "e1-risco": "Carga com implante usada antes do resultado do teste",
    "e1-regra": "RDC Anvisa 15/2012, art. 98, parágrafo único",
    "e1-tipo": "n",
    "e1-fala2": "Teste negativo. Agora, sim: liberada.",
    "e1-acordo": "sem teste, não",
    "e1-barreira": "Trava: sem teste negativo, a caixa não sai",
    "e2-setor": "Centro cirúrgico",
    "e2-pessoa": "Medicina",
    "e2-fala": "Assina aqui. A sala já está esperando.",
    "e2-conflito": "agenda × pausa",
    "e2-risco": "Termo assinado às pressas e checagem feita depois",
    "e2-regra": "Lei 15.378/2026, art. 14; RDC Anvisa 36/2013, art. 8º, VI",
    "e2-tipo": "r",
    "e2-fala2": "Pausa. Caixa conferida em voz alta?",
    "e2-acordo": "pausa vale",
    "e2-barreira": "Conversa antes do dia da cirurgia e pausa real",
    "e3-setor": "Casa",
    "e3-pessoa": "Paciente",
    "e3-fala": "Melhorou... e voltou.",
    "e3-conflito": "alta × dúvida",
    "e3-risco": "Alta sem folha de sinais de alerta",
    "e3-regra": "Lei 15.378/2026, art. 12, § 3º",
    "e3-tipo": "n",
    "e3-fala2": "Conheço os sinais. Liguei no mesmo dia.",
    "e3-acordo": "aviso tem dono",
    "e3-barreira": "Folha de alerta e ligações até o dia 90",
    "e4-setor": "Curativos",
    "e4-pessoa": "Medicina",
    "e4-fala": "De novo? Troca o antibiótico. Próximo!",
    "e4-conflito": "fila × causa",
    "e4-risco": "Três antibióticos sem examinar a causa",
    "e4-regra": "Código de Ética Médica, art. 32",
    "e4-tipo": "r",
    "e4-fala2": "A ferida voltou. Vamos examinar e avisar.",
    "e4-acordo": "voltou, avisa",
    "e4-barreira": "Avaliação do cirurgião, exame e aviso à CCIH",
    "e5-setor": "CCIH e qualidade",
    "e5-pessoa": "Controle de infecção (CCIH)",
    "e5-fala": "Taxa de 0,8%. Está tudo sob controle.",
    "e5-conflito": "meta × fato",
    "e5-risco": "Só conta internado. Cinco casos iguais sem investigação",
    "e5-regra": "Lei 9.431/1997, art. 1º, § 2º; Portaria 2.616/1998, Anexo I, item 3.3",
    "e5-tipo": "n",
    "e5-fala2": "Dois casos parecidos: investigar e notificar.",
    "e5-acordo": "contar todos",
    "e5-barreira": "Vigilância por 90 dias e alerta com dois casos",
    "porque": "Por que esta infecção voltou?",
    "t1": "ferida tratada como caso isolado",
    "t2": "ferida investigada, com a origem corrigida e as pessoas avisadas",
    "w": "toda ferida que volta merece uma investigação antes de outra receita",
    "c": "Ganham: pacientes operados, famílias e equipes. Podem perder: quem depende da agenda cheia para bater a meta",
    "a": "Cirurgia, CME, CCIH, ambulatório, compras, operadora, ouvidoria e navegadora",
    "o": "Direção técnica, que pode parar cirurgias, e direção administrativa, que assina os contratos",
    "e": "Anvisa, vigilância sanitária, ANS, CFM, Cofen, leis, fornecedores e imprensa",
    "p": "investiga toda ferida que volta em até 90 dias",
    "q": "exame, rastreio da caixa e navegação",
    "r": "que a próxima pessoa não infecte",
    "x1h": "Família soube do surto pela televisão e recebeu a conta antes de uma explicação",
    "x1d": "Conversa franca em até 24 horas, com fatos, e cópia do prontuário sem custo",
    "x1q": "Direção e ouvidoria",
    "x1n": "Lei 15.378/2026, arts. 9º, 12 e 19; Código de Ética Médica, arts. 34 e 88",
    "x2h": "Surto suspeito sem aviso à vigilância sanitária",
    "x2d": "Notificar a suspeita, sem esperar a certeza",
    "x2q": "CCIH e núcleo de segurança do paciente",
    "x2n": "Nota Técnica Anvisa 1/2026; RDC Anvisa 36/2013, art. 10",
    "x3h": "Foto da ferida enviada por aplicativo comum",
    "x3d": "Autorização da pessoa, canal seguro e acesso só para quem precisa",
    "x3q": "TI e privacidade",
    "x3n": "Lei 13.709/2018 (LGPD), arts. 5º, II, 6º, VII, e 46",
    "x4h": "Material alugado chega às 6h para operar às 7h",
    "x4d": "Prazo mínimo de chegada. Fora dele, a cirurgia muda de data",
    "x4q": "Compras e agenda cirúrgica",
    "x4n": "RDC Anvisa 15/2012, art. 65",
    "ind": "Pessoas com prótese de joelho acompanhadas em todas as datas até o dia 90",
    "num": "pessoas acompanhadas até o dia 90",
    "den": "total de pessoas que completaram 90 dias",
    "meta": "95% ou mais, a rever após a primeira medição",
    "resp": "Navegadora cirúrgica",
    "onde": "Uma unidade, só com prótese de joelho",
    "quando": "Dez dias úteis para testar as ligações. Depois, seguir cada pessoa até o dia 90",
    "parar": "alguém com sinal de alerta esperar mais por causa do teste"
});
  function etapas(d) {
    const l = [];
    for (let i = 1; i <= d.n; i++) {
      const g = k => v('e' + i + '-' + k, d);
      l.push({ i, setor: g('setor') || 'Etapa ' + i, pessoa: g('pessoa') || 'Paciente', fala: g('fala'), conflito: g('conflito'), risco: g('risco'), regra: g('regra'), tipo: g('tipo') === 'n' ? 'n' : 'r', fala2: g('fala2'), acordo: g('acordo'), barreira: g('barreira') });
    }
    return l;
  }
  const temFigura = d => !!v('situacao', d) && etapas(d).some(e => e.fala || e.risco);

  /* ---------- desenho ---------- */
  const NS = 'http://www.w3.org/2000/svg', FONTE = 'Poppins, Arial, sans-serif';
  const tela = document.createElement('canvas').getContext('2d');
  function largura(t, tam, b) { tela.font = (b ? '700 ' : '400 ') + tam + 'px ' + FONTE; return tela.measureText(t).width; }
  function quebrar(t, tam, b, max) {
    const linhas = []; let l = '';
    t.split(/\s+/).forEach(p => {
      while (largura(p, tam, b) > max) {
        let k = p.length; while (k > 1 && largura(p.slice(0, k), tam, b) > max) k--;
        if (l) { linhas.push(l); l = ''; }
        linhas.push(p.slice(0, k)); p = p.slice(k);
      }
      const n = l ? l + ' ' + p : p;
      if (largura(n, tam, b) > max) { linhas.push(l); l = p; } else l = n;
    });
    if (l) linhas.push(l);
    return linhas;
  }
  function el(n, a, pai) { const e = document.createElementNS(NS, n); Object.keys(a || {}).forEach(k => e.setAttribute(k, a[k])); if (pai) pai.appendChild(e); return e; }
  /* Escreve o texto no espaço dado, diminuindo a letra só até caber. */
  function texto(g, t, x, y, w, h, o) {
    o = Object.assign({ tam: 24, min: 15, cor: '#14233b', b: false, meio: true }, o);
    let tam = o.tam, l = quebrar(t, tam, o.b, w);
    while (tam > o.min && l.length * tam * 1.25 > h) { tam--; l = quebrar(t, tam, o.b, w); }
    const topo = y + (h - l.length * tam * 1.25) / 2 + tam * 0.98;
    const e = el('text', { 'font-family': FONTE, 'font-size': tam, 'font-weight': o.b ? 700 : 400, fill: o.cor, 'text-anchor': o.meio ? 'middle' : 'start' }, g);
    l.forEach((s, i) => { el('tspan', { x: o.meio ? x + w / 2 : x, y: topo + i * tam * 1.25 }, e).textContent = s; });
  }
  const ROUPA = { Paciente: '#7a4fa3', Familiar: '#d9702b', 'Recepção': '#dca500', Enfermagem: '#0a70b8', Medicina: '#ffffff', 'Esterilização (CME)': '#7fc4b8', 'Controle de infecção (CCIH)': '#dbe6f2', Compras: '#c98a2b', 'Gestão': '#33415c', 'Outra pessoa': '#0b6b5c' };
  const PELE = ['#e9b28e', '#8a5a3c', '#eab391', '#dc9d74', '#8f5d3e'], CABELO = ['#5a3825', '#1d1b1b', '#2c2c33', '#4b2b1c', '#1f1d20'];
  function boneco(g, cx, y, e, feliz) {
    const p = el('g', { transform: 'translate(' + cx + ' ' + y + ')', stroke: '#14233b', 'stroke-width': 3 }, g);
    const idoso = e.pessoa === 'Paciente', pele = PELE[(e.i - 1) % 5], cab = idoso ? '#c3c9d1' : CABELO[(e.i - 1) % 5];
    if (e.pessoa === 'Familiar' || e.pessoa === 'Outra pessoa') el('path', { d: 'M-34 0 V58 H34 V0 Z', fill: cab, stroke: 'none' }, p);
    if (idoso || e.pessoa === 'Enfermagem') el('circle', { cx: 0, cy: -38, r: 13, fill: cab, stroke: 'none' }, p);
    el('rect', { x: -11, y: 24, width: 22, height: 26, fill: pele, stroke: 'none' }, p);
    el('path', { d: 'M-55 130 C-55 72 -44 46 -14 46 H14 C44 46 55 72 55 130 Z', fill: ROUPA[e.pessoa] || '#0b6b5c' }, p);
    el('circle', { cx: 0, cy: 0, r: 31, fill: pele, stroke: 'none' }, p);
    el('path', { d: 'M-32 -2 A32 32 0 0 1 32 -2 C18 -18 -18 -18 -32 -2 Z', fill: cab, stroke: 'none' }, p);
    [-11, 11].forEach(x => el('circle', { cx: x, cy: 4, r: 3, fill: '#14233b', stroke: 'none' }, p));
    el('path', { d: feliz ? 'M-9 14 Q0 22 9 14' : 'M-9 18 Q0 11 9 18', fill: 'none', 'stroke-linecap': 'round' }, p);
    if (e.pessoa === 'Enfermagem') el('path', { d: 'M26 82 V102 M16 92 H36', stroke: '#fff', 'stroke-width': 6 }, p);
    if (e.pessoa === 'Medicina') { el('path', { d: 'M-17 48 Q0 92 17 48', fill: 'none' }, p); el('circle', { cx: 0, cy: 78, r: 6, fill: '#ffc21a' }, p); }
    if (e.pessoa === 'Recepção') el('path', { d: 'M-32 2 A32 32 0 0 1 0 -33 M-32 0 V14 Q-30 22 -18 20', fill: 'none', 'stroke-width': 4 }, p);
    if (e.pessoa === 'Esterilização (CME)') el('path', { d: 'M-35 -4 C-40 -46 40 -46 35 -4 Q0 -20 -35 -4 Z', fill: '#bfe3f2' }, p);
    if (e.pessoa === 'Controle de infecção (CCIH)') el('path', { d: 'M22 74 V104 Q28 114 34 104 V74 Z', fill: '#ffc21a' }, p);
    if (e.pessoa === 'Gestão') el('path', { d: 'M-5 48 H5 L8 84 L0 94 L-8 84 Z', fill: '#b3171d', stroke: 'none' }, p);
  }
  function marca(g, cx, cy, e, depois) {
    const c = depois ? '#0b6b5c' : e.tipo === 'n' ? '#b3171d' : '#7a5200';
    if (depois || e.tipo === 'n') el('circle', { cx, cy, r: 23, fill: c }, g); else el('rect', { x: cx - 23, y: cy - 23, width: 46, height: 46, rx: 5, fill: c }, g);
    el('text', { x: cx, y: cy + 9, 'text-anchor': 'middle', 'font-family': FONTE, 'font-size': 25, 'font-weight': 700, fill: '#fff' }, g).textContent = e.i;
  }
  const tituloFig = (d, dep) => (dep ? 'Depois da mudança: ' : 'Hoje sempre volta: ') + (v('situacao', d) || '(escreva a situação)');
  function desenhar(d, depois) {
    const W = 1600, H = depois ? 815 : 900, l = etapas(d), n = l.length, vao = 26, m = 30, bw = (W - 2 * m - (n - 1) * vao) / n, y0 = 190, bh = 548;
    const cor = depois ? '#0b6b5c' : '#0a2f5a';
    const s = el('svg', { xmlns: NS, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': tituloFig(d, depois) + '. A descrição completa está abaixo do desenho.' });
    el('rect', { width: W, height: H, fill: '#ffffff' }, s);
    texto(s, tituloFig(d, depois), m, 14, W - 2 * m, 74, { tam: 40, min: 24, b: true, cor: '#0a2f5a', meio: false });
    el('rect', { x: m, y: 100, width: W - 2 * m, height: 62, rx: 12, fill: '#eef2f7', stroke: '#4a5b73', 'stroke-width': 2, 'stroke-dasharray': '10 8' }, s);
    texto(s, 'Ambiente externo: ' + (v('ambiente', d) || '(o que obriga ou limita)'), m + 18, 102, W - 2 * m - 36, 58, { tam: 25, min: 17, meio: false });
    l.forEach((e, k) => {
      const x = m + k * (bw + vao), g = el('g', {}, s), i = 14, w = bw - 2 * i;
      el('rect', { x, y: y0, width: bw, height: bh, rx: 14, fill: depois ? '#f1f9f6' : '#f7f9fc', stroke: cor, 'stroke-width': 3 }, g);
      texto(g, e.setor, x + i, y0 + 8, w, 54, { tam: 27, min: 17, b: true, cor });
      el('rect', { x: x + i, y: y0 + 66, width: w, height: 134, rx: 16, fill: '#fff', stroke: '#14233b', 'stroke-width': 2.5 }, g);
      el('path', { d: 'M' + (x + bw / 2 - 46) + ' ' + (y0 + 199) + ' l4 22 l22 -22', fill: '#fff', stroke: '#14233b', 'stroke-width': 2.5 }, g);
      const f = depois ? e.fala2 : e.fala;
      texto(g, f ? '“' + f.replace(/^[“"]|[”"]$/g, '') + '”' : '(sem fala)', x + i + 10, y0 + 72, w - 20, 122, { tam: 25, min: 14 });
      boneco(g, x + bw / 2 - 40, y0 + 274, e, depois);
      if (e.risco || (depois && e.barreira)) marca(g, x + bw / 2 + 62, y0 + 300, e, depois);
      texto(g, depois ? (e.barreira || '(sem barreira)') : (e.risco || '(sem risco)'), x + i, y0 + 412, w, 76, { tam: 22, min: 13 });
      el('rect', { x: x + i, y: y0 + 494, width: w, height: 42, rx: 12, fill: depois ? '#d5ece5' : '#fff0c2' }, g);
      const c = depois ? e.acordo : e.conflito;
      texto(g, (depois ? 'Acordo: ' : 'Conflito: ') + (c || '?'), x + i + 6, y0 + 496, w - 12, 38, { tam: 21, min: 11, b: true, cor: depois ? '#084f44' : '#5f4000' });
      if (k < n - 1) el('path', { d: 'M' + (x + bw + 3) + ' ' + (y0 + 318) + ' l21 14 l-21 14 Z', fill: cor }, g);
    });
    const yb = y0 + bh, xa = m + bw / 2, xz = W - m - bw / 2;
    if (depois) {
      texto(s, 'Mesmo número da figura de hoje, agora com uma barreira', m, yb + 10, W - 2 * m, 50, { tam: 26, b: true, cor: '#0b6b5c' });
    } else {
      el('path', { d: 'M' + xz + ' ' + (yb + 4) + ' V' + (yb + 36) + ' H' + xa + ' V' + (yb + 22), fill: 'none', stroke: '#b3171d', 'stroke-width': 5, 'stroke-dasharray': '18 12' }, s);
      el('path', { d: 'M' + xa + ' ' + (yb + 4) + ' l-13 22 h26 Z', fill: '#b3171d' }, s);
      el('rect', { x: W / 2 - 120, y: yb + 14, width: 240, height: 44, fill: '#fff' }, s);
      texto(s, 'e volta de novo', W / 2 - 120, yb + 14, 240, 44, { tam: 26, b: true, cor: '#b3171d' });
      el('circle', { cx: m + 18, cy: 858, r: 16, fill: '#b3171d' }, s);
      texto(s, 'Norma que pode ter sido violada', m + 44, 838, 460, 40, { tam: 22, meio: false });
      el('rect', { x: 540, y: 842, width: 32, height: 32, rx: 4, fill: '#7a5200' }, s);
      texto(s, 'Risco: orientação ou norma indireta', 584, 838, 480, 40, { tam: 22, meio: false });
    }
    return s;
  }
  function linhasDescricao(d, dep) {
    return etapas(d).map(e => {
      const p = [];
      const f = dep ? e.fala2 : e.fala; if (f) p.push(e.pessoa + ' diz: “' + f + '”');
      if (dep) { if (e.acordo) p.push('Acordo: ' + e.acordo + '.'); if (e.barreira) p.push('Barreira: ' + ponto(e.barreira)); }
      else {
        if (e.conflito) p.push('Conflito: ' + e.conflito + '.');
        if (e.risco) p.push((e.tipo === 'n' ? 'Possível violação de norma: ' : 'Risco: ') + ponto(e.risco));
        if (e.regra) p.push('Regra a conferir: ' + ponto(e.regra));
      }
      return [e.setor, p.join(' ') || 'Ainda sem informação.'];
    });
  }
  function textoDescricao(d, dep) {
    return tituloFig(d, dep) + '\n' + (v('ambiente', d) ? 'Ambiente externo: ' + v('ambiente', d) + '\n' : '') + linhasDescricao(d, dep).map((x, i) => (i + 1) + '. ' + x[0] + ': ' + x[1]).join('\n');
  }

  /* ---------- campos ---------- */
  const SUSPEITO = [[/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/, 'um CPF'], [/[^\s@]+@[^\s@]+\.[a-z]{2,}/i, 'um e-mail'], [/\(?\b\d{2}\)?\s?9?\d{4}[-\s]\d{4}\b/, 'um telefone']];
  const suspeita = t => { const s = SUSPEITO.find(x => x[0].test(t)); return s && s[1]; };
  function ligarCampos(aoMudar) {
    $$('[data-campo]').forEach(c => {
      const k = c.dataset.campo;
      if (dados[k] !== undefined) c.value = dados[k];
      const muda = () => { dados[k] = c.value; gravar(); if (aoMudar) aoMudar(); };
      c.addEventListener('input', muda);
      c.addEventListener('change', () => { if (c.tagName === 'SELECT') muda(); const s = suspeita(c.value); if (s) avisar('Este texto parece ter ' + s + '. Troque por um dado fictício.'); });
    });
  }
  async function copiar(t, campo) {
    try { await navigator.clipboard.writeText(t); avisar('Copiado.'); }
    catch (e) { if (campo) { campo.focus(); campo.select(); } avisar('Não foi possível copiar sozinho. Selecione o texto e copie.'); }
  }
  function baixar(blob, nome) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  function baixarFigura(d, dep) {
    const s = desenhar(d, dep), h = +s.getAttribute('viewBox').split(' ')[3]; s.setAttribute('width', 1600); s.setAttribute('height', h);
    const im = new Image(), falha = () => avisar('Não foi possível criar a imagem.');
    im.onload = () => { const c = document.createElement('canvas'); c.width = 3200; c.height = 2 * h; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(b => { if (!b) return falha(); baixar(b, 'figura-rica-' + (dep ? 'depois' : 'hoje') + '.png'); avisar('Imagem criada. Ao compartilhar, envie também a descrição.'); }); };
    im.onerror = falha;
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
  }
  const comFontes = f => { f(); if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 20px Poppins'), document.fonts.load('700 20px Poppins')]).then(f, () => {}); };

  /* ---------- documento final (exemplo, tela e PDF) ---------- */
  const FATORES = ['Direitos do paciente e da família', 'Normas sanitárias e conselhos', 'Proteção de dados (LGPD)', 'Recursos e sistemas'];
  const NADA = '(não preenchido)';
  const min = t => (/^.[A-ZÀ-Ý]/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  const frase = d => 'Um sistema que ' + (v('p', d) || '...') + ', por meio de ' + (v('q', d) || '...') + ', para ' + (v('r', d) || '...') + '.';
  const temFrase = d => !!(v('p', d) || v('q', d) || v('r', d));
  const catwoe = d => [['T: transformação', 'O que muda?', v('t1', d) || v('t2', d) ? 'De ' + min(v('t1', d) || '...') + ' para ' + min(v('t2', d) || '...') : NADA], ['W: visão de mundo', 'Que crença dá sentido?', v('w', d) ? 'Acreditamos que ' + v('w', d) : NADA], ['C: clientes', 'Quem ganha e quem perde?', v('c', d) || NADA], ['A: atores', 'Quem faz acontecer?', v('a', d) || NADA], ['O: donos', 'Quem autoriza ou interrompe?', v('o', d) || NADA], ['E: ambiente', 'O que limita ou obriga?', v('e', d) || NADA]];
  const quadro = d => FATORES.map((f, i) => { const g = k => v('x' + (i + 1) + k, d); return [f, g('h'), g('d'), g('q'), g('n')]; }).filter(x => x.slice(1).some(Boolean)).map(x => x.map(y => y || NADA));
  const plano = d => [['Indicador', v('ind', d) || NADA], ['Conta', v('num', d) || v('den', d) ? (v('num', d) || '...') + ' ÷ ' + (v('den', d) || '...') + ' × 100' : NADA], ['Meta', v('meta', d) || NADA], ['Função responsável', v('resp', d) || NADA], ['Onde testar', v('onde', d) || NADA], ['Por quanto tempo', v('quando', d) || NADA], ['Parar se', v('parar', d) || NADA]];
  const AVISO = 'Exercício didático para aprender a usar a SSM (Soft Systems Methodology). Todas as situações, pessoas e números são fictícios. Não é relatório, denúncia, auditoria nem documento institucional.';
  const CREDITO = 'Feito com o material de apoio “A infecção voltou”, de Antonio Sergio da Silva, construído com a ajuda do Claude, da Anthropic.';
  const CAB_Q = ['Fator externo', 'Hoje: risco', 'Depois: como reduzir', 'Quem cuida', 'Regra ou fonte'];
  function no(t, txt, pai, cls) { const e = document.createElement(t); if (txt) e.textContent = txt; if (cls) e.className = cls; if (pai) pai.append(e); return e; }
  function tabela(pai, legenda, cab, linhas) {
    const r = no('div', '', pai, 'rolagem'); r.setAttribute('role', 'region'); r.setAttribute('aria-label', legenda); r.tabIndex = 0;
    const t = no('table', '', r); no('caption', legenda, t);
    const tr = no('tr', '', no('thead', '', t)); cab.forEach(c => { no('th', c, tr).scope = 'col'; });
    const b = no('tbody', '', t); linhas.forEach(l => { const x = no('tr', '', b); l.forEach((c, i) => { const y = no(i ? 'td' : 'th', c, x); if (!i) y.scope = 'row'; }); });
  }
  function montar(d, exemplo) {
    const doc = $('#documento'); doc.replaceChildren();
    const sec = (id, t) => { const s = no('section', '', doc); s.id = id; const h = no('h2', t, s); h.id = id + '-t'; s.setAttribute('aria-labelledby', h.id); return s; };
    const fig = (s, dep) => {
      const f = no('div', '', s, 'rolagem figura-doc'); f.setAttribute('role', 'region'); f.setAttribute('aria-label', dep ? 'Figura depois' : 'Figura de hoje'); f.tabIndex = 0;
      const g = desenhar(d, dep); g.setAttribute('aria-label', textoDescricao(d, dep)); f.append(g);
    };
    let s = sec('d-hoje', (exemplo ? 'Exemplo da infecção' : 'Meu exercício de SSM') + ': a figura rica de hoje');
    no('p', AVISO, s, 'aviso-doc'); fig(s, false);
    s = sec('d-catwoe', 'CATWOE: o que precisa mudar');
    const q = no('p', '', s); no('strong', 'A pergunta que ninguém fez: ', q); q.append(v('porque', d) || NADA);
    tabela(s, 'As seis perguntas do CATWOE', ['Letra', 'Pergunta', 'Resposta'], catwoe(d));
    const r = no('p', '', s, 'frase'); no('span', 'A mudança em uma frase: ', r); r.append(temFrase(d) ? frase(d) : NADA);
    s = sec('d-depois', 'A figura rica depois da mudança'); fig(s, true);
    s = sec('d-quadro', 'Quadro comparativo do ambiente externo');
    no('p', 'O grupo não controla o ambiente externo, mas pode reduzir o risco que ele traz.', s);
    const l = quadro(d); if (l.length) tabela(s, 'Risco de hoje e como reduzi-lo', CAB_Q, l); else no('p', NADA, s);
    s = sec('d-plano', 'Como testar a mudança'); tabela(s, 'Indicador e teste pequeno', ['Item', 'Resposta'], plano(d));
    s = sec('d-texto', 'As figuras em texto');
    [false, true].forEach(dep => { no('h3', tituloFig(d, dep), s); if (v('ambiente', d)) no('p', 'Ambiente externo: ' + v('ambiente', d), s); const o = no('ol', '', s); linhasDescricao(d, dep).forEach(x => { const li = no('li', '', o); no('strong', x[0] + ': ', li); li.append(x[1]); }); });
    s = sec('d-ref', 'Referências');
    if (!exemplo) no('p', 'As regras citadas no exercício foram escritas por quem o fez. Confira na fonte oficial.', s);
    const ul = no('ul', '', s, 'refs'); (window.REFS || []).filter(x => x.g === 'm' || x.id === 'n-lgpd' || (exemplo && x.g === 'n')).forEach(x => { const li = no('li', x.t + ' ', ul); if (x.u) { const a = no('a', x.u, li); a.href = x.u; } });
    no('p', CREDITO, s);
  }
  function textoTudo(d) {
    const p = l => l.map(x => x.join(': ')).join('\n');
    return ['MEU EXERCÍCIO DE SSM', AVISO, 'FIGURA RICA DE HOJE\n' + textoDescricao(d, false), 'CATWOE\nA pergunta que ninguém fez: ' + (v('porque', d) || NADA) + '\n' + p(catwoe(d).map(x => [x[0], x[2]])) + '\nA mudança em uma frase: ' + (temFrase(d) ? frase(d) : NADA), 'FIGURA RICA DEPOIS\n' + textoDescricao(d, true),
      'QUADRO COMPARATIVO DO AMBIENTE EXTERNO\n' + (quadro(d).map(x => x.map((y, i) => (i ? CAB_Q[i] + ': ' : '') + y).join('\n')).join('\n\n') || NADA), 'COMO TESTAR\n' + p(plano(d)), 'REFERÊNCIAS\n' + (window.REFS || []).filter(x => x.g === 'm' || x.id === 'n-lgpd').map(x => x.t + (x.u ? ' ' + x.u : '')).join('\n'), CREDITO].join('\n\n');
  }
  const imprimir = nome => { const t = document.title; document.title = nome; window.print(); document.title = t; };

  /* ---------- andamento ---------- */
  const PARTES = [
    ['Figura de hoje: situação e pelo menos dois riscos', 'figura.html', () => v('situacao') && etapas(dados).filter(e => e.risco).length >= 2],
    ['CATWOE completo', 'catwoe.html', () => ['t1', 't2', 'w', 'c', 'a', 'o', 'e'].every(k => v(k))],
    ['A mudança em uma frase', 'catwoe.html', () => ['p', 'q', 'r'].every(k => v(k))],
    ['Figura depois: uma barreira para cada risco', 'depois.html', () => { const r = etapas(dados).filter(e => e.risco); return r.length && r.every(e => e.barreira); }],
    ['Quadro comparativo: pelo menos um fator, com hoje e depois', 'depois.html#quadro', () => [1, 2, 3, 4].some(i => v('x' + i + 'h') && v('x' + i + 'd'))],
    ['Indicador e teste', 'depois.html', () => ['ind', 'meta', 'onde', 'parar'].every(k => v(k))]
  ];
  const feitas = () => PARTES.filter(p => p[2]()).length;

  const CENARIOS = [
    { situacao: 'a caixa de instrumentos incompleta', ambiente: 'Regras da Anvisa, fornecedores e sistemas', e: [['Esterilização', 'Esterilização (CME)', 'A caixa já chegou assim. Não deu tempo de contar.'], ['Centro cirúrgico', 'Enfermagem', 'Falta uma pinça. Pega de outra caixa!'], ['Compras', 'Compras', 'Ninguém me avisou que faltava material.']] },
    { situacao: 'a falta de álcool para as mãos', ambiente: 'Regras da Anvisa, contratos e fornecedores', e: [['Corredor', 'Familiar', 'O frasco está vazio desde cedo.'], ['Enfermaria', 'Enfermagem', 'Já pedi. Devem trazer mais tarde.'], ['Almoxarifado', 'Compras', 'No sistema, ainda tem estoque.']] },
    { situacao: 'a dúvida sobre o curativo em casa', ambiente: 'Direitos do Paciente, LGPD e agenda', e: [['Alta', 'Enfermagem', 'Expliquei rápido, porque o leito já tinha dono.'], ['Casa', 'Paciente', 'Pode molhar? Cada um me diz uma coisa.'], ['Recepção', 'Recepção', 'Curativo é só com hora marcada.']] }
  ];

  /* Figura ao vivo, nas páginas 1 e 3 do exercício. */
  function oficina(dep) {
    const pinta = () => {
      $('#figura').replaceChildren(desenhar(dados, dep));
      const p = no('p', tituloFig(dados, dep) + (v('ambiente') ? '. Ambiente externo: ' + v('ambiente') : '')), ol = no('ol');
      linhasDescricao(dados, dep).forEach(x => { const li = no('li', '', ol); no('strong', x[0] + ': ', li); li.append(x[1]); });
      $('#descricao').replaceChildren(p, ol);
    };
    const ajusta = () => { for (let i = 1; i <= 5; i++) $('#etapa' + i).hidden = i > dados.n; pinta(); };
    ligarCampos(pinta); comFontes(ajusta);
    $('#png').addEventListener('click', () => baixarFigura(dados, dep));
    return ajusta;
  }

  /* ---------- páginas ---------- */
  const paginas = {
    index() {
      const s = { caso: dados.casoFim ? 'Concluído' : '', projeto: feitas() ? feitas() + ' de ' + PARTES.length + ' partes prontas' : '' };
      $$('[data-estado]').forEach(e => { e.textContent = s[e.dataset.estado]; });
    },
    caso() {
      ligarCampos();
      const abre = id => { const s = document.getElementById(id); s.classList.remove('oculto'); return s; };
      const vai = id => { const h = $('h2', abre(id)); h.focus(); h.scrollIntoView(); };
      if (!dados.casoFim) $$('[data-oculto]').forEach(s => s.classList.add('oculto'));
      const mostra = () => { $('#minha-pergunta').textContent = v('pergunta') || 'Você preferiu só pensar.'; };
      mostra(); $('#pergunta').addEventListener('input', mostra);
      $$('[data-proximo]').forEach(b => b.addEventListener('click', () => vai(b.dataset.proximo)));
      const fim = () => { dados.casoFim = true; gravar(); mostra(); $('#pergunta-e').hidden = true; $('#pergunta').removeAttribute('aria-invalid'); vai('v4'); };
      $('#ver-domingo').addEventListener('click', () => {
        if (v('pergunta')) return fim();
        $('#pergunta-e').hidden = false; $('#pergunta').setAttribute('aria-invalid', 'true'); $('#pergunta').focus();
      });
      $('#so-pensar').addEventListener('click', fim);
    },
    exemplo() {
      const vai = () => { const a = location.hash && document.getElementById(location.hash.slice(1)); if (a) a.scrollIntoView(); };
      comFontes(() => { montar(EXEMPLO, true); vai(); });
      $('#imprimir').addEventListener('click', () => imprimir('Exemplo_SSM_a_infeccao_voltou'));
    },
    figura() {
      const ajusta = oficina(false);
      const botoes = () => { $('#mais').disabled = dados.n >= 5; $('#menos').disabled = dados.n <= 2; };
      botoes();
      $('#mais').addEventListener('click', () => { dados.n++; gravar(); ajusta(); botoes(); $('#e' + dados.n + '-setor').focus(); });
      $('#menos').addEventListener('click', () => { dados.n--; gravar(); ajusta(); botoes(); avisar('Etapa retirada do desenho. O texto volta se você adicionar a etapa de novo.'); if ($('#menos').disabled) $('#mais').focus(); });
      $('#usar-cenario').addEventListener('click', () => {
        if (v('situacao') || etapas(dados).some(e => e.fala || e.risco)) return avisar('Você já começou um exercício. Para trocar, apague as respostas na página Privacidade e acessibilidade.');
        const c = CENARIOS[$('#cenario').value]; dados.n = 3; dados.situacao = c.situacao; dados.ambiente = c.ambiente;
        c.e.forEach((x, i) => ['setor', 'pessoa', 'fala'].forEach((k, j) => { dados['e' + (i + 1) + '-' + k] = x[j]; }));
        gravar(); $$('[data-campo]').forEach(f => { if (dados[f.dataset.campo] !== undefined) f.value = dados[f.dataset.campo]; });
        ajusta(); botoes(); $('#e1-conflito').focus(); avisar('Cenário fictício pronto. Agora complete os conflitos e os riscos.');
      });
    },
    catwoe() {
      const pinta = () => { $('#frase').textContent = temFrase(dados) ? frase(dados) : 'A frase aparece aqui quando você preencher os três campos.'; };
      ligarCampos(pinta); pinta();
    },
    depois() {
      etapas(dados).forEach(e => {
        $('#leg' + e.i).textContent = 'Etapa ' + e.i + ': ' + e.setor;
        $('#hoje' + e.i).textContent = 'Hoje: ' + ([e.fala && '“' + e.fala + '”', e.risco && 'Risco: ' + ponto(e.risco)].filter(Boolean).join(' ') || 'etapa ainda sem informação na figura 1.');
      });
      oficina(true);
      if (location.hash === '#quadro') setTimeout(() => $('#quadro').scrollIntoView(), 0);
    },
    enviar() {
      comFontes(() => montar(dados, false));
      const falta = PARTES.filter(p => !p[2]());
      $('#progresso').textContent = falta.length ? feitas() + ' de ' + PARTES.length + ' partes prontas. Você pode gerar o PDF mesmo assim. Falta:' : 'Tudo pronto.';
      falta.forEach(p => { const a = no('a', p[0], no('li', '', $('#faltam'))); a.href = p[1]; });
      const caixa = $('#ficticio'), erro = $('#ficticio-e');
      caixa.addEventListener('change', () => { erro.textContent = ''; caixa.removeAttribute('aria-invalid'); });
      const liberado = () => {
        const ruim = Object.keys(dados).map(k => suspeita(String(dados[k]))).filter(Boolean);
        const t = ruim.length ? 'Há um texto que parece ter ' + ruim[0] + '. Volte e troque por um dado fictício.' : !caixa.checked ? 'Marque esta confirmação para continuar.' : '';
        erro.textContent = t; if (t) { caixa.setAttribute('aria-invalid', 'true'); caixa.focus(); }
        return !t;
      };
      $('#imprimir').addEventListener('click', () => { if (liberado()) imprimir('Exercicio_SSM_dados_ficticios'); });
      $('#baixar-txt').addEventListener('click', () => { if (liberado()) { baixar(new Blob(['\ufeff' + textoTudo(dados)], { type: 'text/plain;charset=utf-8' }), 'Exercicio_SSM_dados_ficticios.txt'); avisar('Arquivo de texto criado.'); } });
      const ASSUNTO = 'Exercício de SSM (dados fictícios)';
      const CORPO = 'Olá!\n\nEnvio em anexo o PDF do meu exercício de SSM, feito depois da aula.\n\nÉ um exercício para aprender a usar a SSM. Todas as situações, pessoas e números são fictícios. Não é relatório, denúncia nem documento institucional.\n\nMeu nome e meu e-mail devem ser usados apenas para comentar o exercício. Peço que a mensagem seja apagada ao encerrar a turma.\n\nObrigado(a).';
      $('#email').addEventListener('click', () => {
        const p = $('#para'), e = $('#para-e'), t = p.value.trim(); e.textContent = ''; p.removeAttribute('aria-invalid');
        if (t && !/^[^\s@,;?&]+@[^\s@,;?&]+\.[a-z]{2,}$/i.test(t)) { e.textContent = 'Confira o endereço. Exemplo: nome@instituicao.com.br'; p.setAttribute('aria-invalid', 'true'); p.focus(); return; }
        if (!liberado()) return;
        const a = document.createElement('a'); a.href = 'mailto:' + encodeURIComponent(t).replace('%40', '@') + '?subject=' + encodeURIComponent(ASSUNTO) + '&body=' + encodeURIComponent(CORPO.replace(/\n/g, '\r\n')); a.click();
        avisar('Mensagem aberta no seu programa de e-mail. Anexe o PDF antes de enviar. Não abriu? Use “Copiar a mensagem”.');
      });
      $('#copiar-msg').addEventListener('click', () => copiar('Assunto: ' + ASSUNTO + '\n\n' + CORPO));
    },
    ia() {
      const d = temFigura(dados) ? dados : EXEMPLO;
      const TAREFA = {
        rever: ['Aponte o que ainda falta nesta figura rica: pessoas sem voz, caminhos, conflitos, dúvidas e riscos.', 'Responda com até cinco perguntas curtas para eu levar à equipe. Não dê soluções.'],
        visoes: ['Mostre como três pessoas diferentes enxergariam esta situação: quem é cuidado, quem faz e quem decide.', 'Para cada uma, escreva uma frase que comece com “Acreditamos que”. Depois sugira o que elas têm em comum.'],
        imagem: ['Crie um desenho simples, de traço claro e fundo branco, com um quadro para cada etapa, uma pessoa em cada quadro e setas entre eles.', 'Use pessoas diversas e fictícias, sem logotipo e sem rosto de pessoa real. Copie as falas exatamente. No fim, escreva uma descrição da imagem para quem não vê.']
      };
      const pinta = () => {
        const t = TAREFA[$('#tarefa').value];
        $('#pedido').value = 'PAPEL\nVocê facilita oficinas de Soft Systems Methodology (SSM) na saúde e usa linguagem simples.\n\nSITUAÇÃO E ELEMENTOS\n' + textoDescricao(d, false) + '\n\nTAREFA\n' + t[0] + '\n\nLIMITES\nNão invente fatos, números, leis ou fontes. Se faltar informação, pergunte. Fale do processo, nunca de culpa de uma pessoa. Não dê orientação clínica.\n\nFORMATO\n' + t[1];
      };
      $('#tarefa').addEventListener('change', pinta); pinta();
      $('#copiar-pedido').addEventListener('click', () => copiar($('#pedido').value, $('#pedido')));
    },
    sobre() {
      const c = $('#confirma');
      $('#apagar-tudo').addEventListener('click', () => { c.hidden = false; $('#apagar-nao').focus(); });
      $('#apagar-nao').addEventListener('click', () => { c.hidden = true; $('#apagar-tudo').focus(); });
      $('#apagar-sim').addEventListener('click', () => { guarda = false; try { localStorage.removeItem(CHAVE); avisar('Respostas apagadas deste navegador.'); } catch (e) { avisar('Não foi possível apagar. Limpe os dados do navegador.'); } c.hidden = true; $('#apagar-tudo').focus(); });
    }
  };
  if (paginas[pagina]) paginas[pagina]();
})();
