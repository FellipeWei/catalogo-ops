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
const POL = 'assets/img/produtos/polpas/';
const QJ = 'assets/img/produtos/queijos/';
const BB = 'assets/img/produtos/bebidas/';
const CP = 'assets/img/produtos/complementos/';
const MS = 'assets/img/produtos/massas/';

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
      },
      {
        id: 'frutas-congeladas',
        titulo: 'Frutas congeladas',
        rotulo: 'Congeladas',
        produtos: [
          { nome: 'Morango Congelado', volume: '1 kg', descricao: '', marca: 'Vitale Frutti', imagem: POL + 'morango-congelado-vitale.png' },
          { nome: 'Frutas Vermelhas', volume: '1 kg', descricao: 'Morango, amora e framboesa.', marca: 'Vitale Frutti', imagem: POL + 'frutas-vermelhas-vitale.png' }
        ]
      }
    ]
  },

  /* ---------------------------------------- SORVETES E COMPLEMENTOS */
  {
    id: 'complementos',
    nome: 'Sorvetes e Complementos',
    icone: 'sorvete',
    status: 'ativo',
    resumo: 'Sorvetes, coberturas, confeitos e casquinhas para o açaí.',
    grupos: [
      {
        id: 'sorvetes',
        titulo: 'Sorvetes',
        rotulo: 'Sorvetes',
        produtos: [
          { nome: 'Sorvete Sol e Neve', volume: '1,5 L', descricao: 'Napolitano, tri sabor, flocos, creme e morango.', marca: 'Sol e Neve', imagem: CP + 'sorvete-sol-e-neve.png', estilo: 'branco' },
          { nome: 'Sorvete Super Napolitano', volume: '2 L', descricao: '', marca: 'Sol e Neve', imagem: CP + 'sorvete-napolitano-sol-e-neve.png' },
          { nome: 'Sorvete Zero Açúcar', volume: '1 L', descricao: 'Baunilha com morango e chocolate.', marca: 'Sol e Neve', imagem: CP + 'sorvete-zero-sol-e-neve.png' },
          { nome: 'Chup Chup de Sorvete', volume: 'Unidade', descricao: 'Chocolate, leitinho e morango.', marca: 'Gelatoon', imagem: CP + 'gelatoon.png' },
          { nome: 'Franuí', volume: 'Pote', descricao: 'Framboesas cobertas com chocolate.', marca: 'Franuí', imagem: CP + 'franui.png' }
        ]
      },
      {
        id: 'coberturas',
        titulo: 'Coberturas e confeitos',
        rotulo: 'Coberturas',
        produtos: [
          { nome: 'Coloreti', volume: '1 kg', descricao: 'Confeito de chocolate colorido.', marca: 'Jazam', imagem: CP + 'coloreti.png' },
          { nome: 'Chocomais Top Meio Amargo', volume: 'Pacote', descricao: '', marca: 'Jazam', imagem: CP + 'chocomais-top-jazam.png' },
          { nome: 'Cobertura sabor Chocolate', volume: '1,01 kg', descricao: 'Ao leite, meio amargo e branco.', marca: 'Dr. Oetker', imagem: CP + 'cobertura-dr-oetker.png' },
          { nome: 'Doce de Leite', volume: '400 g', descricao: 'Tradicional e com coco.', marca: 'Viçosa', imagem: CP + 'doce-de-leite-vicosa.png' },
          { nome: 'Creme Leitinho Recheio Artesanal', volume: '1 kg', descricao: '', marca: '', imagem: CP + 'creme-leitinho.png' },
          { nome: 'Leite em Pó Integral Ninho', volume: '380 g', descricao: '', marca: 'Nestlé', imagem: CP + 'leite-ninho.png' },
          { nome: 'Mistura em Pó para Açaí', volume: '1 kg', descricao: 'Composto lácteo para o preparo do açaí.', marca: 'Energia Natural', imagem: CP + 'complemento-lacteo-energia-natural.png' },
          { nome: 'Granola', volume: '1 kg', descricao: '', marca: 'Energia Natural', imagem: CP + 'granola-energia-natural.png' },
          { nome: 'Farofa de Amendoim', volume: '1,05 kg', descricao: '', marca: 'Mandubim', imagem: CP + 'farofa-amendoim-mandubim.png' },
          { nome: 'Amendoim Torrado Granulado', volume: '1,05 kg', descricao: '', marca: 'Mandubim', imagem: CP + 'amendoim-granulado-mandubim.png' }
        ]
      },
      {
        id: 'casquinhas',
        titulo: 'Casquinhas e cones',
        rotulo: 'Casquinhas',
        produtos: [
          { nome: 'Kasketes Casquinha de Sorvete', volume: '18 un', descricao: '', marca: 'Barion', imagem: CP + 'kasketes-barion.png' },
          { nome: 'Tubetes sem Recheio', volume: '1 kg', descricao: '', marca: 'Barion', imagem: CP + 'tubetes-barion.png' },
          { nome: 'Cascão', volume: '10 un', descricao: '', marca: '', imagem: CP + 'cascao.png' }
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

  /* ---------------------------------------------- QUEIJOS E BEBIDAS */
  {
    id: 'queijos',
    nome: 'Queijos e Massas',
    icone: 'queijos',
    status: 'ativo',
    resumo: 'Queijos finos, requeijões e massas de pastel.',
    grupos: [
      {
        id: 'queijos-pecas',
        titulo: 'Queijos',
        rotulo: 'Queijos',
        produtos: [
          { nome: 'Queijo tipo Camembert', volume: '125 g', descricao: '', marca: 'São Vicente', imagem: QJ + 'queijo-camembert-sao-vicente.png' },
          { nome: 'Queijo Brie', volume: '125 g', descricao: '', marca: 'Président', imagem: QJ + 'queijo-brie-president.png' },
          { nome: 'Queijo tipo Maasdam', volume: '160 g', descricao: '', marca: 'Président', imagem: QJ + 'queijo-maasdam-president.png' },
          { nome: 'Queijo de Coalho', volume: 'Pacote', descricao: 'Ideal para churrasco.', marca: 'Godam', imagem: QJ + 'queijo-coalho-godam.png', estilo: 'branco' },
          { nome: 'Queijo Romeu e Julieta', volume: 'Peça', descricao: '', marca: '', imagem: QJ + 'queijo-romeu-e-julieta.png' },
          { nome: 'Provolone Recheado com Salaminho', volume: 'Peça', descricao: '', marca: '', imagem: QJ + 'provolone-recheado-salaminho.png' },
          { nome: 'Provolone Desidratado', volume: 'Pote', descricao: 'Lemon pepper, tradicional e chimichurri.', marca: '', imagem: QJ + 'provolone-desidratado.png' },
          { nome: 'Fondue de Queijo', volume: '400 g', descricao: '', marca: 'Sabor da Serra', imagem: QJ + 'fondue-sabor-da-serra.png' }
        ]
      },
      {
        id: 'queijos-cremosos',
        titulo: 'Requeijões e cremes',
        rotulo: 'Cremosos',
        produtos: [
          { nome: 'Requeijão Cremoso com Queijo Azul', volume: '200 g', descricao: '', marca: 'Président', imagem: QJ + 'creme-azul-president.png' },
          { nome: 'Creme de Ricota', volume: '200 g', descricao: '', marca: 'Président', imagem: QJ + 'creme-ricota-president.png' },
          { nome: 'Requeijão em Barra', volume: 'Barra', descricao: '', marca: 'Dois Irmãos', imagem: QJ + 'requeijao-barra-dois-irmaos.png' },
          { nome: 'Requeijão Cremoso Sabor Cheddar', volume: '1,5 kg', descricao: '', marca: 'Sabor da Serra', imagem: QJ + 'requeijao-cheddar-sabor-da-serra.png' },
          { nome: 'Dia a Dia! Linha Forneria', volume: 'Pacote', descricao: 'Mistura de requeijão, gordura vegetal e amido, sabor requeijão.', marca: 'Sr. da Serra', imagem: QJ + 'requeijao-dia-a-dia-sr-da-serra.png' }
        ]
      },
      {
        id: 'massas-pastel',
        titulo: 'Massas de pastel',
        rotulo: 'Massas',
        produtos: [
          { nome: 'Massa de Pastel Redonda', volume: '500 g', descricao: '', marca: 'Murucci', imagem: MS + 'massa-pastel-murucci-500g.png' },
          { nome: 'Massa de Pastel Retangular', volume: '1 kg', descricao: '', marca: 'Murucci', imagem: MS + 'massa-pastel-murucci-1kg.png' },
          { nome: 'Massa de Pastel em Rolo', volume: '1 kg', descricao: '', marca: 'Murucci', imagem: MS + 'massa-pastel-murucci-1kg-rolo.png' }
        ]
      }
    ]
  },
  {
    id: 'bebidas',
    nome: 'Bebidas',
    icone: 'bebidas',
    status: 'ativo',
    resumo: 'Destilados, vinhos, energéticos e refrescos.',
    grupos: [
      {
        id: 'destilados',
        titulo: 'Destilados e licores',
        rotulo: 'Destilados',
        produtos: [
          { nome: 'Gin Theros', volume: '900 ml', descricao: '', marca: 'Theros', imagem: BB + 'gin-theros.png', estilo: 'branco' },
          { nome: 'Gin Intencion', volume: 'Garrafa', descricao: 'Vários sabores.', marca: 'Intencion', imagem: BB + 'gin-intencion.png' },
          { nome: "Gin Rock's", volume: 'Garrafa', descricao: 'Vários sabores.', marca: "Rock's", imagem: BB + 'gin-rocks.png', estilo: 'branco' },
          { nome: 'Vodka Ninnoff', volume: '900 ml', descricao: '', marca: 'Ninnoff', imagem: BB + 'vodka-ninnoff.png', estilo: 'branco' },
          { nome: 'Campari', volume: '998 ml', descricao: '', marca: 'Campari', imagem: BB + 'campari.png' },
          { nome: 'Whisky Red Label', volume: '750 ml', descricao: '', marca: 'Johnnie Walker', imagem: BB + 'whisky-red-label.png' },
          { nome: 'Amarula', volume: 'Garrafa', descricao: '', marca: 'Amarula', imagem: BB + 'amarula.png' }
        ]
      },
      {
        id: 'vinhos',
        titulo: 'Vinhos e espumantes',
        rotulo: 'Vinhos',
        produtos: [
          { nome: 'Vinho Las Perdices', volume: 'Garrafa', descricao: '', marca: 'Las Perdices', imagem: BB + 'vinho-las-perdices.png' },
          { nome: 'Vinho Reservado', volume: 'Garrafa', descricao: '', marca: 'Santa Carolina', imagem: BB + 'vinho-santa-carolina.png' },
          { nome: 'Espumante Saint Germain', volume: 'Garrafa', descricao: 'Brut, demi-sec, moscatel e demi-sec rosé.', marca: 'Saint Germain', imagem: BB + 'espumante-saint-germain.png', estilo: 'branco' },
          { nome: 'Espumante Chandon', volume: 'Garrafa', descricao: '', marca: 'Chandon', imagem: BB + 'espumante-chandon.png', estilo: 'branco' }
        ]
      },
      {
        id: 'energeticos',
        titulo: 'Energéticos',
        rotulo: 'Energéticos',
        produtos: [
          { nome: 'Energético Jack Power', volume: '2 L', descricao: '', marca: 'Jack Power', imagem: BB + 'energetico-jack-power.png' },
          { nome: 'Energético Baly', volume: '2 L', descricao: 'Vários sabores.', marca: 'Baly', imagem: BB + 'energetico-baly-2l.png' },
          { nome: 'Energético Baly Lata', volume: '473 ml', descricao: 'Melancia e tradicional.', marca: 'Baly', imagem: BB + 'energetico-baly-lata.png' }
        ]
      },
      {
        id: 'refrescos',
        titulo: 'Refrescos e lácteos',
        rotulo: 'Refrescos',
        produtos: [
          { nome: 'Guaravita', volume: '290 ml', descricao: '', marca: 'Guaravita', imagem: BB + 'guaravita.png' },
          { nome: 'Gelo Saborizado Coco Beats', volume: 'Unidade', descricao: 'Água de coco, uva, maçã verde, morango, maracujá, limão e laranja.', marca: 'Coco Beats', imagem: BB + 'gelo-coco-beats.png' },
          { nome: 'Iogurte', volume: '900 g', descricao: 'Vários sabores.', marca: 'Jamila', imagem: BB + 'iogurte-jamila.png' },
          { nome: 'Whey Shake Pro', volume: '300 g', descricao: '', marca: 'Yofruta', imagem: BB + 'whey-shake-yofruta.png' }
        ]
      }
    ]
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
