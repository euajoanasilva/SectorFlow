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

## Links oficiais do projeto

- Repositório principal: https://github.com/RomarioSantos-Oficial/SectorFlowOverley
- Releases: https://github.com/RomarioSantos-Oficial/SectorFlowOverley/releases
- Overtake: https://www.overtake.gg/downloads/sector-flow-overley.89265/updates
