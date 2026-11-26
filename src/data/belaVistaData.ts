export interface MenuItem {
  id: string;
  name: string;
  category: 'destaques' | 'grelhados' | 'tradicao' | 'sumos' | 'cocktails';
  categoryLabel: string;
  priceAoa?: number;
  priceLabel?: string;
  description: string;
  pairing: string;
  image?: string;
  dietary?: 'sem-gluten' | 'vegetariano' | 'halal' | 'especialidade';
  dietaryLabel?: string;
}

export interface ExperiencePillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  targetMenuCategory: MenuItem['category'];
  targetZoneId: string;
  spanClass: string;
}

export interface AtmospherePhase {
  id: 'almoco' | 'sunset' | 'noite';
  label: string;
  timeRange: string;
  headline: string;
  description: string;
  soundscape: string;
  signatureItem: string;
  dressNote: string;
  accentGlow: string;
  image: string;
}

export interface EventNight {
  id: string;
  day: string;
  hours: string;
  title: string;
  artistOrFormat: string;
  zone: string;
  description: string;
  image: string;
}

export interface DiningZone {
  id: string;
  name: string;
  capacityRange: string;
  viewType: string;
  ambiance: string;
  minGuests: number;
  maxGuests: number;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'espaco' | 'noites' | 'pratos' | 'bar';
  categoryLabel: string;
}

export const CONTACT_INFO = {
  address: 'Baixa do Soyo, Rua da Escola, n.º 17',
  locationCode: 'V9F7+GPM, Soyo, Angola',
  phones: ['+244 921 003 838', '+244 938 100 413'],
  instagramHandle: '@bela_vista_restaurante_club',
  instagramUrl: 'https://www.instagram.com/bela_vista_restaurante_club/',
  facebookName: 'Bela Vista · Soyo',
  modalities: ['Consumo no local', 'Take-away', 'Entrega ao domicílio'],
  dietaryOptions: ['Cozinha Halal', 'Opções Vegetarianas', 'Pequeno-almoço, Almoço, Jantar e Petiscos'],
  hours: [
    { days: 'Segunda-feira', time: '09:00 – 22:00' },
    { days: 'Terça e Quarta', time: '11:00 – 22:00' },
    { days: 'Quinta-feira', time: '11:00 – 00:00' },
    { days: 'Sexta a Domingo', time: '11:00 – 22:00' },
  ],
} as const;

