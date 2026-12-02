/*
 * Base de alimentos — Alimentação e Saúde Renal
 * Fonte principal: Listagem de alimentos ricos e pobres em potássio —
 * Linhas de Cuidado do Ministério da Saúde (DRC em adultos / SBN).
 *
 * Campos de cada item:
 * - name: nome do alimento (1 item por entrada)
 * - group: categoria do alimento
 * - potassio: "baixo" | "alto" | null (null quando não consta na listagem oficial)
 * - regra: chave da regra clínica por perfil em REGRAS_POR_PERFIL
 * - foraListagem (opcional): true para itens do cotidiano ausentes na listagem oficial
 */

const GROUP_ICONS = {
  "Frutas": "🍎",
  "Verduras e hortaliças": "🥬",
  "Legumes": "🥦",
  "Tubérculos e raízes": "🥔",
  "Cereais": "🍚",
  "Leguminosas": "🫘",
  "Oleaginosas": "🥜",
  "Carnes, ovos e laticínios": "🥚",
  "Bebidas": "🥤",
  "Ultraprocessados e temperos": "🧂"
};

const ALIMENTOS = [
  // ================= FRUTAS (Baixo teor de potássio — Listagem MS) =================
  { name: "Abacaxi", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Acerola", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Ameixa fresca", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Banana maçã", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Caju", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Caqui", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Jabuticaba", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Laranja lima", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Lima da pérsia", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Limão", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Maçã", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Manga", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Melancia", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Morango", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Pêra", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Pêssego", group: "Frutas", potassio: "baixo", regra: "k_baixo" },
  { name: "Pitanga", group: "Frutas", potassio: "baixo", regra: "k_baixo" },

  // ================= FRUTAS (Alto teor de potássio — Listagem MS e cotidiano) =================
  { name: "Abacate", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Açaí", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Ameixa seca", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Banana nanica", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Banana prata", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Banana-da-terra", group: "Frutas", potassio: null, regra: "k_alto", foraListagem: true },
  { name: "Coco (fruta seca)", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Damasco", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Figo", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Fruta-do-conde", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Goiaba", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Graviola", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Jaca", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Kiwi", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Laranja pêra ou bahiana", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Mamão", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Maracujá", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Melão", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Mexerica ou tangerina", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Nectarina", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Uva", group: "Frutas", potassio: "alto", regra: "k_alto" },
  { name: "Uva passa", group: "Frutas", potassio: "alto", regra: "k_alto" },

  // ================= FRUTA COM REGRA ESPECÍFICA (Fora da listagem MS) =================
  { name: "Carambola", group: "Frutas", potassio: null, regra: "carambola", foraListagem: true },

  // ================= VERDURAS E HORTALIÇAS (Baixo teor de potássio — Listagem MS) =================
  { name: "Agrião", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Alface", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Almeirão", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Cenoura", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Escarola", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Pepino", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Pimentão", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },
  { name: "Repolho", group: "Verduras e hortaliças", potassio: "baixo", regra: "k_baixo" },

  // ================= LEGUMES (Baixo teor se cozidos em água fervente descartando a água — Listagem MS) =================
  { name: "Abóbora", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Abobrinha", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Acelga", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Berinjela", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Beterraba", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Brócolis", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Chuchu", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Couve-flor", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Couve-manteiga", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Espinafre", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Quiabo", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Vagem", group: "Legumes", potassio: "baixo", regra: "k_baixo_fervura" },

  // ================= TUBÉRCULOS E RAÍZES =================
  { name: "Batata", group: "Tubérculos e raízes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Batata-doce", group: "Tubérculos e raízes", potassio: null, regra: "k_baixo_fervura", foraListagem: true },
  { name: "Mandioca (macaxeira)", group: "Tubérculos e raízes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Mandioquinha", group: "Tubérculos e raízes", potassio: "baixo", regra: "k_baixo_fervura" },
  { name: "Inhame", group: "Tubérculos e raízes", potassio: null, regra: "k_baixo_fervura", foraListagem: true },

  // ================= CEREAIS (Fora da listagem MS — itens da cesta básica) =================
  { name: "Arroz (branco ou parboilizado)", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Cuscuz de milho", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Farinha de mandioca", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Fubá (polenta ou angu)", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Macarrão", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Pão francês / caseiro", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },
  { name: "Tapioca (goma de mandioca)", group: "Cereais", potassio: null, regra: "livre", foraListagem: true },

  // ================= LEGUMINOSAS =================
  { name: "Ervilha", group: "Leguminosas", potassio: "alto", regra: "leguminosa" },
  { name: "Feijão", group: "Leguminosas", potassio: "alto", regra: "leguminosa" },
  { name: "Grão-de-bico", group: "Leguminosas", potassio: "alto", regra: "leguminosa" },
  { name: "Soja", group: "Leguminosas", potassio: "alto", regra: "leguminosa" },
  { name: "Lentilha", group: "Leguminosas", potassio: null, regra: "leguminosa", foraListagem: true },

  // ================= OLEAGINOSAS (Alto teor de potássio — Listagem MS) =================
  { name: "Amêndoa", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },
  { name: "Amendoim", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },
  { name: "Avelã", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },
  { name: "Castanhas", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },
  { name: "Nozes", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },
  { name: "Pinhão", group: "Oleaginosas", potassio: "alto", regra: "oleaginosa" },

  // ================= CARNES, OVOS E LATICÍNIOS (Fora da listagem MS) =================
  { name: "Carne bovina magra", group: "Carnes, ovos e laticínios", potassio: null, regra: "livre", foraListagem: true },
  { name: "Clara de ovo", group: "Carnes, ovos e laticínios", potassio: null, regra: "livre", foraListagem: true },
  { name: "Frango (cortes magros)", group: "Carnes, ovos e laticínios", potassio: null, regra: "livre", foraListagem: true },
  { name: "Leite e iogurte natural", group: "Carnes, ovos e laticínios", potassio: null, regra: "laticinio", foraListagem: true },
  { name: "Ovos (galinha)", group: "Carnes, ovos e laticínios", potassio: null, regra: "livre", foraListagem: true },
  { name: "Peixe fresco", group: "Carnes, ovos e laticínios", potassio: null, regra: "livre", foraListagem: true },

  // ================= BEBIDAS =================
  { name: "Água de coco", group: "Bebidas", potassio: "alto", regra: "bebida_k_alto" },
  { name: "Café solúvel", group: "Bebidas", potassio: "alto", regra: "bebida_k_alto" },
  { name: "Café coado", group: "Bebidas", potassio: null, regra: "livre", foraListagem: true },
  { name: "Refrigerantes", group: "Bebidas", potassio: null, regra: "ultra", foraListagem: true },

  // ================= ULTRAPROCESSADOS E TEMPEROS =================
  { name: "Chocolate", group: "Ultraprocessados e temperos", potassio: "alto", regra: "k_alto" },
  { name: "Sal dietético ou light", group: "Ultraprocessados e temperos", potassio: "alto", regra: "sal_light" },
  { name: "Caldos prontos e temperos industrializados", group: "Ultraprocessados e temperos", potassio: null, regra: "ultra", foraListagem: true },
  { name: "Embutidos (salsicha, linguiça, presunto, mortadela)", group: "Ultraprocessados e temperos", potassio: null, regra: "ultra", foraListagem: true },
  { name: "Temperos naturais (alho, cebola, ervas)", group: "Ultraprocessados e temperos", potassio: null, regra: "livre", foraListagem: true }
];
