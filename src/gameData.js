// Game data for Viana do Castelo GeoGame

export const GAME_DATA = {
  city: "Viana do Castelo",
  departure: {
    name: "Praia Norte (Pedras Ruivas)",
    address: "Praia Norte\n4900-013 Viana do Castelo",
    hint: "Dirige-te à Praia Norte, onde as rochas guardam memórias de um oceano que já não existe.",
    emoji: "🪨",
    lat: 41.6948,
    lon: -8.8501
  },
  locations: [
    {
      id: "praia-norte",
      name: "Praia do Norte (Pedras Ruivas)",
      emoji: "🪨",
      hint: "Dirige-te à Praia Norte, onde as rochas guardam memórias de um oceano que já não existe.",
      lat: 41.6948,
      lon: -8.8501,
      image: "/images/beach_in_areosa.jpg",
      description: `As Pedras Ruivas, na Praia Norte, são um Monumento Natural Local integrado no Geoparque Litoral de Viana do Castelo. Aqui encontra-se o registo de um oceano primitivo chamado Rheic, que existiu há mais de 400 milhões de anos.

Nas rochas quartzíticas é possível observar marcas de ondulação fossilizadas, icnofósseis de trilobites e estruturas geológicas únicas como dobras em kink e formações em dominó.

Este é um autêntico livro aberto da história da Terra, onde cada camada de rocha conta um capítulo da evolução do nosso planeta.`,
      source: "geoparquelitoralviana.pt",
      tasks: [
        {
          id: "t1",
          type: "multiple_choice",
          question: "Que oceano primitivo deixou o seu registo nas rochas das Pedras Ruivas?",
          options: ["Tethis", "Rheic", "Pantalassa", "Atlântico"],
          correct: 1,
          points: 920,
          explanation: "O oceano Rheic existiu há mais de 400 milhões de anos e o seu fecho está registado nas rochas das Pedras Ruivas, no Geoparque Litoral de Viana do Castelo."
        },
        {
          id: "t2",
          type: "true_false",
          question: "Verdadeiro ou falso: Nas Pedras Ruivas é possível encontrar fósseis de trilobites.",
          correct: true,
          points: 780,
          explanation: "Verdadeiro. As rochas preservam icnofósseis de trilobites (Cruziana sp.) e de arenícolas (Scolithus sp.), testemunhos da vida que existia no fundo do oceano Rheic."
        },
        {
          id: "t3",
          type: "multiple_choice",
          question: "Há quantos milhões de anos existiu o oceano Rheic, cujos vestígios se observam nas Pedras Ruivas?",
          options: ["100 milhões", "200 milhões", "400 milhões", "600 milhões"],
          correct: 2,
          points: 910,
          explanation: "O oceano Rheic existiu há mais de 400 milhões de anos, durante o período Paleozoico, muito antes da formação do oceano Atlântico."
        },
        {
          id: "t4",
          type: "multiple_choice",
          question: "Que tipo de rocha predomina nas formações geológicas das Pedras Ruivas?",
          options: ["Granito", "Quartzito", "Basalto", "Calcário"],
          correct: 1,
          points: 850,
          explanation: "O quartzito é a rocha dominante nas Pedras Ruivas, fazendo parte da Formação de Santa Justa, e resulta do metamorfismo de antigas areias do oceano Rheic."
        }
      ]
    },
    {
      id: "museu-pao",
      name: "Núcleo Museológico do Pão",
      emoji: "🍞",
      hint: "Viaja até Outeiro e descobre o museu onde se conta a história do pão, desde a sementeira até à broa quentinha.",
      lat: 41.7499,
      lon: -8.7816,
      image: "/images/museu_pao.png",
      description: `Instalado na antiga Escola Primária de Além do Rio, na freguesia de Outeiro, o Núcleo Museológico do Pão preserva a memória da tradição padeira do Alto Minho.

O percurso expositivo mostra todo o ciclo do pão: desde a fertilização da terra e o cultivo do milho até à moagem na azenha e à cozedura no forno de lenha. A broa de milho, cozida no forno tradicional, ainda se pode provar com mel da serra.

O museu integra a Rede Concelhia de Núcleos Museológicos de Viana do Castelo e é um testemunho vivo da gastronomia e das tradições rurais minhotas.`,
      source: "cm-viana-castelo.pt",
      tasks: [
        {
          id: "t5",
          type: "multiple_choice",
          question: "Qual é o principal cereal utilizado na confeção da broa tradicional do Minho?",
          options: ["Trigo", "Cevada", "Milho", "Centeio"],
          correct: 2,
          points: 860,
          explanation: "O milho é o cereal base da broa tradicional minhota, que ainda hoje é cozida no forno de lenha do museu e servida com mel da serra."
        },
        {
          id: "t6",
          type: "multiple_choice",
          question: "Que produto do norte de Portugal acompanha tradicionalmente a broa de milho cozida no forno de lenha?",
          options: ["Mel da serra", "Azeite", "Manteiga", "Compota de abóbora"],
          correct: 0,
          points: 800,
          explanation: "O mel da serra é o acompanhamento tradicional da broa de milho, uma combinação que representa a doçaria rústica minhota e que ainda se pode saborear no museu."
        },
        {
          id: "t7",
          type: "true_false",
          question: "Verdadeiro ou falso: O Vinho Verde é um dos produtos mais emblemáticos da região do Minho e tem Denominação de Origem Controlada.",
          correct: true,
          points: 840,
          explanation: "Verdadeiro. O Vinho Verde é produzido exclusivamente na região do Minho e é um dos vinhos mais conhecidos de Portugal, com Denominação de Origem Controlada desde 1984."
        },
        {
          id: "t8",
          type: "multiple_choice",
          question: "Qual destes pratos típicos do norte de Portugal leva bacalhau e broa de milho na sua confeção?",
          options: ["Bacalhau à Brás", "Bacalhau com broa", "Bacalhau à Gomes de Sá", "Bacalhau espiritual"],
          correct: 1,
          points: 880,
          explanation: "O bacalhau com broa é um prato tradicional do norte de Portugal, onde o bacalhau é gratinado com broa de milho esfarelada, alho e azeite."
        }
      ]
    },
    {
      id: "museu-traje",
      name: "Museu do Traje",
      emoji: "👗",
      hint: "Procura o edifício na Praça da República que foi sede do Banco de Portugal e hoje guarda o traje mais emblemático de Portugal.",
      lat: 41.6928,
      lon: -8.8287,
      image: "/images/museu_do_traje.jpg",
      description: `O Museu do Traje de Viana do Castelo, instalado na antiga delegação do Banco de Portugal na Praça da República, é o guardião do traje à vianesa, um dos símbolos mais emblemáticos de Portugal.

O museu exibe uma das mais ricas coleções de trajes populares rurais do Alto Minho, desde trajes de festa e de trabalho até aos trajes de mordoma e de noiva, bordados com técnicas transmitidas por gerações de lavradeiras.

A ourivesaria tradicional tem lugar de destaque, com peças em filigrana de ouro e prata, incluindo o famoso Coração de Viana, que representa a mestria dos artesãos da região.`,
      source: "cm-viana-castelo.pt",
      tasks: [
        {
          id: "t9",
          type: "multiple_choice",
          question: "Que técnica de ourivesaria tradicional portuguesa é usada na confeção do Coração de Viana?",
          options: ["Filigrana", "Cinzelagem", "Gravura a buril", "Fundição"],
          correct: 0,
          points: 930,
          explanation: "O Coração de Viana é feito em filigrana, uma técnica de ourivesaria que entrelaça finos fios de ouro ou prata formando delicados padrões de renda."
        },
        {
          id: "t10",
          type: "multiple_choice",
          question: "Que matérias-primas eram tradicionalmente usadas na confeção dos tecidos do traje à vianesa?",
          options: ["Seda e algodão", "Lã e linho", "Poliéster e nylon", "Veludo e cetim"],
          correct: 1,
          points: 870,
          explanation: "A lã e o linho foram a base de todo o vestuário popular rural alto-minhoto até ao início do século XX, sendo cultivados e transformados pelas próprias lavradeiras."
        },
        {
          id: "t11",
          type: "true_false",
          question: "Verdadeiro ou falso: O Coração de Viana é um dos símbolos mais conhecidos da ourivesaria portuguesa e da identidade de Viana do Castelo.",
          correct: true,
          points: 820,
          explanation: "Verdadeiro. O Coração de Viana, produzido em filigrana de ouro, é um dos ex-líbris da ourivesaria portuguesa e um símbolo incontornável da cidade."
        },
        {
          id: "t12",
          type: "multiple_choice",
          question: "O edifício que alberga o Museu do Traje foi originalmente construído para albergar que instituição?",
          options: ["Câmara Municipal", "Banco de Portugal", "Tribunal da Comarca", "Hospital Real"],
          correct: 1,
          points: 850,
          explanation: "O edifício foi construído entre 1954 e 1958 para albergar a delegação do Banco de Portugal em Viana do Castelo, tendo sido adquirido pela Câmara Municipal em 1997."
        }
      ]
    },
    {
      id: "praca",
      name: "Praça da República",
      emoji: "⛲",
      hint: "Regressa ao coração de Viana: a Praça da República, onde a cultura e as tradições do Minho ganham vida.",
      lat: 41.6936,
      lon: -8.8282,
      image: "/images/praca_republica.jpg",
      description: `A Praça da República é o coração histórico e cultural de Viana do Castelo. É aqui que a cidade celebra as suas tradições mais genuínas: o folclore minhoto, o traje à vianesa e as festas populares.

A praça é palco de manifestações culturais únicas, como o Desfile da Mordomia e a Festa do Traje durante a Romaria d'Agonia. Os ranchos folclóricos enchem o espaço de cor e música ao som de concertinas, cavaquinhos e bombos.

À sua volta, os edifícios históricos contam séculos de história. Aqui cruzam-se o passado e o presente da identidade vianense.`,
      source: "cm-viana-castelo.pt",
      tasks: [
        {
          id: "t13",
          type: "multiple_choice",
          question: "Qual é a dança tradicional mais emblemática do folclore do Alto Minho?",
          options: ["Fado vadio", "Vira", "Corridinho", "Chula"],
          correct: 1,
          points: 820,
          explanation: "O vira é a dança tradicional mais emblemática do Minho, dançada ao som de concertinas e cavaquinhos, com passos rápidos e rodopios que celebram a alegria do povo minhoto."
        },
        {
          id: "t14",
          type: "multiple_choice",
          question: "Qual é a maior festa popular de Viana do Castelo, que enche a Praça da República de cor e tradição?",
          options: ["Festas de São João", "Romaria d'Agonia", "Carnaval de Viana", "Feira Medieval"],
          correct: 1,
          points: 890,
          explanation: "A Romaria de Nossa Senhora d'Agonia, em agosto, é a maior festa popular portuguesa, atraindo milhares de visitantes com desfiles de trajes bordados e fogo de artifício sobre o rio Lima."
        },
        {
          id: "t15",
          type: "true_false",
          question: "Verdadeiro ou falso: O traje à vianesa é um dos símbolos mais reconhecidos da identidade cultural de Portugal além-fronteiras.",
          correct: true,
          points: 800,
          explanation: "Verdadeiro. O traje à vianesa, com os seus bordados característicos a vermelho e preto e a filigrana de ouro, é um dos ex-líbris da cultura portuguesa no mundo."
        },
        {
          id: "t16",
          type: "multiple_choice",
          question: "Que instrumento musical de quatro cordas, precursor do ukulele, é típico do folclore minhoto?",
          options: ["Bandolim", "Cavaquinho", "Guitarra portuguesa", "Viola braguesa"],
          correct: 1,
          points: 840,
          explanation: "O cavaquinho, de quatro cordas, é o precursor do ukulele havaiano e um instrumento fundamental nas danças e cantares do folclore do Alto Minho."
        }
      ]
    },
    {
      id: "pacos-concelho",
      name: "Antigos Paços do Concelho",
      emoji: "🏛️",
      hint: "Procura o edifício com arcadas na Praça da República, onde outrora se governava a cidade.",
      lat: 41.6936,
      lon: -8.8282,
      image: "/images/old_town_hall.jpg",
      description: `Os Antigos Paços do Concelho são um dos edifícios mais emblemáticos de Viana do Castelo. Mandados construir por D. Manuel I no início do século XVI, serviram de Câmara Municipal durante séculos.

O edifício, de estilo gótico com influências maneiristas, tem no piso térreo uma arcada de três arcos ogivais onde funcionava o mercado do pão e onde os escribas redigiam documentos para a população iletrada. No piso nobre reunia a vereação.

Classificado como Monumento Nacional desde 1910, é um testemunho notável da arquitetura civil portuguesa.`,
      source: "patrimoniocultural.gov.pt",
      tasks: [
        {
          id: "t17",
          type: "multiple_choice",
          question: "Em que estilo arquitetónico se inserem os Antigos Paços do Concelho de Viana do Castelo?",
          options: ["Barroco", "Gótico com influências maneiristas", "Renascimento", "Arte Nova"],
          correct: 1,
          points: 870,
          explanation: "O edifício insere-se na tradição gótica, com o piso térreo rasgado por arcadas de arcos ogivais e o piso nobre com janelas de sacada maneiristas."
        },
        {
          id: "t18",
          type: "true_false",
          question: "Verdadeiro ou falso: Existia uma cadeia adossada à fachada posterior dos Antigos Paços do Concelho.",
          correct: true,
          points: 790,
          explanation: "Verdadeiro. Existia uma cadeia adossada à fachada posterior do edifício, demolida em 1956. O Portal Mexia Galvão ainda conserva a memória dessa ligação."
        },
        {
          id: "t19",
          type: "multiple_choice",
          question: "Qual era a função do piso térreo dos Antigos Paços do Concelho nos séculos passados?",
          options: ["Tribunal", "Mercado do pão e farinha", "Loja de artesanato", "Matadouro municipal"],
          correct: 1,
          points: 830,
          explanation: "O piso térreo funcionava como mercado do pão e farinha, além de servir de abrigo onde os escribas redigiam documentos para os cidadãos que não sabiam ler nem escrever."
        },
        {
          id: "t20",
          type: "number_choice",
          question: "Em que ano foram os Antigos Paços do Concelho classificados como Monumento Nacional?",
          options: ["1850", "1910", "1934", "1956"],
          correct: 1,
          points: 900,
          explanation: "Os Antigos Paços do Concelho de Viana do Castelo foram classificados como Monumento Nacional em 1910, um dos primeiros edifícios em Portugal a receber esta distinção."
        }
      ]
    },
    {
      id: "congregacao-caridade",
      name: "Congregação de Nossa Senhora da Caridade",
      emoji: "⛪",
      hint: "Descobre esta instituição centenária na Rua dos Bombeiros, onde a história se cruza com a solidariedade.",
      lat: 41.6961,
      lon: -8.8272,
      image: "/images/caridade_viana.jpg",
      description: `A Congregação de Nossa Senhora da Caridade foi fundada em 1780 por José da Costa Pimenta Jarro, com o apoio de figuras notáveis de Viana do Castelo, para acolher e cuidar dos mais desprotegidos.

O edifício, outrora o Mosteiro Beneditino de Santa Ana (fundado em 1510), alberga uma das igrejas mais ricas da cidade, com talha dourada barroca, azulejos setecentistas e um notável órgão de tubos.

Ao longo de mais de dois séculos, a Congregação tem sido um pilar de solidariedade na cidade, cuidando de idosos e crianças e mantendo viva a memória das personalidades que construíram Viana.`,
      source: "caridade-viana.com",
      tasks: [
        {
          id: "t21",
          type: "multiple_choice",
          question: "Quem fundou a Congregação de Nossa Senhora da Caridade em Viana do Castelo no ano de 1780?",
          options: ["D. Maria I", "José da Costa Pimenta Jarro", "Amadeu Costa", "Conde de Aurora"],
          correct: 1,
          points: 880,
          explanation: "José da Costa Pimenta Jarro fundou a Congregação em 1780 para acolher e cuidar dos velhos e entrevados sem recursos, com o apoio de várias figuras notáveis vianenses."
        },
        {
          id: "t22",
          type: "multiple_choice",
          question: "Que navegador natural de Viana do Castelo se destacou nos Descobrimentos portugueses ao serviço do Infante D. Henrique?",
          options: ["Vasco da Gama", "Gonçalo Velho", "Fernão de Magalhães", "Bartolomeu Dias"],
          correct: 1,
          points: 900,
          explanation: "Gonçalo Velho foi um navegador natural de Viana do Castelo que se destacou nos primeiros anos dos Descobrimentos, tendo sido encarregue pelo Infante D. Henrique da colonização dos Açores."
        },
        {
          id: "t23",
          type: "multiple_choice",
          question: "Que figura vianense foi fundamental no estudo, preservação e divulgação do traje e das tradições de Viana do Castelo?",
          options: ["José Saramago", "Amadeu Costa", "Almeida Garrett", "Aquilino Ribeiro"],
          correct: 1,
          points: 930,
          explanation: "Amadeu Costa (1920-2014) foi o grande estudioso e divulgador das tradições vianenses, tendo sido o grande impulsionador da criação do Museu do Traje."
        },
        {
          id: "t24",
          type: "true_false",
          question: "Verdadeiro ou falso: O edifício da Congregação foi originalmente o Mosteiro de Santa Ana, um convento beneditino fundado no século XVI.",
          correct: true,
          points: 820,
          explanation: "Verdadeiro. O edifício foi originalmente o Mosteiro de Santa Ana, um convento beneditino feminino fundado em 1510, que foi transformado em lar de idosos em 1905."
        }
      ]
    }
  ]
};

