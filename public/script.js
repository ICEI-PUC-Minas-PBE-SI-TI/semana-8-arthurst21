// B.1. Dados
const catalogo = [
  {id:1,titulo:"O Poderoso Chefão",tipo:"filme",ano:1972,generos:["drama","crime"],nota:9.7,assistido:true},
  {id:2,titulo:"Interestelar",tipo:"filme",ano:2014,generos:["ficção científica","aventura","drama"],nota:9.0,assistido:true},
  {id:3,titulo:"Breaking Bad",tipo:"serie",ano:2008,generos:["drama","thriller","crime"],nota:9.5,assistido:true},
  {id:4,titulo:"Parasita",tipo:"filme",ano:2019,generos:["thriller","drama"],nota:8.6,assistido:false},
  {id:5,titulo:"Dark",tipo:"serie",ano:2017,generos:["ficção científica","mistério","thriller"],nota:8.8,assistido:false},
  {id:6,titulo:"Clube da Luta",tipo:"filme",ano:1999,generos:["drama","thriller"],nota:8.5,assistido:true},
  {id:7,titulo:"Chernobyl",tipo:"serie",ano:2019,generos:["drama","histórico"],nota:9.4,assistido:false},
  {id:8,titulo:"Pulp Fiction",tipo:"filme",ano:1994,generos:["crime","drama"],nota:8.9,assistido:true},
];

// B.2. Acesso
console.log("=== CATÁLOGO ===", catalogo);
console.log("1º título:", catalogo[0].titulo);
console.log("Ano do último:", catalogo[catalogo.length-1].ano);
const g2 = catalogo[2].generos[1];
console.log("2º gênero do 3º item:", g2 ?? "Não existe — só há 1 gênero.");

// B.3-A. forEach
console.log("\n=== A) TÍTULOS ===");
catalogo.forEach(i => console.log(`- [${i.tipo}] ${i.titulo} (${i.ano})`));

// B.3-B. map
const titulosEmCaixaAlta = catalogo.map(i => i.titulo.toUpperCase());
console.log("\n=== B) CAIXA ALTA ===", titulosEmCaixaAlta);

// B.3-C. filter
const naoAssistidos = catalogo.filter(i => !i.assistido);
console.log(`\n=== C) NÃO ASSISTIDOS: ${naoAssistidos.length} ===`);
naoAssistidos.forEach(i => console.log(" •", i.titulo));

// B.3-D. find
const destaque = catalogo.find(i => i.nota >= 9);
console.log("\n=== D) NOTA >= 9 ===", destaque ? `${destaque.titulo} (${destaque.nota})` : "Nenhum encontrado.");

// B.3-E. reduce
const mediaGeral = catalogo.reduce((a,i) => a+i.nota, 0) / catalogo.length;
const assistidos = catalogo.filter(i => i.assistido);
const mediaAssistidos = assistidos.reduce((a,i) => a+i.nota, 0) / assistidos.length;
console.log(`\n=== E) MÉDIAS ===\nGeral: ${mediaGeral.toFixed(2)} | Assistidos: ${mediaAssistidos.toFixed(2)}`);

// B.3-F. some / every
console.log("\n=== F) CHECAGENS ===");
console.log("Algum ano < 2000?", catalogo.some(i => i.ano < 2000) ? "SIM ✓" : "NÃO ✗");
console.log("Todos têm gênero?", catalogo.every(i => i.generos.length >= 1) ? "SIM ✓" : "NÃO ✗");

// B.4. DOM
const top3 = [...catalogo].sort((a,b) => b.nota-a.nota).slice(0,3);
const stars = n => "★".repeat(Math.round(n/2)) + "☆".repeat(5-Math.round(n/2));
const medals = ["gold","silver","bronze"], emoji = ["🥇","🥈","🥉"];

document.getElementById("output").innerHTML = `
  <div class="stats-row">
    ${[["Total",catalogo.length,"white"],["Filmes",catalogo.filter(i=>i.tipo==="filme").length,""],["Séries",catalogo.filter(i=>i.tipo==="serie").length,""],["Não assistidos",naoAssistidos.length,"red"]]
      .map(([l,v,c])=>`<div class="stat-card"><span class="stat-label">${l}</span><span class="stat-value ${c}">${v}</span></div>`).join("")}
  </div>
  <div class="section">
    <div class="section-header"><span class="section-title">Média Geral de Notas</span><span class="tag tag-yellow">reduce</span></div>
    <div class="avg-block">
      <div class="avg-num">${mediaGeral.toFixed(2)}</div>
      <div class="avg-bar-wrap"><div class="avg-bar-fill" id="avgBar" style="width:0%"></div></div>
      <div class="avg-desc">Média dos assistidos: <strong style="color:var(--text)">${mediaAssistidos.toFixed(2)}</strong> · ${catalogo.length} títulos</div>
    </div>
  </div>
  <div class="section">
    <div class="section-header"><span class="section-title">Mini Ranking — Top 3 Notas</span><span class="tag tag-yellow">sort + slice</span></div>
    <div class="ranking-list">
      ${top3.map((item,i)=>`
        <div class="ranking-item">
          <span class="rank-num ${medals[i]}">${emoji[i]}</span>
          <div class="rank-info">
            <div class="rank-title">${item.titulo}</div>
            <div class="rank-meta">${item.tipo} · ${item.ano} &nbsp;·&nbsp; <span class="stars">${stars(item.nota)}</span></div>
          </div>
          <div class="rank-score">${item.nota.toFixed(1)}</div>
        </div>`).join("")}
    </div>
  </div>`;

requestAnimationFrame(() => { document.getElementById("avgBar").style.width = `${mediaGeral*10}%`; });