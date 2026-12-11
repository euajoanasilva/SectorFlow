"use strict";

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
  try {
    const resp = await fetch("atualizacoes.json", { cache: "no-cache" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const dados = await resp.json();

    if (dados.versaoAtual) {
      document.querySelectorAll("[data-versao-atual]").forEach((n) => {
        n.textContent = dados.versaoAtual;
      });
    }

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