export const STORY_SCENES = [
  {
    title: "O Crime das Pedras Ruivas",
    text: `Viana do Castelo, 1904. Nas Pedras Ruivas, na Praia Norte, deu-se um crime que abalou a cidade.

José Douro, padeiro da Meadela, foi encontrado sem vida com o crânio esmagado por um bloco de quartzito. Ao lado do corpo, um guarda-chuva era a única pista.`,
    emoji: "🕵️"
  },
  {
    title: "A História de Amor e Desamor",
    text: `José Douro e Maria das Dores Doura, bordadeira de Santa Marta de Portuzelo, eram amantes.

Quando José alterou o testamento e a retirou como beneficiária, o destino ficou selado. No dia 2 de outubro, viram-na regressar das Pedras Ruivas com o guarda-chuva dele na mão.`,
    emoji: "💔"
  },
  {
    title: "O Julgamento",
    text: `Maria das Dores foi condenada e enviada para o degredo em África. O suposto cúmplice morreu no exílio.

Ela regressou e ficou presa na cadeia velha de Viana, onde o povo cantava:

"Olha o diabo da Doura, o que é que lhe havia de dar, foi matar o pobre do coxo, nas pedras ruivas do mar."`,
    emoji: "⚖️"
  },
  {
    title: "A Investigação",
    text: `A tua equipa vai percorrer os locais históricos de Viana do Castelo seguindo as pistas deste crime que chocou o país. Cada paragem revela um fragmento da história. Consegues descobrir toda a verdade?`,
    emoji: "🗺️"
  },
  {
    title: "Atenção",
    text: `Esta é uma história verídica adaptada para o jogo, baseada no artigo de António de Carvalho publicado no Tomo 39 dos Cadernos Vianenses, em 2007.`,
    emoji: "📜"
  }
];

