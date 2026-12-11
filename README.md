# Site do SectorFlowOverley

Site estático de atualizações do **SectorFlowOverley**, overlay de telemetria
para Le Mans Ultimate no Windows. Publicado com GitHub Pages a partir deste
repositório, na branch `main`, raiz.

Endereço: https://euajoanasilva.github.io/SectorFlow/

## Arquivos

- `index.html` — página principal (hero com a logo oficial, atualizações, recursos,
  demonstração interativa de configuração, galeria de imagens do programa,
  tutoriais oficiais, download e instalação). As imagens são referenciadas
  por URL pública do repositório do programa
  (euajoanasilva/SectorFlowOverley, pasta `images/`), sem cópia binária aqui.
- `styles.css` — visual dark de sim racing, responsivo para celular e desktop.
- `script.js` — menu do celular, lista de atualizações e a demonstração
  interativa (temas reais do programa e interruptores de widgets; prévia
  ilustrativa, sem dados ao vivo).
- `atualizacoes.json` — **dados das versões**. É aqui que se adiciona uma
  atualização nova: copie um bloco da lista, troque `versao`, `data`
  (`AAAA-MM-DD`), `titulo`, `resumo` e `destaques`, coloque no topo da lista
  e atualize `versaoAtual`. O site inteiro passa a mostrar a versão nova.
- `favicon.svg` — ícone do site.

Sem dependências nem etapa de build: é só HTML, CSS e JavaScript puro.

## Cache do CSS/JS (importante)

O `index.html` e o `404.html` referenciam `styles.css?v=AAAAMMDD-N` e
`script.js?v=AAAAMMDD-N`. **Ao mudar `styles.css` ou `script.js`, suba esse
número de versão** nas referências (data da mudança + contador do dia, ex.:
`?v=20261211-2` → `?v=20261211-3`). Sem isso, o navegador dos visitantes pode
continuar usando o CSS/JS antigo em cache com o HTML novo, e a página aparece
quebrada (foi o que aconteceu com a seção de demonstração em 11/12/2026).

## Links oficiais do projeto

- Repositório principal: https://github.com/RomarioSantos-Oficial/SectorFlowOverley
- Releases: https://github.com/RomarioSantos-Oficial/SectorFlowOverley/releases
- Overtake: https://www.overtake.gg/downloads/sector-flow-overley.89265/updates
