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
- **Biblioteca de músculos**: 117 músculos (membros, tronco, cabeça e pescoço) com origem, inserção, ação, inervação, nome latino e notas clínicas, busca por nome ou por ação e filtro por região. Ao abrir um músculo, as áreas de **origem (vermelho) e inserção (azul)** aparecem pintadas nos ossos, calculadas a partir do contato real entre as malhas do músculo e do osso.
- **Músculos em movimento**: 10 movimentos (flexão/extensão, abdução/adução e rotação do ombro; flexão/extensão do cotovelo; pronação e supinação; punho; flexão/extensão e abdução/adução do quadril; joelho; tornozelo). Os eixos das articulações são calculados da geometria dos ossos, os ossos giram em cadeia e os músculos se deformam acompanhando o osso mais próximo. Agonistas aparecem em vermelho e engrossam ao contrair; sinergistas em laranja; antagonistas em azul. Dá para controlar o ângulo com a mão.
- **Aprender passo a passo**: 6 aulas (ombro, braço e cotovelo, punho e mão, quadril, coxa e joelho, perna e pé) que mostram os ossos e os pontos de fixação, depois cada músculo com origem e inserção, depois o movimento, e terminam com um quiz da região com perguntas de identificação e de função.
- **Narração em voz** em português (voz do próprio navegador) nas etapas dos percursos.
- **Modo estudo**: quiz de identificação em 5 categorias (ossos, músculos, órgãos, encéfalo, vasos) e por região, com dica, revisão dos erros e recorde salvo no aparelho.
- **Link compartilhável**: o botão de corrente (ou “Compartilhar” na ficha) copia um endereço que abre a mesma vista, camadas, estrutura selecionada, corte ou etapa do percurso.
- **Modo leve** para celulares: liga sozinho em telas pequenas (menos camadas no início, resolução menor) e pode ser trocado em Exibição.
- **Legendas na tela** que aparecem conforme cada estrutura fica grande o bastante, busca, isolar/ocultar, cortes sagital, coronal e transversal, fluxo sanguíneo, batimento e respiração animados.
- **Diagramas** da pele, da unha, do néfron, da vilosidade, do capilar, do alvéolo, do olho, da orelha e da ação da insulina na célula.

`versao-procedural.html` é a versão anterior, com o corpo gerado inteiramente por código (mais leve, abre sem servidor, menos detalhada).

## Licença dos modelos

Os modelos em `modelos/` são derivados do Z-Anatomy e distribuídos sob CC BY-SA 4.0; veja `modelos/LICENCA.md`. É um material didático, não um substituto de atlas médico.