export const REAL_IMAGES = {
  nightPatio: '/assets/aistudio/1795570331231_adf939e3.jpg',
  nightCrowdTowers: '/assets/aistudio/1795570428997_1d06eaf2.jpg',
  dayPergolaSign: '/assets/aistudio/1795570455367_92e523e8.jpg',
  dayStageRiver: '/assets/aistudio/1795570459124_a95c5670.jpg',
  nightPergolaPurple: '/assets/aistudio/1795570535715_f7838eaf.jpg',
  dishBifeCeboladaPeixe: '/assets/aistudio/1795570566583_2541a8df.jpg',
  dishLasanhaPeixeFrito: '/assets/aistudio/1795570576396_37e14562.jpg',
  dishCosteletaCaril: '/assets/aistudio/1795570585590_968b5117.jpg',
  dishChurrascoFiletes: '/assets/aistudio/1795570591885_a055d4de.jpg',
  dishBifanaCaldeirada: '/assets/aistudio/1795570613052_9edfb0b1.jpg',
  dishPeitoAltoFumbua: '/assets/aistudio/1795570631115_7e845ece.jpg',
  dishEspetadaPeixeFrito: '/assets/aistudio/1795570647187_fafcf7bc.jpg',
  dishCaluluPeixe: '/assets/aistudio/1795570656172_977b891c.jpg',
  dishCozidoPernil: '/assets/aistudio/1795570675512_2d69d934.jpg',
  dayGardenPergola: '/assets/aistudio/1795570693181_18c87e88.jpg',
  twilightHeroSign: '/assets/aistudio/1795570698144_bb7ae015.jpg',
  djStageDusk: '/assets/aistudio/1795570704419_8c6e00ea.jpg',
  flyerSumosNaturais: '/assets/aistudio/1795570714592_bae2827d.jpg',
  shishaCounter: '/assets/aistudio/1795570718930_acad8ed8.jpg',
  flyerKaraokeKambas: '/assets/aistudio/1795570732422_35cc9cf0.jpg',
  dishBifePanelaFiletes: '/assets/aistudio/1795570747427_246b9e54.jpg',
  dishChurrascoCozido: '/assets/aistudio/1795570783219_fd43057e.jpg',
  dishRabadaPeixe: '/assets/aistudio/1795570813363_4094d6b3.jpg',
  riverfrontCoveredDeck: '/assets/aistudio/1795570836623_a62a205c.jpg',
  interiorDiningHall: '/assets/aistudio/1795570906102_4b6dcab5.jpg',
} as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-twilight',
    src: REAL_IMAGES.twilightHeroSign,
    title: 'Esplanada Bela Vista ao Anoitecer',
    caption: 'Letreiro iluminado e mesas exteriores junto ao rio na Baixa do Soyo.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-day-sign',
    src: REAL_IMAGES.dayPergolaSign,
    title: 'Pérgola Principal & Vista do Rio',
    caption: 'Zona central de convívio com tambores decorativos e vista aberta para a margem.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-covered-deck',
    src: REAL_IMAGES.riverfrontCoveredDeck,
    title: 'Deck Coberto à Beira-Rio',
    caption: 'Mesas em madeira sobre o estrado ribeirinho com proteção solar.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-interior',
    src: REAL_IMAGES.interiorDiningHall,
    title: 'Salão Interior Climatizado',
    caption: 'Sala interior confortável com bar de apoio e serviço de mesa completo.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-stage-day',
    src: REAL_IMAGES.dayStageRiver,
    title: 'Esplanada do Palco junto à Água',
    caption: 'Área ampla exterior para eventos, grupos e fins de tarde ao ar livre.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-garden',
    src: REAL_IMAGES.dayGardenPergola,
    title: 'Jardim & Mesas Familiares',
    caption: 'Entrada arborizada com bancos de jardim e acesso direto ao terraço.',
    category: 'espaco',
    categoryLabel: 'O Espaço & Rio',
  },
  {
    id: 'gal-karaoke',
    src: REAL_IMAGES.flyerKaraokeKambas,
    title: 'Karaokê dos Kambas no Belão',
    caption: 'Todas as quintas-feiras a partir das 18h30 com Jorge Liavolela e DJ-Fabio Zill.',
    category: 'noites',
    categoryLabel: 'Noites & Eventos',
  },
  {
    id: 'gal-crowd-towers',
    src: REAL_IMAGES.nightCrowdTowers,
    title: 'Noite de Casa Cheia & Torres',
    caption: 'Ambiente vibrante no River Club com torres de cerveja e luzes de convés.',
    category: 'noites',
    categoryLabel: 'Noites & Eventos',
  },
  {
    id: 'gal-night-patio',
    src: REAL_IMAGES.nightPatio,
    title: 'Esplanada Noturna Iluminada',
    caption: 'Luzes suspensas e convívio ao ar livre na Baixa do Soyo.',
    category: 'noites',
    categoryLabel: 'Noites & Eventos',
  },
  {
    id: 'gal-night-pergola',
    src: REAL_IMAGES.nightPergolaPurple,
    title: 'Pérgola Noturna Bela Vista',
    caption: 'Música, bebidas e ambiente acolhedor pela noite dentro.',
    category: 'noites',
    categoryLabel: 'Noites & Eventos',
  },
  {
    id: 'gal-dj-stage',
    src: REAL_IMAGES.djStageDusk,
    title: 'Cabine de DJ & Palco ao Entardecer',
    caption: 'Sistema de som e palco preparados para DJ sets e música ao vivo.',
    category: 'noites',
    categoryLabel: 'Noites & Eventos',
  },
  {
    id: 'gal-sumos',
    src: REAL_IMAGES.flyerSumosNaturais,
    title: 'Os Melhores Sumos Naturais',
    caption: 'Sumos 100% naturais feitos com frutas frescas selecionadas.',
    category: 'bar',
    categoryLabel: 'Bar & Shisha',
  },
  {
    id: 'gal-shisha',
    src: REAL_IMAGES.shishaCounter,
    title: 'Cantinho de Shisha Bela Vista',
    caption: 'Balcão exclusivo de shisha com contacto direto de reservas (+244 921 003 838).',
    category: 'bar',
    categoryLabel: 'Bar & Shisha',
  },
  {
    id: 'gal-dish-1',
    src: REAL_IMAGES.dishPeitoAltoFumbua,
    title: 'Peito Alto com Funge & Peixe Grelhado com Fumbua',
    caption: 'Prato do Dia tradicional angolano servido com funge.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-2',
    src: REAL_IMAGES.dishCaluluPeixe,
    title: 'Calulu de Carne Seca & Peixe Grelhado',
    caption: 'Calulu tradicional com funge e peixe grelhado com batata-doce cozida.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-3',
    src: REAL_IMAGES.dishBifeCeboladaPeixe,
    title: 'Bife à Cebolada & Peixe Grelhado com Funge',
    caption: 'Bife à cebolada com esparguete ou peixe grelhado com couve e molho de tomate.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-4',
    src: REAL_IMAGES.dishCosteletaCaril,
    title: 'Costeleta com Natas & Peixe de Caril',
    caption: 'Sugestão do Dia de terça-feira com arroz branco e batata frita.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-5',
    src: REAL_IMAGES.dishChurrascoFiletes,
    title: 'Churrasco & Filetes de Peixe',
    caption: 'Servidos com arroz de couve, batata frita e salada fresca.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-6',
    src: REAL_IMAGES.dishBifanaCaldeirada,
    title: 'Bifana & Caldeirada de Peixe',
    caption: 'Bifana com arroz malandro e caldeirada tradicional com arroz branco.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-7',
    src: REAL_IMAGES.dishEspetadaPeixeFrito,
    title: 'Espetada de Lombinhos & Peixe Frito',
    caption: 'Espetada com arroz de cenoura ou peixe frito em molho escabeche.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-8',
    src: REAL_IMAGES.dishCozidoPernil,
    title: 'Cozido de Peixe & Pernil no Forno',
    caption: 'Pernil assado com arroz chau-chau e batata frita ou cozido de peixe.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-9',
    src: REAL_IMAGES.dishLasanhaPeixeFrito,
    title: 'Lasanha & Peixe Frito com Escabeche',
    caption: 'Lasanha gratinada ou peixe frito com batata-doce cozida.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-10',
    src: REAL_IMAGES.dishBifePanelaFiletes,
    title: 'Bife de Panela & Filetes de Peixe',
    caption: 'Bife de panela com arroz de cenoura ou filetes com batata cozida.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-11',
    src: REAL_IMAGES.dishChurrascoCozido,
    title: 'Churrasco na Brasa & Cozido de Peixe',
    caption: 'Sugestão diária preparada na cozinha do Bela Vista.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
  {
    id: 'gal-dish-12',
    src: REAL_IMAGES.dishRabadaPeixe,
    title: 'Rabada com Esparguete & Peixe Grelhado',
    caption: 'Rabada estufada ou peixe grelhado com molho de tomate, funge e couve.',
    category: 'pratos',
    categoryLabel: 'Pratos do Dia',
  },
];

