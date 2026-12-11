# Site do SectorFlowOverley

Site estático do **SectorFlowOverley**, overlay de telemetria para
Le Mans Ultimate no Windows. Publicado com GitHub Pages a partir deste
repositório, na branch `main`, raiz.

Endereço: https://euajoanasilva.github.io/SectorFlow/

## Páginas

Cada item do menu carrega a sua própria página:

- `index.html` — página inicial (hero com a logo oficial, versão atual,
  recursos e links para as outras páginas). Links antigos com âncora
  (`#galeria`, `#demonstracao`, `#tutoriais` etc.) são redirecionados
  pelo `script.js` para a página nova correspondente.
- `atualizacoes.html` — linha do tempo de versões, a partir de
  `atualizacoes.json`.
- `demonstracao.html` — demonstração interativa de configuração
  (“Teste aqui mesmo”): temas reais do programa, interruptores de
  widgets, logos das marcas e simulação de troca de posição. Prévia
  ilustrativa, sem dados ao vivo.
- `galeria.html` — imagens e ícones do programa separados por badges,
  clima, bandeiras e marcas de carros por categoria (marca repetida em
  cada categoria dela; sem LMGT4 nem Porsche Cup, que não existem).
- `imagens-reais.html` — capturas de tela reais do programa e das telas
  de edição, tiradas das notas das releases oficiais
  (RomarioSantos-Oficial/SectorFlowOverley), referenciadas pelas URLs
  estáveis `github.com/user-attachments/assets/...` das releases.
- `tutoriais.html` — vídeos oficiais do projeto com a capa real de
  cada vídeo e player incorporado do YouTube (youtube-nocookie, só
  carrega ao apertar o play), mini tutorial em GIF
  (`sectorflowoverley-mini-tutorial.gif`, 1min24s em loop, acima do
  passo a passo) e mini tutorial guiado de instalação e configuração
  com capturas reais.
- `download.html` — download pelas páginas oficiais, requisitos e como
  instalar e atualizar.
- `termos.html` — Termos de Serviço.
- `desenvolvedores.html` — desenvolvedores do projeto (Romario,
  desenvolvedor principal, e Joana), com foto de perfil do GitHub e
  links das redes sociais de cada um.
- `404.html` — página de erro.

As imagens do programa são referenciadas por URL pública (repositório
euajoanasilva/SectorFlowOverley, pasta `images/`, e capturas das
releases oficiais), sem cópia binária aqui: o envio pelo conector do
GitHub aceita só arquivos de texto UTF-8. Única exceção:
`sectorflowoverley-mini-tutorial.gif` fica na raiz do repositório,
enviado pela interface web do GitHub — não apague esse arquivo em
pushes de snapshot (ele não está na cópia local de trabalho).

## Arquivos de apoio

- `styles.css` — visual dark de sim racing, responsivo para celular e
  desktop, compartilhado por todas as páginas.
- `script.js` — redirecionamento das âncoras antigas, menu do celular,
  lista de atualizações, versão atual e a demonstração interativa.
- `atualizacoes.json` — **dados das versões**. É aqui que se adiciona uma
  atualização nova: copie um bloco da lista, troque `versao`, `data`
  (`AAAA-MM-DD`), `titulo`, `resumo` e `destaques`, coloque no topo da
  lista e atualize `versaoAtual`. O site inteiro passa a mostrar a
  versão nova.
- `favicon.svg` — ícone do site.

Sem dependências nem etapa de build: é só HTML, CSS e JavaScript puro.
O site não usa cookies, analytics nem rastreamento; o player do
YouTube na página de Tutoriais só carrega quando a pessoa aperta o
play na capa do vídeo.

## Cache do CSS/JS (importante)

Todas as páginas e o `404.html` referenciam `styles.css?v=AAAAMMDD-N` e
`script.js?v=AAAAMMDD-N`. **Ao mudar `styles.css` ou `script.js`, suba
esse número de versão em todas as páginas** (data da mudança + contador
do dia, ex.: `?v=20261211-4` → `?v=20261211-5`). Sem isso, o navegador
dos visitantes pode continuar usando o CSS/JS antigo em cache com o
HTML novo, e a página aparece quebrada (foi o que aconteceu com a seção
de demonstração em 11/12/2026).

Além disso, o CSS crítico do topo/menu (regras essenciais de
`.topbar`, `.topbar-inner`, `.brand`, `.nav`, `.nav-toggle` e o
breakpoint do botão Menu em ≤1120px) é **duplicado inline no `<head>`
de cada página, de propósito**, logo depois do link do `styles.css`,
com seletores mais específicos que vencem regras antigas de
`.wrap`/`.topbar-inner`/`.nav` vindas de um `styles.css` em cache.
Assim o menu fica em uma linha só no desktop mesmo se o CSS externo
vier antigo (foi o que aconteceu em 11/12/2026: algumas páginas
quebravam o menu em duas linhas e outras não, conforme o cache).
Ao mudar o visual do topo, atualize **os dois lugares** — `styles.css`
e o bloco inline das 9 páginas — mantendo os valores iguais, e suba a
versão das referências como acima.

## Links oficiais do projeto

- Repositório principal: https://github.com/RomarioSantos-Oficial/SectorFlowOverley
- Releases: https://github.com/RomarioSantos-Oficial/SectorFlowOverley/releases
- Overtake: https://www.overtake.gg/downloads/sector-flow-overley.89265/updates
