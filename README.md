# Explorador Anatômico

**Acesse:** https://pedrongjr.github.io/explorador-anatomico/

Página web (HTML5 + WebGL) para explorar um corpo humano em 3D, no estilo do Google Earth: girar, aproximar, voar até uma região e clicar em qualquer estrutura para ver nome em português, nome latino e descrição.

## Como abrir

A página carrega os modelos da pasta `modelos/` por `fetch`, então precisa ser servida por HTTP (abrir o arquivo direto com duplo clique não funciona na maioria dos navegadores):

```

python3 -m http.server 8000
# abra http://localhost:8000
```

O site é publicado pelo GitHub Pages a partir da branch `main` (pasta raiz); cada push atualiza a página em cerca de um minuto. O primeiro acesso baixa cerca de 20 MB; músculos, articulações, fáscias e linfático (mais ~12 MB) só são baixados quando a camada é ligada.

## O que tem

- **Modelos anatômicos reais do Z-Anatomy**: cerca de 3.100 peças em 16 camadas (pele e unhas, músculos, fáscias, esqueleto, articulações e ligamentos, coração, artérias, veias, respiratório, digestório, urinário, endócrino, nervoso, olhos e orelhas, linfático, pleura e peritônio). Inclui giros do cérebro, segmentos do fígado, árvore brônquica segmentar, valvas do coração, nervos periféricos com ramos digitais e 760 pontos de referência (acidentes ósseos, partes do rosto) que aparecem ao aproximar.
- **Corpo neutro**: o sistema genital, os pelos pubianos e o cabelo foram removidos dos modelos.
- **Tudo em português do Brasil**: nomes revisados e padronizados (com o termo em latim abaixo) e descrições em português para as quase 1.300 estruturas que tinham resumo no Z-Anatomy; as demais têm uma descrição geral do grupo em português.
- **11 percursos animados** pelos órgãos, vasos e nervos reais, com o tempo de cada fase, legenda e diagramas:
  - comida (11 etapas) e água (13 etapas), com peristaltismo;
  - viagem de uma hemácia pelo corpo e pelos pulmões;
  - ciclo cardíaco com as câmaras contraindo na ordem certa, valvas abertas/fechadas, eletrocardiograma sincronizado e o som “tum-tá”;
  - caminho do ar, com o diafragma descendo e a troca gasosa nos alvéolos;
  - reflexo patelar e reflexo de retirada da mão com o caminho da dor até o córtex;
  - visão (da córnea ao córtex visual) e audição (do tímpano ao córtex auditivo);
  - insulina depois da refeição e adrenalina no susto (o coração acelera de verdade na animação).
- **Biblioteca de músculos**: 117 músculos (membros, tronco, cabeça e pescoço) com origem, inserção, ação, inervação, nome latino e notas clínicas, busca por nome ou por ação e filtro por região. Ao abrir um músculo, as áreas de **origem (vermelho) e inserção (azul)** aparecem pintadas nos ossos, calculadas a partir do contato real entre as malhas do músculo e do osso. Cada ficha traz também a irrigação, e dois botões mostram no corpo o **trajeto do nervo** (com impulsos correndo até o músculo) e o **da artéria** (com o fluxo), desde o plexo ou o tronco principal.
- **Músculos em movimento**: 15 movimentos (flexão/extensão, abdução/adução e rotação do ombro; flexão/extensão do cotovelo; pronação e supinação; flexão/extensão e desvio radial/ulnar do punho; fechar e abrir a mão; oposição do polegar; flexão/extensão e abdução/adução do quadril; joelho; tornozelo; inversão e eversão do pé; abrir e fechar a boca, com o côndilo da mandíbula deslizando para a frente). Os eixos das articulações são calculados da geometria dos ossos, os ossos giram em cadeia e os músculos se deformam acompanhando o osso mais próximo. Agonistas aparecem em vermelho e engrossam ao contrair; sinergistas em laranja; antagonistas em azul. Dá para controlar o ângulo com a mão.
- **Aprender passo a passo**: 7 aulas (ombro, braço e cotovelo, punho e mão, quadril, coxa e joelho, perna e pé, mandíbula e mastigação) que mostram os ossos e os pontos de fixação, depois cada músculo com origem e inserção, depois o movimento, e terminam com um quiz da região com perguntas de identificação e de função.
- **Cartões de revisão com repetição espaçada**: cada músculo vira até cinco cartões (reconhecer no corpo, origem, inserção, ação e inervação), em baralhos por região. O que você erra volta logo; o que acerta volta cada vez mais tarde. O progresso fica salvo no aparelho.
- **Anotações pessoais** em qualquer estrutura, salvas no aparelho, com a lista “Minhas anotações” no painel e um botão para copiar todas.
- **Usar sem internet e instalar** (no endereço do GitHub Pages): as camadas abertas ficam guardadas no aparelho, um botão baixa tudo de uma vez (32 MB) e o navegador oferece instalar como aplicativo.
- **Guia de primeiro uso** em 5 passos, navegação por teclado (setas giram, + e − aproximam, H volta ao início, Esc fecha), opção de letras maiores e respeito à preferência do sistema por menos movimento.
- **Narração em voz** em português (voz do próprio navegador) nas etapas dos percursos.
- **Modo estudo**: quiz de identificação em 5 categorias (ossos, músculos, órgãos, encéfalo, vasos) e por região, com dica, revisão dos erros e recorde salvo no aparelho.
- **Link compartilhável**: o botão de corrente (ou “Compartilhar” na ficha) copia um endereço que abre a mesma vista, camadas, estrutura selecionada, corte ou etapa do percurso.
- **Modo leve** para celulares: liga sozinho em telas pequenas (menos camadas no início, resolução menor) e pode ser trocado em Exibição.
- **Legendas na tela** que aparecem conforme cada estrutura fica grande o bastante, busca, isolar/ocultar, cortes sagital, coronal e transversal (com a face cortada preenchida na cor de cada estrutura, como numa peça anatômica), fluxo sanguíneo, batimento e respiração animados.
- **Diagramas** da pele, da unha, do néfron, da vilosidade, do capilar, do alvéolo, do olho, da orelha e da ação da insulina na célula.

`versao-procedural.html` é a versão anterior, com o corpo gerado inteiramente por código (mais leve, abre sem servidor, menos detalhada).

## Licença dos modelos

Os modelos em `modelos/` são derivados do Z-Anatomy e distribuídos sob CC BY-SA 4.0; veja `modelos/LICENCA.md`. É um material didático, não um substituto de atlas médico.