export const EXPERIENCES: ExperiencePillar[] = [
  {
    id: 'gastronomia',
    index: '01',
    title: 'Pratos do Dia & Cozinha da Casa',
    subtitle: 'Tradição angolana, grelhados e cozinha continental',
    summary:
      'Do Bife Especial (8.000,00 AKZ) e Francesinha ao Calulu de Carne Seca, Peito Alto com Funge, Peixe Grelhado, opções vegetarianas e cozinha Halal.',
    details:
      'Todos os dias preparamos novas sugestões caseiras e grelhados na brasa na Rua da Escola, n.º 17. Escolha entre consumo na esplanada, salão climatizado, take-away ou entrega ao domicílio.',
    highlights: [
      'Destaques: Bife Especial (8.000,00 AKZ), Bife à Portuguesa, Francesinha e Gambas ao Alho',
      'Pratos do Dia variados: Peixe Grelhado com Fumbua, Calulu, Rabada, Costeleta com Natas e Churrasco',
      'Opções vegetarianas e cozinha Halal disponíveis diariamente',
    ],
    image: REAL_IMAGES.dishPeitoAltoFumbua,
    imageAlt: 'Pratos do Dia reais do Bela Vista: Peito Alto com Funge e Peixe Grelhado com Fumbua',
    targetMenuCategory: 'tradicao',
    targetZoneId: 'salao',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'sumos',
    index: '02',
    title: 'Sumos 100% Naturais & Bar',
    subtitle: 'Frutas frescas selecionadas, cocktails, vinhos e café',
    summary:
      'Sumos naturais feitos na hora com frutas selecionadas, além de cervejas geladas, torres, vinhos, cocktails e serviço de cafetaria.',
    details:
      'Desde o café da manhã às 09h na segunda-feira até aos brindes da noite de quinta, o nosso bar serve sumos 100% naturais sem conservantes e bebidas refrescantes.',
    highlights: [
      'Sumos 100% naturais, saudáveis e preparados com fruta fresca',
      'Torres de cerveja, vinhos e cocktails preparados no momento',
      'Pequeno-almoço, café e petiscos de esplanada',
    ],
    image: REAL_IMAGES.flyerSumosNaturais,
    imageAlt: 'Cartaz oficial dos Sumos 100% Naturais do Bela Vista River Club',
    targetMenuCategory: 'sumos',
    targetZoneId: 'terraco',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'shisha',
    index: '03',
    title: 'Shisha & Deck à Beira-Rio',
    subtitle: 'Zona exterior voltada para o rio na Baixa do Soyo',
    summary:
      'Cantinho de shisha dedicado, mesas sobre o deck coberto e vista direta sobre as águas do Soyo.',
    details:
      'A nossa esplanada junto ao rio combina a brisa natural com atendimento à mesa e serviço de shisha no espaço exterior.',
    highlights: [
      'Deck coberto e esplanada aberta voltada para o rio (V9F7+GPM)',
      'Balcão próprio de Shisha com sabores variados',
      'Ideal para fins de tarde e convívios de grupo',
    ],
    image: REAL_IMAGES.shishaCounter,
    imageAlt: 'Cantinho oficial de Shisha no Bela Vista Restaurante River Club',
    targetMenuCategory: 'cocktails',
    targetZoneId: 'lounge-shisha',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'musica',
    index: '04',
    title: 'Karaokê, DJs & Noites no Belão',
    subtitle: 'Quintas até às 00:00 e jantares de grupo',
    summary:
      'Casa cheia nas noites temáticas com destaque para o Karaokê dos Kambas às quintas-feiras, palco próprio, DJs e celebrações.',
    details:
      'Com palco equipado, sistema de som profissional e mesas amplas sob as luzes do convés, o Bela Vista é o ponto de encontro noturno de referência na Baixa do Soyo.',
    highlights: [
      'Karaokê dos Kambas todas as quintas a partir das 18h30 com Jorge Liavolela & DJ-Fabio Zill',
      'Palco exterior equipado para música ao vivo e DJ sets',
      'Reservas para aniversários e eventos corporativos: +244 921 003 838',
    ],
    image: REAL_IMAGES.nightCrowdTowers,
    imageAlt: 'Noite animada com público e torres de cerveja no Bela Vista River Club',
    targetMenuCategory: 'destaques',
    targetZoneId: 'deck-vip',
    spanClass: 'lg:col-span-7',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bife-especial',
    name: 'Bife Especial da Casa',
    category: 'destaques',
    categoryLabel: 'Prato em Destaque',
    priceAoa: 8000,
    description:
      'O grande clássico do Bela Vista: bife grelhado no ponto com molho especial, ovo, batata frita dourada e salada.',
    pairing: 'O mais pedido da casa · Consumo local, take-away ou entrega.',
    dietary: 'especialidade',
    dietaryLabel: 'Especialidade',
  },
  {
    id: 'bife-portuguesa',
    name: 'Bife à Portuguesa',
    category: 'grelhados',
    categoryLabel: 'Bifes & Grelhados',
    priceLabel: 'Sob consulta / Carta',
    description:
      'Bife tenro salteado com alho e louro em molho tradicional, acompanhado de batatas às rodelas e ovo estrelado.',
    pairing: 'Harmoniza com vinho ou cerveja bem gelada.',
    dietary: 'especialidade',
    dietaryLabel: 'Clássico',
  },
  {
    id: 'francesinha',
    name: 'Francesinha Bela Vista',
    category: 'destaques',
    categoryLabel: 'Prato em Destaque',
    priceLabel: 'Sob consulta / Carta',
    description:
      'Sanduíche quente gratinada com carnes selecionadas, queijo derretido, molho artesanal da casa e batatas fritas.',
    pairing: 'Ideal para jantares na esplanada.',
    dietary: 'especialidade',
    dietaryLabel: 'Especialidade',
  },
  {
    id: 'gambas-alho',
    name: 'Gambas ao Alho',
    category: 'grelhados',
    categoryLabel: 'Bifes & Grelhados',
    priceLabel: 'Sob consulta / Carta',
    description:
      'Gambas frescas salteadas em azeite com alho laminado, coentros frescos e limão.',
    pairing: 'Excelente como petisco de esplanada ou entrada.',
    dietary: 'sem-gluten',
    dietaryLabel: 'Sem Glúten',
  },
  {
    id: 'peixe-grelhado-funge',
    name: 'Peixe Grelhado com Fumbua & Funge',
    category: 'tradicao',
    categoryLabel: 'Pratos do Dia',
    image: REAL_IMAGES.dishPeitoAltoFumbua,
    priceLabel: 'Prato do Dia',
    description:
      'Peixe fresco grelhado na brasa servido com fumbua tradicional, funge sedoso e rodela de limão (ou couve e molho de tomate).',
    pairing: 'Disponível nas sugestões diárias do almoço e jantar.',
    dietary: 'sem-gluten',
    dietaryLabel: 'Sem Glúten',
  },
  {
    id: 'calulu-carne-seca',
    name: 'Calulu de Carne Seca com Funge',
    category: 'tradicao',
    categoryLabel: 'Pratos do Dia',
    image: REAL_IMAGES.dishCaluluPeixe,
    priceLabel: 'Prato do Dia',
    description:
      'Receita tradicional angolana cozinhada em lume brando com feijão de óleo de palma e funge fresco.',
    pairing: 'Sabor caseiro autêntico do Bela Vista.',
    dietary: 'sem-gluten',
    dietaryLabel: 'Tradição',
  },
  {
    id: 'peito-alto-funge',
    name: 'Peito Alto com Funge',
    category: 'tradicao',
    categoryLabel: 'Pratos do Dia',
    image: REAL_IMAGES.dishPeitoAltoFumbua,
    priceLabel: 'Prato do Dia',
    description:
      'Carne estufada lentamente em molho apurado tradicional, servida com funge tradicional.',
    pairing: 'Um dos pratos do dia mais procurados no Soyo.',
    dietary: 'halal',
    dietaryLabel: 'Tradicional',
  },
  {
    id: 'costeleta-natas',
    name: 'Costeleta com Natas & Peixe de Caril',
    category: 'tradicao',
    categoryLabel: 'Pratos do Dia',
    image: REAL_IMAGES.dishCosteletaCaril,
    priceLabel: 'Prato do Dia',
    description:
      'Costeleta cremosa com cogumelos, arroz branco e batata frita — ou opção de Peixe de Caril aromático com arroz branco.',
    pairing: 'Sugestão especial da semana.',
    dietary: 'especialidade',
    dietaryLabel: 'Sugestão do Dia',
  },
  {
    id: 'churrasco-filetes',
    name: 'Churrasco na Brasa & Filetes de Peixe',
    category: 'grelhados',
    categoryLabel: 'Bifes & Grelhados',
    image: REAL_IMAGES.dishChurrascoFiletes,
    priceLabel: 'Prato do Dia',
    description:
      'Frango ou carne no churrasco com arroz de couve e batata frita, ou filetes dourados com salada fresca.',
    pairing: 'Opções preparadas também para take-away e entrega.',
    dietary: 'halal',
    dietaryLabel: 'Halal / Grelha',
  },
  {
    id: 'bife-cebolada-panela',
    name: 'Bife à Cebolada / Bife de Panela',
    category: 'grelhados',
    categoryLabel: 'Bifes & Grelhados',
    image: REAL_IMAGES.dishBifeCeboladaPeixe,
    priceLabel: 'Prato do Dia',
    description:
      'Bife à cebolada servido com esparguete ou Bife de Panela com arroz de cenoura e batata frita.',
    pairing: 'Comida caseira reconfortante servida quente.',
    dietary: 'halal',
    dietaryLabel: 'Halal',
  },
  {
    id: 'frango-panado',
    name: 'Frango Panado & Opção Vegetariana',
    category: 'tradicao',
    categoryLabel: 'Pratos do Dia',
    priceLabel: 'Prato do Dia',
    description:
      'Frango panado estaladiço com acompanhamentos do dia, além de pratos vegetarianos preparados com legumes frescos grelhados.',
    pairing: 'Disponível para consumo local, take-away e entrega.',
    dietary: 'vegetariano',
    dietaryLabel: 'Vegetariano / Halal',
  },
  {
    id: 'sumos-naturais',
    name: 'Sumos 100% Naturais de Frutas Selecionadas',
    category: 'sumos',
    categoryLabel: 'Café & Sumos Naturais',
    image: REAL_IMAGES.flyerSumosNaturais,
    priceLabel: 'Bar Bela Vista',
    description:
      'Preparados na hora com fruta natural fresca — saudáveis, refrescantes e sem conservantes artificiais.',
    pairing: 'Ideais para o pequeno-almoço, almoço e tarde na esplanada.',
    dietary: 'vegetariano',
    dietaryLabel: '100% Natural',
  },
  {
    id: 'cocktails-cervejas',
    name: 'Cocktails, Torres de Cerveja, Vinhos & Café',
    category: 'cocktails',
    categoryLabel: 'Bar, Vinhos & Shisha',
    image: REAL_IMAGES.nightCrowdTowers,
    priceLabel: 'Bar River Club',
    description:
      'Cervejas bem geladas e torres para grupos, vinhos selecionados, cocktails tropicais e serviço completo de cafetaria.',
    pairing: 'Servidos na esplanada exterior ou no salão climatizado.',
    dietary: 'especialidade',
    dietaryLabel: 'Bar River Club',
  },
  {
    id: 'shisha-lounge',
    name: 'Shisha no Espaço Exterior',
    category: 'cocktails',
    categoryLabel: 'Bar, Vinhos & Shisha',
    image: REAL_IMAGES.shishaCounter,
    priceLabel: 'Lounge Bela Vista',
    description:
      'Serviço exclusivo de shisha com essências variadas junto ao balcão dedicado na esplanada.',
    pairing: 'Perfeito para as noites de quinta no Karaokê dos Kambas.',
    dietary: 'especialidade',
    dietaryLabel: 'Shisha Lounge',
  },
];