export const TUTORIAL_STEPS = [
  {
    title: "Bem-vindo ao GeoGame",
    text: "Neste breve tutorial aprenderás como funciona o jogo. Clica em «SEGUINTE» para o passo seguinte.",
    emoji: "👋"
  },
  {
    title: "Qual é o objetivo?",
    text: "O GeoGame é um jogo interativo e desafiante cujo objetivo é acumular o maior número possível de pontos como grupo. Ganharás pontos tanto para a tua equipa como para ti próprio.",
    emoji: "🏆"
  },
  {
    title: "Procurar locais",
    text: "Assim que o jogo iniciar, ser-te-á mostrado um local que precisas de encontrar. Em qualquer altura podes clicar em «Mapa» para ver a zona do local que procuras.",
    emoji: "🗺️"
  },
  {
    title: "Concluir tarefas",
    text: "Após chegares ao destino, responde às questões e completa as tarefas para ganhares pontos. Cada resposta certa vale pontos para ti e para a tua equipa!",
    emoji: "✅"
  },
  {
    title: "Atenção enquanto jogas",
    text: "Enquanto jogas o GeoGame, mantém-te sempre alerta e presta atenção ao trânsito e ao que te rodeia. A tua segurança é o mais importante!",
    emoji: "⚠️"
  },
  {
    title: "Galeria de fotografias",
    text: "Ao longo do percurso, podes contar com tarefas fotográficas. Podes ver todas as fotografias que tiraste durante o jogo na galeria.",
    emoji: "📷"
  },
  {
    title: "Agora estás pronto para começar!",
    text: "Ótimo, agora estás pronto para iniciar. Clica em «CONCLUÍDO» para terminar o tutorial e começar a jogar!",
    emoji: "🚀"
  }
];
