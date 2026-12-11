"use strict";

// Links antigos da página única (ex.: /#galeria) levam para a página
// nova correspondente, para quem guardou ou compartilhou o endereço.
(function redirecionarAncoraAntiga() {
  const pagina = window.location.pathname.split("/").pop();
  if (pagina !== "" && pagina !== "index.html") return;
  const destinos = {
    "#atualizacoes": "atualizacoes.html",
    "#demonstracao": "demonstracao.html",
    "#galeria": "galeria.html",
    "#tutoriais": "tutoriais.html",
    "#download": "download.html",
    "#instalar": "download.html#instalar",
  };
  const destino = destinos[window.location.hash];
  if (destino) window.location.replace(destino);
})();

// Menu do celular
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("menu");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(aberto));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.getElementById("ano").textContent = String(new Date().getFullYear());

function formatarData(iso) {
  if (!iso) return "";
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(data);
}

function el(tag, classe, texto) {
  const node = document.createElement(tag);
  if (classe) node.className = classe;
  if (texto != null) node.textContent = texto;
  return node;
}

async function carregarAtualizacoes() {
  const lista = document.getElementById("lista-atualizacoes");
  // A lista só existe na página de atualizações; nas outras, só a
  // versão atual (data-versao-atual) é atualizada a partir do JSON.
  const temVersaoNaPagina = document.querySelector("[data-versao-atual]");
  if (!lista && !temVersaoNaPagina) return;
  try {
    const resp = await fetch("atualizacoes.json", { cache: "no-cache" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const dados = await resp.json();

    if (dados.versaoAtual) {
      document.querySelectorAll("[data-versao-atual]").forEach((n) => {
        n.textContent = dados.versaoAtual;
      });
    }

    if (!lista) return;
    lista.replaceChildren();
    dados.atualizacoes.forEach((item, indice) => {
      const artigo = el("article", "update");
      const cab = el("div", "update-head");
      cab.append(el("span", "version", "Versão " + item.versao));
      if (indice === 0) cab.append(el("span", "badge", "Atual"));
      if (item.data) {
        const time = el("time", null, formatarData(item.data));
        time.dateTime = item.data;
        cab.append(time);
      }
      artigo.append(cab);
      if (item.titulo) artigo.append(el("h3", null, item.titulo));
      if (item.resumo) artigo.append(el("p", null, item.resumo));
      if (Array.isArray(item.destaques) && item.destaques.length) {
        const ul = el("ul");
        item.destaques.forEach((d) => ul.append(el("li", null, d)));
        artigo.append(ul);
      }
      lista.append(artigo);
    });
  } catch (erro) {
    if (!lista) return;
    lista.replaceChildren();
    const aviso = el("p", "notice");
    aviso.append("Não foi possível carregar a lista de atualizações agora. Veja o histórico completo nas ");
    const link = el("a", null, "releases oficiais no GitHub");
    link.href = "https://github.com/RomarioSantos-Oficial/SectorFlowOverley/releases";
    link.target = "_blank";
    link.rel = "noopener";
    aviso.append(link, ".");
    lista.append(aviso);
  }
}

carregarAtualizacoes();

// Demonstração interativa de configuração (prévia ilustrativa)
const demoStage = document.getElementById("demo-stage");
if (demoStage) {
  const botoesTema = demoStage.parentElement.querySelectorAll("[data-theme-btn]");
  botoesTema.forEach((btn) => {
    btn.addEventListener("click", () => {
      demoStage.dataset.theme = btn.dataset.themeBtn;
      botoesTema.forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
    });
  });
  const interruptores = document.querySelectorAll("[data-widget-toggle]");
  const vazio = demoStage.querySelector("[data-demo-empty]");
  function atualizarWidgets() {
    let algumLigado = false;
    interruptores.forEach((input) => {
      const widget = demoStage.querySelector('[data-widget="' + input.dataset.widgetToggle + '"]');
      if (widget) widget.hidden = !input.checked;
      if (input.checked) algumLigado = true;
    });
    if (vazio) vazio.hidden = algumLigado;
  }
  interruptores.forEach((input) => input.addEventListener("change", atualizarWidgets));
  atualizarWidgets();
}

// Troca de posição na demonstração, como no programa: linhas trocam de
// lugar com transição suave e o bloco da posição muda de cor por 3s
// (ganho verde / perda vermelha, entrada rápida e saída suave).
const botaoTroca = document.getElementById("simular-troca");
if (botaoTroca) {
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
  let trocando = false;
  botaoTroca.addEventListener("click", () => {
    if (trocando) return;
    const linhas = document.querySelectorAll("#demo-standings [data-swap-row]");
    if (linhas.length < 2) return;
    trocando = true;
    const [a, b] = linhas;
    const topoA = a.getBoundingClientRect().top;
    const topoB = b.getBoundingClientRect().top;
    a.parentNode.insertBefore(b, a);
    const novaOrdem = document.querySelectorAll("#demo-standings [data-swap-row]");
    novaOrdem.forEach((linha, i) => {
      linha.querySelector(".pos-block").textContent = String(i + 1);
      // O GAP é em relação ao líder: quem lidera mostra "—" e o
      // segundo colocado mostra o gap, nos dois sentidos da troca.
      const gap = linha.querySelector("[data-gap-cell]");
      if (gap) gap.textContent = i === 0 ? "—" : "+4.210";
    });
    // Quem subiu ganhou posição; quem desceu perdeu.
    const ganhou = novaOrdem[0], perdeu = novaOrdem[1];
    const pintar = (linha, classe, seta, classeSeta) => {
      const bloco = linha.querySelector(".pos-block");
      const mudanca = linha.querySelector(".change-cell");
      bloco.classList.remove("pos-fade");
      bloco.classList.add(classe);
      if (mudanca) { mudanca.textContent = seta; mudanca.className = "change-cell " + classeSeta; }
      setTimeout(() => bloco.classList.add("pos-fade"), 2200);
      setTimeout(() => {
        bloco.classList.remove(classe, "pos-fade");
        if (mudanca) { mudanca.textContent = "—"; mudanca.className = "change-cell"; }
      }, 3000);
    };
    pintar(ganhou, "pos-gain", "▲ 1", "change-up");
    pintar(perdeu, "pos-loss", "▼ 1", "change-down");
    if (!reduzMovimento.matches) {
      const dy = topoB - topoA;
      ganhou.style.transform = "translateY(" + dy + "px)";
      perdeu.style.transform = "translateY(" + (-dy) + "px)";
      requestAnimationFrame(() => {
        [ganhou, perdeu].forEach((linha) => {
          linha.style.transition = "transform .45s ease";
          linha.style.transform = "";
        });
        setTimeout(() => {
          [ganhou, perdeu].forEach((linha) => { linha.style.transition = ""; });
          trocando = false;
        }, 500);
      });
    } else {
      trocando = false;
    }
  });
}

// Tutoriais: a capa do vídeo só vira player incorporado do YouTube
// (youtube-nocookie) quando a pessoa aperta o play, para a página
// carregar leve e sem o player antes da hora.
document.querySelectorAll("[data-youtube-id]").forEach((capa) => {
  capa.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.className = "video-frame";
    iframe.src = "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(capa.dataset.youtubeId) + "?autoplay=1&rel=0";
    iframe.title = capa.dataset.youtubeTitle || "Vídeo do YouTube";
    iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    capa.replaceWith(iframe);
    iframe.focus();
  });
});
