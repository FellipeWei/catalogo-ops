# Catálogo Ops! Distribuidora

Site estático (HTML, CSS e JavaScript puro). Não precisa instalar nada.

## Como abrir
Dê dois cliques em `index.html`. Para publicar, envie a pasta inteira para qualquer
hospedagem de site estático (Netlify, Vercel, GitHub Pages, Hostinger etc.).

## Estrutura
```
index.html                  página
css/styles.css              visual (cores no topo, em :root)
js/produtos.js              ← TODOS os produtos e categorias ficam aqui
js/ilustracoes.js           desenhos provisórios das embalagens
js/app.js                   montagem da página, busca, menu
assets/img/produtos/        fotos dos produtos
assets/img/marca/           logo
```

## Trocar a foto de um produto
1. Salve a foto em `assets/img/produtos/` (PNG com fundo transparente ou fundo branco fica melhor;
   o ideal é pelo menos 800 px de largura).
2. Em `js/produtos.js`, troque `imagem: null` por `imagem: IMG + 'nome-do-arquivo.png'`.

## Adicionar um produto
Copie uma linha de produto dentro do grupo certo e mude nome e volume:
```js
{ nome: 'Açaí Zero', volume: '10 L', descricao: '', marca: '', imagem: null },
```

## Adicionar um tamanho (grupo)
Copie um bloco `{ id: 'acai-2l', titulo: ..., rotulo: ..., produtos: [...] }` e mude o `id`
(sem espaços nem acentos).

## Ativar Queijos ou Bebidas
Em `js/produtos.js`, mude `status: 'em-breve'` para `status: 'ativo'` e preencha `grupos`
como nas categorias de Açaí e Embalagens. O menu, os cards e a busca se atualizam sozinhos.

## Fotos atuais
As fotos de açaí foram recortadas do catálogo antigo e têm baixa resolução. Os itens sem foto
(Açaí Tradicional 1 L e 2 L, Açaí na Lata com Ninho) e todas as embalagens mostram um espaço
reservado até chegarem as fotos definitivas.
