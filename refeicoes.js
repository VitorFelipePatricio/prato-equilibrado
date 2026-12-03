/*
 * Cardápios ilustrativos por perfil — Alimentação e Saúde Renal
 * Todos os itens usam nomes exatos de ALIMENTOS (alimentos.js),
 * sem quantidades, gramas, medidas caseiras ou calorias.
 */

const REFEICOES = {
  prevencao: {
    cafe: [
      {
        titulo: "Cuscuz de milho com ovos e mamão",
        itens: ["Cuscuz de milho", "Ovos (galinha)", "Temperos naturais (alho, cebola, ervas)", "Mamão", "Café coado"],
        dica: "Prepare o cuscuz e os ovos com pouco sal e ervas frescas; evite adicionar excesso de açúcar ao café.",
        fonte: ["AS2", "AS4", "AS5", "AS6", "AS9"]
      },
      {
        titulo: "Tapioca com ovos mexidos e banana",
        itens: ["Tapioca (goma de mandioca)", "Ovos (galinha)", "Banana prata", "Café coado"],
        dica: "Prefira recheios caseiros com pouco sal e frutas frescas no lugar de embutidos e bebidas adoçadas.",
        fonte: ["AS4", "AS5", "AS6", "AS9"]
      },
      {
        titulo: "Pão com iogurte natural, fruta e castanhas",
        itens: ["Pão francês / caseiro", "Leite e iogurte natural", "Maçã", "Castanhas"],
        dica: "Combine cereais, fruta fresca e castanhas sem adição de sal, mantendo atenção às porções.",
        fonte: ["AS2", "AS4", "AS7", "AS10", "AS11"]
      },
      {
        titulo: "Inhame cozido com ovos e caju",
        itens: ["Inhame", "Ovos (galinha)", "Temperos naturais (alho, cebola, ervas)", "Caju"],
        dica: "Cozinhe o inhame com pouco sal e sirva com fruta fresca lavada em água potável.",
        fonte: ["AS4", "AS6", "AS9"]
      },
      {
        titulo: "Batata-doce cozida com ovos e banana-da-terra",
        itens: ["Batata-doce", "Banana-da-terra", "Ovos (galinha)", "Café coado"],
        dica: "Prefira preparos cozidos ou assados com óleo vegetal em pequena quantidade em vez de frituras.",
        fonte: ["AS4", "AS7", "AS9"]
      },
      {
        titulo: "Macaxeira cozida com ovos e abacaxi",
        itens: ["Mandioca (macaxeira)", "Ovos (galinha)", "Abacaxi", "Água de coco"],
        dica: "Varie os alimentos vegetais ao longo do dia e evite exagerar na manteiga ou no sal.",
        fonte: ["AS2", "AS4", "AS6", "AS7"]
      }
    ],
    almoco: [
      {
        titulo: "Arroz, feijão, frango e salada fresca",
        itens: ["Arroz (branco ou parboilizado)", "Feijão", "Frango (cortes magros)", "Alface", "Cenoura", "Limão"],
        dica: "Feijão e vegetais contribuem para a meta diária de fibras naturais; tempere a salada com limão e azeite ou óleo vegetal.",
        fonte: ["AS4", "AS7", "AS9", "AS10"]
      },
      {
        titulo: "Peixe assado ou cozido com macaxeira e couve",
        itens: ["Peixe fresco", "Mandioca (macaxeira)", "Couve-manteiga", "Pimentão", "Temperos naturais (alho, cebola, ervas)", "Laranja lima"],
        dica: "Peixes trazem gorduras saudáveis; use alho, cebola e limão no preparo para reduzir o sal.",
        fonte: ["AS4", "AS6", "AS7", "AS9"]
      },
      {
        titulo: "Carne magra com lentilha, abóbora e agrião",
        itens: ["Carne bovina magra", "Arroz (branco ou parboilizado)", "Lentilha", "Abóbora", "Agrião", "Manga"],
        dica: "Prato colorido com leguminosa, hortaliças e fruta ajuda a alcançar 400 g/dia de vegetais e frutas.",
        fonte: ["AS2", "AS4", "AS10"]
      },
      {
        titulo: "Polenta com frango ensopado e quiabo",
        itens: ["Fubá (polenta ou angu)", "Frango (cortes magros)", "Quiabo", "Repolho", "Temperos naturais (alho, cebola, ervas)", "Acerola"],
        dica: "Cozinhe o frango com temperos naturais em vez de usar caldos e condimentos prontos.",
        fonte: ["AS4", "AS6", "AS9"]
      },
      {
        titulo: "Macarrão caseiro com carne, brócolis e cenoura",
        itens: ["Macarrão", "Carne bovina magra", "Brócolis", "Cenoura", "Temperos naturais (alho, cebola, ervas)", "Melancia"],
        dica: "Combine cereais com hortaliças variadas e finalize o molho em casa com pouco sal.",
        fonte: ["AS4", "AS6", "AS9", "AS10"]
      },
      {
        titulo: "Peixe com grão-de-bico, salada e abacaxi",
        itens: ["Peixe fresco", "Arroz (branco ou parboilizado)", "Grão-de-bico", "Farinha de mandioca", "Pepino", "Abobrinha", "Abacaxi"],
        dica: "Diversifique entre grupos alimentares e prefira cozinhar ou grelhar em vez de fritar.",
        fonte: ["AS2", "AS4", "AS7", "AS9", "AS10"]
      }
    ],
    jantar: [
      {
        titulo: "Inhame com omelete e salada variada",
        itens: ["Inhame", "Ovos (galinha)", "Alface", "Pepino", "Temperos naturais (alho, cebola, ervas)", "Pêra"],
        dica: "Refeição equilibrada preparada com óleo vegetal em moderação, ervas frescas e pouco sal.",
        fonte: ["AS2", "AS4", "AS6", "AS7", "AS9"]
      },
      {
        titulo: "Cuscuz com frango desfiado e vegetais",
        itens: ["Cuscuz de milho", "Frango (cortes magros)", "Pimentão", "Abobrinha", "Limão", "Morango"],
        dica: "Tempere com alho, cebola, pimentão e limão, mantendo o consumo total de sal abaixo de 5 g/dia.",
        fonte: ["AS4", "AS6", "AS9"]
      },
      {
        titulo: "Sopa caseira de legumes com carne magra",
        itens: ["Batata", "Cenoura", "Chuchu", "Carne bovina magra", "Temperos naturais (alho, cebola, ervas)", "Maçã"],
        dica: "Prepare o caldo em casa com vegetais e ervas, evitando temperos industrializados.",
        fonte: ["AS4", "AS6", "AS9"]
      },
      {
        titulo: "Tapioca com frango desfiado e folhas verdes",
        itens: ["Tapioca (goma de mandioca)", "Frango (cortes magros)", "Agrião", "Escarola", "Caqui"],
        dica: "Lave bem as folhas em água potável e combine com fruta fresca na refeição.",
        fonte: ["AS2", "AS4", "AS9"]
      },
      {
        titulo: "Angu com ovos, couve refogada e laranja",
        itens: ["Fubá (polenta ou angu)", "Ovos (galinha)", "Couve-manteiga", "Temperos naturais (alho, cebola, ervas)", "Laranja pêra ou bahiana"],
        dica: "Refogue a couve com pouco óleo vegetal, alho e sal moderado.",
        fonte: ["AS4", "AS6", "AS7", "AS9"]
      },
      {
        titulo: "Batata-doce com peixe cozido e vagem",
        itens: ["Batata-doce", "Peixe fresco", "Vagem", "Repolho", "Limão", "Pitanga"],
        dica: "Inclua vegetais cozidos ou crus e evite bebidas adoçadas para manter açúcares livres sob controle.",
        fonte: ["AS4", "AS5", "AS9"]
      }
    ]
  },

  conservador: {
    cafe: [
      {
        titulo: "Cuscuz com ovo e fruta de baixo potássio",
        itens: ["Cuscuz de milho", "Ovos (galinha)", "Temperos naturais (alho, cebola, ervas)", "Maçã", "Café coado"],
        dica: "Prepare com pouco sal e evite temperos prontos ou sal light.",
        fonte: ["A1", "S1", "K1", "REVISAR"]
      },
      {
        titulo: "Tapioca com claras e abacaxi",
        itens: ["Tapioca (goma de mandioca)", "Clara de ovo", "Abacaxi", "Café coado"],
        dica: "Clara de ovo ajuda a ajustar o aporte proteico sem excesso.",
        fonte: ["P5", "K1", "S1", "REVISAR"]
      },
      {
        titulo: "Pão simples com ovo e banana maçã",
        itens: ["Pão francês / caseiro", "Ovos (galinha)", "Banana maçã", "Café coado"],
        dica: "Prefira pães simples com menos sal; banana maçã tem baixo teor de potássio.",
        fonte: ["S1", "K1", "REVISAR"]
      },
      {
        titulo: "Inhame fervido com ovos e caju",
        itens: ["Inhame", "Ovos (galinha)", "Temperos naturais (alho, cebola, ervas)", "Caju"],
        dica: "Se indicado reduzir potássio, ferver o inhame e descartar a água.",
        fonte: ["K2", "K3", "S1", "REVISAR"]
      },
      {
        titulo: "Batata-doce fervida com pêra",
        itens: ["Batata-doce", "Clara de ovo", "Pêra", "Café coado"],
        dica: "Se indicado pelos exames, ferva a batata-doce em água abundante e descarte a água.",
        fonte: ["K2", "K3", "P5", "REVISAR"]
      },
      {
        titulo: "Pão caseiro com fruta e iogurte moderado",
        itens: ["Pão francês / caseiro", "Leite e iogurte natural", "Morango", "Amendoim"],
        dica: "Modere laticínios e amendoim conforme exames de potássio e fósforo.",
        fonte: ["K3", "F1", "REVISAR"]
      }
    ],
    almoco: [
      {
        titulo: "Arroz, feijão moderado e frango com salada",
        itens: ["Arroz (branco ou parboilizado)", "Feijão", "Frango (cortes magros)", "Alface", "Cenoura", "Limão"],
        dica: "Feijão com fósforo vegetal tem menor absorção; moderar conforme exames.",
        fonte: ["P5", "K3", "F4", "S1", "REVISAR"]
      },
      {
        titulo: "Peixe fresco com chuchu e macaxeira",
        itens: ["Peixe fresco", "Mandioca (macaxeira)", "Chuchu", "Pepino", "Temperos naturais (alho, cebola, ervas)", "Laranja lima"],
        dica: "Se indicado, ferver chuchu e macaxeira descartando a água do cozimento.",
        fonte: ["P5", "K2", "K3", "S1", "REVISAR"]
      },
      {
        titulo: "Carne magra com lentilha e abobrinha",
        itens: ["Carne bovina magra", "Arroz (branco ou parboilizado)", "Lentilha", "Abobrinha", "Agrião", "Manga"],
        dica: "Moderar a lentilha e a proteína conforme plano nutricional; ferver abobrinha se indicado.",
        fonte: ["P5", "K2", "K3", "F4", "REVISAR"]
      },
      {
        titulo: "Polenta com frango e berinjela",
        itens: ["Fubá (polenta ou angu)", "Frango (cortes magros)", "Berinjela", "Repolho", "Temperos naturais (alho, cebola, ervas)", "Acerola"],
        dica: "Se indicado reduzir potássio, ferva a berinjela e descarte a água antes de temperar.",
        fonte: ["P5", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Macarrão caseiro com carne e couve-flor",
        itens: ["Macarrão", "Carne bovina magra", "Couve-flor", "Pimentão", "Temperos naturais (alho, cebola, ervas)", "Pêssego"],
        dica: "Use molho caseiro sem temperos prontos; ferva a couve-flor se indicado.",
        fonte: ["P5", "K2", "F2", "S1", "REVISAR"]
      },
      {
        titulo: "Peixe com ervilha, farinha e abóbora",
        itens: ["Peixe fresco", "Arroz (branco ou parboilizado)", "Ervilha", "Farinha de mandioca", "Abóbora", "Escarola", "Caqui"],
        dica: "Moderar ervilha conforme exames; ferver a abóbora descartando a água se indicado.",
        fonte: ["P5", "K2", "K3", "REVISAR"]
      }
    ],
    jantar: [
      {
        titulo: "Macaxeira fervida com ovo e folhas",
        itens: ["Mandioca (macaxeira)", "Ovos (galinha)", "Alface", "Pepino", "Temperos naturais (alho, cebola, ervas)", "Maçã"],
        dica: "Se indicado, ferva a macaxeira e descarte a água antes de servir.",
        fonte: ["P5", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Cuscuz com frango e quiabo",
        itens: ["Cuscuz de milho", "Frango (cortes magros)", "Quiabo", "Cenoura", "Limão", "Melancia"],
        dica: "Ferver o quiabo e descartar a água se indicado; observar líquidos se houver restrição.",
        fonte: ["P5", "K2", "K3", "REVISAR"]
      },
      {
        titulo: "Sopa leve com batata e vagem fervidas",
        itens: ["Batata", "Vagem", "Carne bovina magra", "Temperos naturais (alho, cebola, ervas)", "Jabuticaba"],
        dica: "Se indicado reduzir potássio, ferva batata e vagem separadamente e descarte a água antes da sopa.",
        fonte: ["P5", "K2", "K3", "REVISAR"]
      },
      {
        titulo: "Tapioca com frango e salada verde",
        itens: ["Tapioca (goma de mandioca)", "Frango (cortes magros)", "Almeirão", "Pimentão", "Lima da pérsia"],
        dica: "Prepare sem sal light e sem temperos industrializados.",
        fonte: ["P5", "S1", "K8", "REVISAR"]
      },
      {
        titulo: "Angu com claras e brócolis",
        itens: ["Fubá (polenta ou angu)", "Clara de ovo", "Brócolis", "Repolho", "Temperos naturais (alho, cebola, ervas)", "Pitanga"],
        dica: "Ferver o brócolis e descartar a água se indicado pelos exames.",
        fonte: ["P5", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Mandioquinha fervida com peixe e mamão",
        itens: ["Mandioquinha", "Peixe fresco", "Agrião", "Mamão", "Limão"],
        dica: "Se indicado, ferva a mandioquinha descartando a água e modere o mamão conforme exames.",
        fonte: ["P5", "K2", "K3", "REVISAR"]
      }
    ]
  },

  dialise: {
    cafe: [
      {
        titulo: "Cuscuz com clara de ovo e maçã",
        itens: ["Cuscuz de milho", "Clara de ovo", "Temperos naturais (alho, cebola, ervas)", "Maçã", "Café coado"],
        dica: "Clara de ovo entrega proteína com baixo fósforo; o café entra na conta diária de líquidos.",
        fonte: ["P6", "F3", "L1", "L2", "REVISAR"]
      },
      {
        titulo: "Tapioca com ovos mexidos e abacaxi",
        itens: ["Tapioca (goma de mandioca)", "Ovos (galinha)", "Abacaxi", "Café coado"],
        dica: "Prepare com pouco sal para controlar a sede; lembrar que bebidas contam nos líquidos.",
        fonte: ["P6", "S1", "L1", "L2", "REVISAR"]
      },
      {
        titulo: "Pão simples com frango desfiado",
        itens: ["Pão francês / caseiro", "Frango (cortes magros)", "Temperos naturais (alho, cebola, ervas)", "Banana maçã"],
        dica: "Evite laticínios no café e prefira proteína magra; banana maçã tem baixo potássio.",
        fonte: ["P6", "F3", "K1", "REVISAR"]
      },
      {
        titulo: "Inhame fervido com claras e caju",
        itens: ["Inhame", "Clara de ovo", "Temperos naturais (alho, cebola, ervas)", "Caju"],
        dica: "Ferver o inhame e descartar a água; incluir proteína logo pela manhã.",
        fonte: ["P6", "F3", "K2", "REVISAR"]
      },
      {
        titulo: "Batata-doce fervida com ovos e pêra",
        itens: ["Batata-doce", "Ovos (galinha)", "Pêra", "Café coado"],
        dica: "Ferver a batata-doce descartando a água; contabilizar o café na meta de líquidos.",
        fonte: ["P6", "K2", "L1", "L2", "REVISAR"]
      },
      {
        titulo: "Cuscuz com carne desfiada e mamão",
        itens: ["Cuscuz de milho", "Carne bovina magra", "Temperos naturais (alho, cebola, ervas)", "Mamão"],
        dica: "Carne ajuda a atingir a meta proteica; limitar porção do mamão conforme potássio.",
        fonte: ["P6", "F3", "K3", "REVISAR"]
      }
    ],
    almoco: [
      {
        titulo: "Arroz, feijão limitado e frango grelhado",
        itens: ["Arroz (branco ou parboilizado)", "Feijão", "Frango (cortes magros)", "Alface", "Cenoura", "Limão"],
        dica: "Priorize a proteína do frango e limite a porção do feijão conforme exames.",
        fonte: ["P6", "F3", "K3", "S1", "REVISAR"]
      },
      {
        titulo: "Peixe fresco com chuchu e macaxeira fervidos",
        itens: ["Peixe fresco", "Mandioca (macaxeira)", "Chuchu", "Pepino", "Temperos naturais (alho, cebola, ervas)", "Laranja lima"],
        dica: "Ferver e descartar a água do chuchu e da macaxeira; peixe é boa fonte proteica.",
        fonte: ["P6", "F3", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Carne magra com abobrinha fervida e lentilha",
        itens: ["Carne bovina magra", "Arroz (branco ou parboilizado)", "Lentilha", "Abobrinha", "Agrião", "Manga"],
        dica: "Ferver a abobrinha descartando a água e limitar a porção da lentilha.",
        fonte: ["P6", "F3", "K2", "K3", "REVISAR"]
      },
      {
        titulo: "Polenta com frango e berinjela fervida",
        itens: ["Fubá (polenta ou angu)", "Frango (cortes magros)", "Berinjela", "Repolho", "Temperos naturais (alho, cebola, ervas)", "Acerola"],
        dica: "Ferver a berinjela e descartar a água; preparar sem caldos prontos.",
        fonte: ["P6", "F3", "K2", "F2", "REVISAR"]
      },
      {
        titulo: "Macarrão caseiro com carne e couve-flor",
        itens: ["Macarrão", "Carne bovina magra", "Couve-flor", "Pimentão", "Temperos naturais (alho, cebola, ervas)", "Pêssego"],
        dica: "Ferver a couve-flor descartando a água e usar temperos naturais no molho.",
        fonte: ["P6", "F3", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Peixe com farinha, abóbora fervida e ervilha",
        itens: ["Peixe fresco", "Arroz (branco ou parboilizado)", "Abóbora", "Ervilha", "Farinha de mandioca", "Escarola", "Caqui"],
        dica: "Ferver a abóbora e descartar a água; limitar porção da ervilha conforme potássio.",
        fonte: ["P6", "F3", "K2", "K3", "REVISAR"]
      }
    ],
    jantar: [
      {
        titulo: "Macaxeira fervida com frango e salada",
        itens: ["Mandioca (macaxeira)", "Frango (cortes magros)", "Alface", "Pepino", "Temperos naturais (alho, cebola, ervas)", "Maçã"],
        dica: "Ferver a macaxeira descartando a água e preparar o frango com pouco sal.",
        fonte: ["P6", "F3", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Cuscuz com carne magra e quiabo fervido",
        itens: ["Cuscuz de milho", "Carne bovina magra", "Quiabo", "Cenoura", "Limão", "Morango"],
        dica: "Ferver o quiabo e descartar a água; menos sal reduz a sede entre sessões.",
        fonte: ["P6", "F3", "K2", "L2", "REVISAR"]
      },
      {
        titulo: "Tapioca com clara de ovo e folhas",
        itens: ["Tapioca (goma de mandioca)", "Clara de ovo", "Agrião", "Pimentão", "Lima da pérsia"],
        dica: "Clara de ovo fornece proteína com baixa carga de fósforo.",
        fonte: ["P6", "F3", "S1", "REVISAR"]
      },
      {
        titulo: "Batata e vagem fervidas com peixe",
        itens: ["Batata", "Vagem", "Peixe fresco", "Repolho", "Temperos naturais (alho, cebola, ervas)", "Pitanga"],
        dica: "Ferver batata e vagem e descartar a água do cozimento antes de finalizar.",
        fonte: ["P6", "F3", "K2", "S1", "REVISAR"]
      },
      {
        titulo: "Angu com ovos e brócolis fervido",
        itens: ["Fubá (polenta ou angu)", "Ovos (galinha)", "Brócolis", "Escarola", "Temperos naturais (alho, cebola, ervas)", "Jabuticaba"],
        dica: "Ferver o brócolis descartando a água; evitar comer durante a sessão de hemodiálise.",
        fonte: ["P6", "K2", "L3", "REVISAR"]
      },
      {
        titulo: "Mandioquinha fervida com carne e banana prata",
        itens: ["Mandioquinha", "Carne bovina magra", "Almeirão", "Banana prata", "Limão"],
        dica: "Ferver a mandioquinha descartando a água e limitar a porção da banana prata.",
        fonte: ["P6", "F3", "K2", "K3", "REVISAR"]
      }
    ]
  }
};
