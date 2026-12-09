/* =====================================================================
   CATÁLOGO OPS! DISTRIBUIDORA — DADOS DOS PRODUTOS
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para:
     • adicionar, remover ou renomear produtos;
     • trocar imagens (basta colocar o arquivo em assets/img/produtos/
       e escrever o nome dele no campo "imagem");
     • criar novas categorias ou novos grupos de tamanho.

   Campos de cada produto:
     nome       → nome completo exibido no card            (obrigatório)
     volume     → tamanho / volume, ex.: "1 L", "500 ml"   (obrigatório)
     descricao  → texto curto opcional                      (pode ficar "")
     marca      → marca do produto, quando houver           (pode ficar "")
     imagem     → caminho da foto. Use null enquanto não houver foto:
                  o site mostra um espaço reservado elegante.
     estilo     → "foto" quando a imagem é uma foto com fundo (não recortada):
                  ela aparece em uma moldura arredondada dentro do card.
     ilustracao → (só embalagens) desenho usado enquanto não há foto:
                  "hamburgueira" | "marmitex" | "cumbuca" | "copo" | "tampa"

   Para uma nova categoria, copie um bloco { id: ..., grupos: [...] }
   e mude "status" para "ativo" quando ela tiver produtos.
   ===================================================================== */

const IMG = 'assets/img/produtos/';
const POLPA = 'assets/img/produtos/polpas/polpa-';

