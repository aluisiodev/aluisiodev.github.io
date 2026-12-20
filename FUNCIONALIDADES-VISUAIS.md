# Funcionalidades visuais do aluOS

Este documento explica tudo o que se **vê** no aluOS: a cara do sistema, os temas, os papéis de parede,
as janelas, as animações, o modo celular e os detalhes escondidos. O conteúdo (textos, projetos, contatos)
fica descrito no [README](README.md); aqui o assunto é a parte visual e como ela é feita.

Tudo é HTML, CSS e JavaScript puro, sem build e sem framework. A maior parte da arte é **desenhada por código**
(SVG e canvas), não por arquivos de imagem.

## Sumário

1. [Identidade visual](#1-identidade-visual)
2. [Boot](#2-boot)
3. [Área de trabalho](#3-área-de-trabalho)
4. [Janelas](#4-janelas)
5. [Barra de tarefas, menu iniciar e menu de contexto](#5-barra-de-tarefas-menu-iniciar-e-menu-de-contexto)
6. [Notificações](#6-notificações)
7. [Temas](#7-temas)
8. [Papéis de parede](#8-papéis-de-parede)
9. [Cor das janelas](#9-cor-das-janelas)
10. [Painel de controle](#10-painel-de-controle)
11. [Zizi, a assistente](#11-zizi-a-assistente)
12. [Visual de cada app](#12-visual-de-cada-app)
13. [Jogos](#13-jogos)
14. [Modo celular (aluPhone)](#14-modo-celular-aluphone)
15. [Conquistas e easter eggs](#15-conquistas-e-easter-eggs)
16. [Idioma](#16-idioma)
17. [Desempenho e acessibilidade](#17-desempenho-e-acessibilidade)
18. [Onde mexer](#18-onde-mexer)

---

## 1. Identidade visual

- **Clima:** desktops de 2004–2007 (XP, Vista, Messenger) em pixel art, com o tom de jogos como
  *Emily is Away* e *Killer Frequency*.
- **Fontes:** Pixelify Sans (interface) e VT323 (terminal e textos de "máquina"), servidas do próprio site
  (`fonts/`, licença OFL). Nos temas Frutiger a interface troca para uma fonte lisa (Segoe UI e parecidas).
- **Cantos pixelados:** janelas, botões e painéis têm o canto "mordido" em degraus, feito com `clip-path`
  (variável `--corner`), em vez de `border-radius`.
- **Relevo de 2 px:** botões e bordas usam sombras internas claras em cima e escuras embaixo, como nos
  sistemas antigos. As sombras projetadas são duras (`drop-shadow(4px 4px 0 …)`), sem desfoque.
- **Faixas de cor:** barras de título, barra de tarefas e cabeçalhos são degradês "em degraus": cinco tons
  (`--a1` a `--a5`) derivados da cor das janelas com `color-mix`, em faixas de poucos pixels.
- **Ícones em pixel art feitos em código** (`js/pixel.js`): cada ícone é desenhado numa grade 16×16 com
  retângulos, ovais, contorno automático e cantos recortados, e vira um SVG com `shape-rendering="crispEdges"`.
  Assim fica nítido em qualquer tamanho e não existe nenhum arquivo de ícone. As pastas ganham um
  "emblema" 7×7 por cima (Sobre, Projetos, Contatos, Skills).
- **Imagens sem suavização:** PNGs em pixel art e canvas de baixa resolução são ampliados com
  `image-rendering: pixelated`, para os pixels continuarem quadrados.

## 2. Boot

Ao abrir o site aparece uma tela preta com um log de inicialização que vai sendo "digitado" linha a linha
("verificando memória … ok", "abrindo a savana … ok", "alimentando o pato do Peep Studio … ok"). Depois surge o
logo do aluOS com uma barra de progresso, e a tela some num fade.

- Clicar ou apertar qualquer tecla pula o boot.
- Na mesma sessão do navegador, o boot seguinte é rápido.
- **Reiniciar** (menu iniciar ou Painel) roda o boot de novo; **Desligar** cobre tudo de preto com um efeito de monitor
  antigo (uma linha branca que se abre em 5 quadros) e mostra "Agora é seguro desligar o computador". Clicar liga de novo.

## 3. Área de trabalho

- **Ícones** em coluna à esquerda, com rótulo e sombra no texto. Um clique seleciona (o ícone fica
  destacado), dois cliques abrem. Os ícones podem ser **arrastados** para qualquer lugar, e "Organizar ícones"
  (botão direito) volta a grade ao normal. A grade se ajusta à altura da tela.
- **Seleção pelo teclado:** Enter num ícone em foco abre o app.
- **Zizi** mora no canto da área de trabalho (veja a seção 11).

## 4. Janelas

Cada app abre numa janela no estilo de 2006 (`js/desktop.js`):

- **Abrir e fechar animados:** a janela cresce de 70% para 100% em 4 quadros (`steps(4)`), como uma animação
  de sprite, e encolhe ao fechar.
- **Cascata:** cada janela nova abre um pouco deslocada da anterior, até sete degraus.
- **Arrastar** pela barra de título (sem deixar a janela sumir da tela), **redimensionar** pela alça pontilhada
  do canto inferior direito (tamanho mínimo 320×220).
- **Minimizar, maximizar e fechar** com botões desenhados em CSS. Dois cliques na barra de título
  também maximizam.
- **Foco:** a janela ativa vai para a frente, com a barra de título colorida; as outras ficam acinzentadas.
- O conteúdo da janela tem fundo bege claro (`--face`), como os sistemas da época.

## 5. Barra de tarefas, menu iniciar e menu de contexto

- **Barra de tarefas** embaixo, com o botão **aluOS** (o "orbe"), atalhos rápidos, um botão para cada janela
  aberta (clique foca, minimiza ou restaura), a bandeja com o ícone do MessagerTale (pisca quando chega
  mensagem), o botão de idioma e o **relógio**.
- **Menu iniciar:** cabeçalho com foto e nome, lista de todos os apps e projetos com ícone, coluna lateral
  (Sobre mim, Projetos, Contatos, Skills, Painel de controle), campo **"Iniciar pesquisa"** que filtra enquanto
  você digita (Enter abre o primeiro resultado, Esc fecha) e rodapé com Idioma, Reiniciar e Desligar.
- **Botão direito na área de trabalho:** abrir Kez(i)avana ou Terminal, próximo papel de parede,
  organizar ícones e Personalizar (abre o Painel).

## 6. Notificações

Poucos segundos depois do boot, notificações do **MessagerTale** sobem no canto inferior direito, como no
Messenger: "aluisio.dev acabou de entrar", depois "oiii" e "tá por aí? 👀", com a foto e um bipe gerado por
Web Audio. Elas saem deslizando sozinhas depois de 9 segundos, abrem o chat ao clicar e têm um ✕ para fechar.
As mensagens que chegaram por notificação já aparecem na conversa quando o chat abre.

## 7. Temas

O tema muda a cara do sistema inteiro: janelas, barra de tarefas, botões, fontes, menus, o celular e o estilo
dos papéis de parede. Fica em `<html data-tema="…">` e é lembrado no navegador. Escolha no Painel de controle.

| Tema | Visual | Papel de parede que vem junto |
| --- | --- | --- |
| **Pixel 2006** (padrão) | Pixel art, fonte pixelada, cantos em degrau, faixas de cor. | Aurora |
| **Frutiger Aero** | Vidro translúcido, brilho de gel nos botões, cantos arredondados, céu azul e verde, bolhas. Fonte lisa. | Céu Aero |
| **Frutiger Metro** | Tudo chapado: cores sólidas, formas retas, tipografia fina e grande, zero brilho e zero sombra. A cor das janelas pinta barras, menu iniciar e o papel de parede. Botão fechar vermelho no hover, como no Windows 8. | Metro |
| **Retrowave** | Pixel art como o Pixel 2006, mas com a paleta de pôr do sol neon: violeta, magenta, rosa, laranja e turquesa. | Estrada 57 |

- Trocar de tema também troca o papel de parede para o do tema. Depois disso dá para escolher qualquer outro.
- Nos temas Frutiger, o tamanho das fontes é compensado (`font-size-adjust`), porque os textos foram
  dimensionados para fontes pixel.
- O Peep Studio e o Terminal mantêm o visual escuro de editor em qualquer tema.

## 8. Papéis de parede

São seis: **Aurora, Savana, Noite, Céu Aero, Metro e Estrada 57**. Cada um é uma **cena desenhada por
código** em canvas (`js/fundos.js`), e o tema decide o **estilo** do desenho. Ou seja, cada papel de parede
existe em quatro versões:

- **Pixel 2006:** baixa resolução, faixas de cor com pontilhado entre elas (dithering), ampliado sem suavizar.
  Aurora, Savana e Noite usam os PNGs originais em pixel art (`img/wp-*.png`).
- **Frutiger Aero:** alta resolução, degradês lisos, sol com brilho, reflexo de vidro por cima e bolhas.
- **Frutiger Metro:** alta resolução, no máximo três faixas chapadas, formas retas, sem brilho nem sombra.
  Usa a cor das janelas.
- **Retrowave:** pixel art com a paleta do pôr do sol.

As cenas são montadas com um mesmo "pincel" (céu, sol ou lua com fases, colinas, acácias da savana, fitas de
aurora, estrelas, bolhas), que desenha cada forma de um jeito diferente por estilo. O desenho é feito uma vez
e refeito só ao redimensionar a tela, trocar de tema ou de cor. Enquanto o canvas não fica pronto, um degradê em
CSS serve de fundo.

### Estrada 57 (o único animado)

`js/estrada.js`: um **Bel Air conversível 1957** com o Aluísio e a Kezia, vistos de costas, numa estrada em
**pseudo-3D**, como nos jogos de corrida antigos (o chão é desenhado linha a linha, com zebras, faixas e
palmeiras passando).

- O carro é um sprite 80×46 desenhado em código: pneus de faixa branca, rabos de peixe com lanternas,
  para-choque cromado, placa e o brilho do sol na lataria. O Aluísio dirige; a Kezia, de cabelo comprido
  balançando no vento, dá tchau para o pôr do sol.
- O céu tem estrelas piscando, sol (listrado no Retrowave, com reflexos de lente "bem 2007"), nuvens e uma
  cidade no horizonte em paralaxe lenta.
- Cada tema tem a sua versão: pôr do sol neon (Retrowave), fim de tarde dourado com campo verde (Pixel 2006),
  dia azul com nuvens fofas (Aero) e cores chapadas na cor das janelas (Metro).
- Roda a até ~30 quadros por segundo. Fica parada se a pessoa pediu menos movimento no sistema, pausa quando a
  aba fica escondida e quando um app cobre a tela do celular.
- O jogo **Fuga de Vice** usa a mesma estrada, o mesmo carro e o mesmo céu (seção 13).

## 9. Cor das janelas

Seis cores (azul, roxo, verde, rosa, laranja e cinza) mudam a variável `--accent`. Dela saem, com `color-mix`,
os cinco tons das faixas (`--a1` a `--a5`) usados nas barras de título, barra de tarefas, botões e menus. No
Frutiger Metro a cor também pinta o papel de parede e a estrada da Estrada 57.

## 10. Painel de controle

O Painel junta toda a personalização:

- **Tema:** quatro botões com uma miniatura de cada tema.
- **Papel de parede:** miniaturas dos seis fundos, **desenhadas no estilo do tema ativo** (no Metro elas
  aparecem chapadas, no Aero com brilho, e assim por diante).
- **Cor das janelas**, **idioma**, **Reiniciar** e **Desligar**.
- **Conquistas:** quantas você já achou e a lista, com 🏆 nas encontradas e 🔒 ??? nas que faltam.

Tema, papel de parede, cor e idioma ficam salvos no navegador.

## 11. Zizi, a assistente

Uma personagem em pixel art (cabelo azul, camiseta vermelha, espada nas costas), desenhada pixel a pixel
numa grade de texto dentro do código (`js/buddy.js`).

- **Expressões:** normal, piscando (sozinha, a cada poucos segundos), rindo e brava.
- **Animações:** respira devagar, entra na tela pulando em quadros, **dança** quando você pede e dá pulinhos
  quando está guiando você.
- **Balão de fala** com opções clicáveis: tour pelo sistema, dicas, piadas, uma história em capítulos,
  Jogo da velha, falar com o Aluísio e o guia do livro de visitas.
- **Tour:** ela abre cada parte do sistema e se posiciona perto da janela para explicar.
- Pode ser **arrastada** pela tela (sem sair dela). Mandada "descansar", ela some e fica um ícone na bandeja
  para chamá-la de volta.

## 12. Visual de cada app

- **Explorador de pastas:** janela de arquivos com ícones grandes, no estilo do Windows XP.
- **Bloco de notas** (`sobre_mim.txt`) e **Propriedades** (skills e certificados), com a caixa de diálogo
  clássica de "Propriedades" e botão OK.
- **Projetos:** janela com **galeria de capturas** (imagem grande, miniaturas e legenda; capturas de celular
  aparecem numa moldura de celular), selo de contexto (cliente, curso, pessoal), seções de texto, stack e
  links. Clicar na imagem abre um **visualizador em tela cheia** com setas (← → do teclado também) e Esc para
  fechar.
- **Quarto 360°:** uma foto panorâmica por dentro de uma esfera em three.js. Arraste para olhar em volta,
  role para dar zoom, e clique nos **objetos marcados**, que abrem explicações. Começa olhando para o PC.
- **MessagerTale:** messenger dos anos 2000, com lista de contatos (com status online, ausente e offline),
  opções de resposta que aparecem em sequência, janela de conversa com barra de formatação, avatares, sons gerados na hora e a frase escolhida sendo
  "digitada" letra a letra na caixa de texto. O botão 📳 **"Chamar atenção" treme a janela**, como o nudge do
  Messenger.
- **Kez(i)avana:** navegador com barra de endereço e abas de sites paródia, cada um com a sua cara:
  LigadIn (feed com posts, reações e comentários), DogHub (com estatísticas reais do GitHub e gráfico de
  contribuições), Alulugle, YouInTheScreen…, imaíu, clicajogos, musikzify, ebaa!, Clima da Selva de Pedra,
  yakurt e Kezpédia. Endereços que não existem caem numa página 404 com girafa.
- **Peep Studio:** IDE escura com árvore de arquivos, abas, **realce de sintaxe** (CodeMirror, carregado só
  quando o app abre), painel de saída e o pato roxo de mascote. No celular vira uma "IDE de bolso", com os
  arquivos numa gaveta e uma fileira de teclas de símbolos.
- **Concord:** app de chat de comunidade com lista de canais, membros, mensagens com avatar e cargo,
  e um **canal de voz** em que um anel verde acende em volta de quem está "falando" no ritmo da música lo-fi.
- **Terminal:** tela preta com fonte VT323, cursor piscando e comandos em português e inglês.
- **Lixeira:** lista de arquivos "jogados fora" que abrem para espiar.

## 13. Jogos

Todos desenhados em pixel art num canvas, com recordes salvos e ranking:

- **Cobrinha, Jogo da velha, Pato Clicker e Memória** (clicajogos). No celular a Cobrinha ganha um
  direcional na tela.
- **Jogo da velha contra a Zizi:** ela reage com expressões e provocações.
- **Pato Voador:** céu de fim de tarde em faixas.
- **Plantão Noturno no Museu da Savana:** escritório de segurança à noite, com câmeras, portas e bateria.
- **Batalha de Ritmo contra a Zizi:** setas caindo em pistas, três dificuldades, cada uma com música
  original gerada pelo Web Audio. No celular dá para tocar direto na pista.
- **Fuga de Vice:** o Bel Air da Estrada 57 fugindo da polícia na mesma estrada pseudo-3D, no estilo do tema
  ativo. Trânsito, nitro, blitz com uma faixa livre, viatura com giroflex vermelho e azul piscando e um
  medidor de alerta com cinco giroflex. No celular, metade esquerda e metade direita da tela viram o volante.

## 14. Modo celular (aluPhone)

Em telas pequenas (até 760 px, ou toque até 1024 px) o aluOS vira um **celular** (`js/mobile.js` e
`css/mobile.css`). A troca é automática ao redimensionar.

- **Tela de bloqueio:** relógio grande, data, notificações (MessagerTale e Banco Savana) e o
  **"deslize para desbloquear"** com o brilho correndo pelo texto. Desbloqueia arrastando, deslizando para cima
  ou tocando.
- **Tela inicial:** barra de status (hora, sinal, bateria, "aluPhone"), um widget com relógio e cartão de
  perfil, ícones em **duas páginas** com pontinhos indicadores, e um **dock** embaixo. O fundo é o mesmo papel
  de parede do tema, com bolhas flutuando.
- **Apps em tela cheia**, com barra de título e botão voltar; a barra inferior (ou um deslize) volta para a
  tela inicial. Os apps do desktop se adaptam à tela pequena.
- **Notificações** descem do topo da tela.
- **Ligação surpresa:** em algum momento o Aluísio "liga". A tela de chamada entra com o avatar pulsando,
  o ícone de telefone balançando, o toque escolhido tocando e o celular vibrando. Recusar ou não atender
  vira uma mensagem.
- **Apps só do celular:** Mensagens (SMS), Banco Savana (extrato e saldo) e Toques (melodias originais).
- **Zizi flutuando** por cima das telas.
- **Temas no celular:** no Pixel 2006 e no Retrowave o celular também fica em pixel art (blocos chapados,
  bordas em relevo, fonte pixelada); o Aero tem vidro e brilho; o Metro, blocos chapados na cor das janelas.
- **Celular deitado:** a tela de bloqueio vira duas colunas (hora à esquerda, notificações à direita) e a tela
  inicial se reorganiza numa faixa só.
- **iPhone:** campos com fonte de 16 px para o Safari não dar zoom; o áudio é destravado no primeiro toque,
  para os toques e a ligação funcionarem mesmo com a chave do silencioso.

## 15. Conquistas e easter eggs

São **44 conquistas** escondidas (algumas só no celular). Cada uma aparece num **aviso que desce do topo**
da tela com ícone, título e descrição. Quem acha todas ganha um aviso especial com coroa 👑. O Painel de
controle mostra o progresso.

<details>
<summary>Alguns segredos visuais (spoiler)</summary>

- **Código Konami** (↑↑↓↓←→←→BA): girafas, zebra, elefante e leão desfilam pela tela.
- Digitar **quack** em qualquer lugar: o pato do Peep Studio atravessa a tela.
- Digitar **savana**: o papel de parede vira Savana e passa um "ROAAAR 🦁".
- Clicar **5 vezes no relógio**: ele vira "12:00 AM" por alguns segundos.
- **kez://segredo** no Kez(i)avana abre uma página secreta.
- Um ponto escondido no Quarto 360° e um prêmio para quem olha todos os objetos.
- A Lixeira tem dicas.

</details>

## 16. Idioma

Português e inglês, pelo botão 🌐 da barra de tarefas, pelo menu iniciar ou pelo Painel. A troca refaz a
interface inteira, inclusive os sites do Kez(i)avana, os posts do LigadIn, a Zizi e as conquistas.

## 17. Desempenho e acessibilidade

- **Sem imagens para a interface:** ícones, Zizi, carros e cenas são desenhados em código, então o site
  carrega pouco. Bibliotecas pesadas (CodeMirror, Pyodide, three.js) só baixam quando o app que usa abre.
- **Menos movimento:** a Estrada 57 fica parada se o sistema pede `prefers-reduced-motion`.
- **Animação pausa sozinha** quando a aba some ou quando nada dela está visível.
- **Rótulos para leitores de tela** nos botões de janela, no visualizador de imagens e nos controles do
  celular. Janelas têm `role="dialog"`.
- **Teclado:** Enter abre ícones, Esc fecha menu iniciar, menu de contexto e visualizador, setas navegam pelas
  imagens.

## 18. Onde mexer

| O que | Arquivo |
| --- | --- |
| Visual base (Pixel 2006), janelas, apps, jogos | `css/style.css` |
| Temas Aero, Metro e Retrowave | `css/temas.css` |
| Celular | `css/mobile.css`, `js/mobile.js` |
| Temas, papéis de parede, cor e boot | `js/main.js` |
| Cenas dos papéis de parede por tema | `js/fundos.js` |
| Estrada 57 (cena animada e o carro) | `js/estrada.js` |
| Ícones em pixel art | `js/pixel.js` |
| Janelas, barra de tarefas, menu iniciar, notificações | `js/desktop.js` |
| Zizi | `js/buddy.js` |
| Conquistas e easter eggs | `js/eggs.js` |
| Painel de controle, pastas e janela de projeto | `js/apps.js` |
| Quarto 360° | `js/quarto.js` |