export const ATMOSPHERE_PHASES: AtmospherePhase[] = [
  {
    id: 'almoco',
    label: 'Dia & Esplanada',
    timeRange: 'Seg 09:00 · Ter–Dom 11:00 – 16:30',
    headline: 'Pequeno-almoço, café e Pratos do Dia junto à margem',
    description:
      'Pérgola aberta sobre o rio, deck coberto e salão interior climatizado para desfrutar dos nossos pratos do dia, sumos 100% naturais, opções vegetarianas e cozinha Halal.',
    soundscape: 'Brisa do rio e música ambiente diurna',
    signatureItem: 'Bife Especial (8.000,00 AKZ) ou Peixe Grelhado com Fumbua',
    dressNote: 'Consumo no local, take-away ou entrega',
    accentGlow: 'rgba(232, 157, 44, 0.14)',
    image: REAL_IMAGES.dayPergolaSign,
  },
  {
    id: 'sunset',
    label: 'Fim de Tarde no Rio',
    timeRange: '16:30 – 19:30',
    headline: 'Deck coberto, sumos naturais e petiscos à beira da água',
    description:
      'Quando o sol baixa sobre o estuário do Soyo, as mesas da esplanada reúnem amigos para gambas ao alho, cervejas geladas, cocktails e shisha ao ar livre.',
    soundscape: 'Aquecimento do palco e música tropical',
    signatureItem: 'Gambas ao Alho + Sumo 100% Natural ou Cocktail',
    dressNote: 'Esplanada ribeirinha ao ar livre',
    accentGlow: 'rgba(232, 157, 44, 0.24)',
    image: REAL_IMAGES.riverfrontCoveredDeck,
  },
  {
    id: 'noite',
    label: 'Noite River Club',
    timeRange: '19:30 – 22:00 (Quintas até 00:00)',
    headline: 'Letreiro aceso, Karaokê dos Kambas e casa cheia',
    description:
      'Sob as luzes suspensas e o brilho do letreiro BELA-VISTA, a noite ganha ritmo com torres de cerveja, DJs, jantares de grupo e o clássico Karaokê das quintas-feiras.',
    soundscape: 'Karaokê dos Kambas às quintas (18h30) & DJ sets',
    signatureItem: 'Francesinha ou Churrasco + Torre de Cerveja & Shisha',
    dressNote: 'Jantares, eventos e noite festiva',
    accentGlow: 'rgba(210, 128, 30, 0.22)',
    image: REAL_IMAGES.twilightHeroSign,
  },
];