window.CATALOGO = [
  /* ------------------------------------------------------------- AÇAÍ */
  {
    id: 'acai',
    nome: 'Açaí',
    icone: 'acai',
    status: 'ativo',
    resumo: 'Potes, baldes e lata, do 1 litro ao 10 litros.',
    grupos: [
      {
        id: 'acai-1l',
        titulo: 'Açaí de 1 litro',
        rotulo: '1 L',
        produtos: [
          { nome: 'Açaí Tradicional',        volume: '1 L', descricao: 'Creme de açaí.', marca: 'Energia Mais', imagem: IMG + 'acai-tradicional-1l.png' },
          { nome: 'Açaí com Ninho',          volume: '1 L', descricao: '', marca: 'Energia Natural', imagem: IMG + 'acai-ninho-1l.png' },
          { nome: 'Açaí com Creme de Morango', volume: '1 L', descricao: 'Sorbet de açaí com guaraná e sorvete sabor morango.', marca: 'Energia Mais', imagem: IMG + 'acai-morango-1l.png' }
        ]
      },
      {
        id: 'acai-2l',
        titulo: 'Açaí de 2 litros',
        rotulo: '2 L',
        produtos: [
          { nome: 'Açaí Tradicional', volume: '2 L', descricao: '', marca: 'Energia Natural', imagem: IMG + 'acai-tradicional-2l.png' },
          { nome: 'Açaí Zero',        volume: '2 L', descricao: 'Sorbet de açaí com guaraná, sem adição de açúcar.', marca: 'Energia Natural', imagem: IMG + 'acai-zero.png' }
        ]
      },
      {
        id: 'acai-5l',
        titulo: 'Açaí de 5 litros',
        rotulo: '5 L',
        produtos: [
          { nome: 'Açaí Premium', volume: '5 L', descricao: '', marca: 'Energia Natural', imagem: IMG + 'acai-premium-10l.png' },
          { nome: 'Açaí Zero',    volume: '5 L', descricao: 'Sorbet de açaí com guaraná, sem adição de açúcar.', marca: 'Energia Natural', imagem: IMG + 'acai-zero.png' }
        ]
      },
      {
        id: 'acai-10l',
        titulo: 'Açaí de 10 litros',
        rotulo: '10 L',
        produtos: [
          { nome: 'Açaí Premium',     volume: '10 L', descricao: '', marca: 'Energia Natural', imagem: IMG + 'acai-premium-10l.png' },
          { nome: 'Açaí Tradicional', volume: '10 L', descricao: '', marca: 'Energia Natural', imagem: IMG + 'acai-tradicional-2l.png' }
        ]
      },
      {
        id: 'acai-lata',
        titulo: 'Açaí na lata',
        rotulo: 'Lata',
        produtos: [
          { nome: 'Açaninho na Lata', volume: '400 ml', descricao: 'Sorvete de açaí e sorvete sabor leite. Peso líquido 300 g.', marca: 'Energia Natural', imagem: IMG + 'acaninho-na-lata.png' }
        ]
      }
    ]
  },

  /* -------------------------------------------------- POLPAS DE FRUTAS */
  {
    id: 'polpas',
    nome: 'Polpas de Frutas',
    icone: 'polpas',
    status: 'ativo',
    resumo: 'Polpas congeladas Vitale Frutti, pacotes de 100 g.',
    grupos: [
      {
        id: 'polpas-frutas',
        titulo: 'Polpas de frutas',
        rotulo: 'Sabores',
        produtos: [
          { nome: 'Polpa de Abacaxi',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'abacaxi.png' },
          { nome: 'Polpa de Açaí Médio', volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'acai-medio.png' },
          { nome: 'Polpa de Acerola',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'acerola.png' },
          { nome: 'Polpa de Amora',     volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'amora.png' },
          { nome: 'Polpa de Cacau',     volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'cacau.png' },
          { nome: 'Polpa de Caju',      volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'caju.png' },
          { nome: 'Polpa de Cupuaçu',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'cupuacu.png' },
          { nome: 'Polpa de Goiaba',    volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'goiaba.png' },
          { nome: 'Polpa de Graviola',  volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'graviola.png' },
          { nome: 'Polpa de Laranja',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'laranja.png' },
          { nome: 'Polpa de Limão',     volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'limao.png' },
          { nome: 'Polpa de Manga',     volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'manga.png' },
          { nome: 'Polpa de Maracujá',  volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'maracuja.png' },
          { nome: 'Polpa de Morango',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'morango.png' },
          { nome: 'Polpa de Tangerina', volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'tangerina.png' },
          { nome: 'Polpa de Uva',       volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'uva.png' }
        ]
      },
      {
        id: 'polpas-mistas',
        titulo: 'Polpas mistas',
        rotulo: 'Mistas',
        produtos: [
          { nome: 'Polpa Mista de Abacaxi com Hortelã', volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'abacaxi-hortela.png' },
          { nome: 'Polpa Mista de Acerola e Laranja',   volume: '100 g', descricao: '', marca: 'Vitale Frutti', imagem: POLPA + 'acerola-laranja.png' }
        ]
      },
      {
        id: 'polpas-detox',
        titulo: 'Linha Detox',
        rotulo: 'Detox',
        produtos: [
          { nome: 'Polpa Detox Energia',    volume: '100 g', descricao: 'Laranja, morango, beterraba, cenoura e gengibre.', marca: 'Vitale Frutti', imagem: POLPA + 'detox-energia.png' },
          { nome: 'Polpa Detox Equilíbrio', volume: '100 g', descricao: 'Abacaxi, limão, hortelã, couve e gengibre.', marca: 'Vitale Frutti', imagem: POLPA + 'detox-equilibrio.png' }
        ]
      }
    ]
  },

  /* ------------------------------------------------------- EMBALAGENS */
  {
    id: 'embalagens',
    nome: 'Embalagens',
    icone: 'embalagens',
    status: 'ativo',
    resumo: 'Isopor, copos e tampas para delivery e balcão.',
    aviso: 'Imagens ilustrativas.',
    grupos: [
      {
        id: 'hamburgueiras',
        titulo: 'Hamburgueiras de isopor',
        rotulo: 'Hamburgueiras',
        produtos: [
          { nome: 'Hamburgueira de isopor nº 1', volume: 'Nº 1', descricao: '', marca: '', imagem: null, ilustracao: 'hamburgueira', escala: 0.82 },
          { nome: 'Hamburgueira de isopor nº 2', volume: 'Nº 2', descricao: '', marca: '', imagem: null, ilustracao: 'hamburgueira', escala: 0.91 },
          { nome: 'Hamburgueira de isopor nº 3', volume: 'Nº 3', descricao: '', marca: '', imagem: null, ilustracao: 'hamburgueira', escala: 1 }
        ]
      },
      {
        id: 'marmitex',
        titulo: 'Marmitex de isopor com tampa',
        rotulo: 'Marmitex',
        produtos: [
          { nome: 'Marmitex de isopor com tampa', volume: '500 ml', descricao: '', marca: '', imagem: null, ilustracao: 'marmitex', escala: 0.82 },
          { nome: 'Marmitex de isopor com tampa', volume: '750 ml', descricao: '', marca: '', imagem: null, ilustracao: 'marmitex', escala: 0.91 },
          { nome: 'Marmitex de isopor com tampa', volume: '900 ml', descricao: '', marca: '', imagem: null, ilustracao: 'marmitex', escala: 1 }
        ]
      },
      {
        id: 'cumbucas',
        titulo: 'Cumbucas de isopor',
        rotulo: 'Cumbucas',
        produtos: [
          { nome: 'Cumbuca de isopor', volume: '300 ml', descricao: '', marca: '', imagem: null, ilustracao: 'cumbuca', escala: 0.86 },
          { nome: 'Cumbuca de isopor', volume: '500 ml', descricao: '', marca: '', imagem: null, ilustracao: 'cumbuca', escala: 1 }
        ]
      },
      {
        id: 'copos',
        titulo: 'Copos',
        rotulo: 'Copos',
        produtos: [
          { nome: 'Copo', volume: '200 ml', descricao: '', marca: '', imagem: null, ilustracao: 'copo', escala: 0.70 },
          { nome: 'Copo', volume: '330 ml', descricao: '', marca: '', imagem: null, ilustracao: 'copo', escala: 0.78 },
          { nome: 'Copo', volume: '400 ml', descricao: '', marca: '', imagem: null, ilustracao: 'copo', escala: 0.85 },
          { nome: 'Copo', volume: '500 ml', descricao: '', marca: '', imagem: null, ilustracao: 'copo', escala: 0.92 },
          { nome: 'Copo', volume: '770 ml', descricao: '', marca: '', imagem: null, ilustracao: 'copo', escala: 1 }
        ]
      },
      {
        id: 'tampas',
        titulo: 'Tampas para copos',
        rotulo: 'Tampas',
        produtos: [
          { nome: 'Tampa para copo', volume: 'Compatível com os copos do catálogo', descricao: '', marca: '', imagem: null, ilustracao: 'tampa', escala: 1 }
        ]
      }
    ]
  },

  /* ---------------------------------------------- PRÓXIMAS CATEGORIAS */
  {
    id: 'queijos',
    nome: 'Queijos',
    icone: 'queijos',
    status: 'em-breve',          // troque para 'ativo' ao cadastrar produtos
    resumo: 'Categoria em preparação.',
    grupos: []
  },
  {
    id: 'bebidas',
    nome: 'Bebidas',
    icone: 'bebidas',
    status: 'em-breve',
    resumo: 'Categoria em preparação.',
    grupos: []
  }
];

/* Dados de contato exibidos no site */
window.EMPRESA = {
  nome: 'Ops! Distribuidora',
  telefone: '(32) 99967-3257',
  whatsapp: '5532999673257',
  endereco: 'Quintino Bocaiúva, 03, loja 5 — Centro',
  cidade: 'Carangola · MG'
};