export const EVENT_NIGHTS: EventNight[] = [
  {
    id: 'karaoke-quinta',
    day: 'Todas as Quintas-Feiras',
    hours: 'A partir das 18:30 (Aberto até 00:00)',
    title: 'Karaokê dos Kambas no Belão',
    artistOrFormat: 'Com Jorge Liavolela e DJ-Fabio Zill',
    zone: 'Palco Principal & Esplanada',
    description:
      'Vem soltar a tua voz com boa música, animação, ambiente acolhedor e comida e bebida de qualidade.',
    image: REAL_IMAGES.flyerKaraokeKambas,
  },
  {
    id: 'noites-river-club',
    day: 'Sexta & Sábado',
    hours: '11:00 – 22:00',
    title: 'Noites & Convívios no River Club',
    artistOrFormat: 'DJ Booth, Torres de Cerveja & Jantares de Grupo',
    zone: 'Esplanada Iluminada & Deck',
    description:
      'Mesas amplas para grupos e famílias na Baixa do Soyo com grelhados, Bife Especial, shisha e música.',
    image: REAL_IMAGES.nightPatio,
  },
  {
    id: 'domingo-beira-rio',
    day: 'Domingo',
    hours: '11:00 – 22:00',
    title: 'Almoço de Família à Beira-Rio',
    artistOrFormat: 'Pratos Tradicionais, Sumos Naturais & Take-away',
    zone: 'Deck Coberto & Salão Climatizado',
    description:
      'Comida caseira angolana e continental com vista direta para o rio ou para levar para casa.',
    image: REAL_IMAGES.dayGardenPergola,
  },
];

export const DINING_ZONES: DiningZone[] = [
  {
    id: 'terraco',
    name: 'Deck Coberto à Beira-Rio',
    capacityRange: '2 a 12 pessoas',
    viewType: 'Frente direta para a água',
    ambiance: 'Estrado em madeira com sombra e vista para o rio',
    minGuests: 1,
    maxGuests: 12,
    image: REAL_IMAGES.riverfrontCoveredDeck,
  },
  {
    id: 'deck-vip',
    name: 'Esplanada do Palco & Grupos',
    capacityRange: '4 a 20 pessoas',
    viewType: 'Junto ao palco e ao rio',
    ambiance: 'Ideal para jantares de grupo, Karaokê e celebrações',
    minGuests: 2,
    maxGuests: 20,
    image: REAL_IMAGES.dayStageRiver,
  },
  {
    id: 'lounge-shisha',
    name: 'Lounge Exterior & Shisha',
    capacityRange: '2 a 8 pessoas',
    viewType: 'Pérgola iluminada BELA-VISTA',
    ambiance: 'Shisha, cocktails, torres e mesas de bar',
    minGuests: 1,
    maxGuests: 8,
    image: REAL_IMAGES.shishaCounter,
  },
  {
    id: 'salao',
    name: 'Salão Interior Climatizado',
    capacityRange: '2 a 16 pessoas',
    viewType: 'Sala interior com ar condicionado',
    ambiance: 'Conforto interior para pequeno-almoço e almoços',
    minGuests: 1,
    maxGuests: 16,
    image: REAL_IMAGES.interiorDiningHall,
  },
];

export function formatAoa(amount: number): string {
  return `${amount.toLocaleString('pt-PT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} AKZ`;
}
