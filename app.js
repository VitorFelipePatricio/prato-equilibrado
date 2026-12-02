const ENABLE_STATIC_PDF = false;

const STATUS_META = {
  ok: { symbol: "✓", label: "Habitual", fullLabel: "✓ Habitual", className: "status-ok" },
  cook: { symbol: "♨", label: "Fervura", fullLabel: "♨ Fervura", className: "status-cook" },
  caution: { symbol: "⚠", label: "Moderar", fullLabel: "⚠ Moderar", className: "status-caution" },
  avoid: { symbol: "✕", label: "Evitar", fullLabel: "✕ Evitar", className: "status-avoid" }
};

const REGRAS_POR_PERFIL = {
  carambola: {
    prevencao: {
      status: "caution",
      nota: "Sem restrição nas fontes anexas para quem tem função renal normal; consumir com moderação. Se você tem hipertensão, diabetes ou histórico familiar e nunca fez exame de função renal, converse com um profissional antes.",
      fonte: "REVISAR"
    },
    conservador: {
      status: "avoid",
      nota: "Contraindicada na doença renal.",
      fonte: "REVISAR"
    },
    dialise: {
      status: "avoid",
      nota: "Contraindicada na doença renal.",
      fonte: "REVISAR"
    }
  },
  k_baixo: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual dentro de uma alimentação saudável e variada.",
      fonte: "A1, REVISAR"
    },
    conservador: {
      status: "ok",
      nota: "Baixo teor de potássio na listagem oficial (Ministério da Saúde).",
      fonte: "K1, K3"
    },
    dialise: {
      status: "ok",
      nota: "Baixo teor de potássio na listagem oficial (Ministério da Saúde).",
      fonte: "K1, K3"
    }
  },
  k_baixo_fervura: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual; na prevenção não exige fervura com descarte da água.",
      fonte: "A1, REVISAR"
    },
    conservador: {
      status: "cook",
      nota: "Baixo teor de potássio se cozido em água fervente com descarte da água, quando indicado.",
      fonte: "K2, K3, K7"
    },
    dialise: {
      status: "cook",
      nota: "Baixo teor de potássio se cozido em água fervente com descarte da água, quando indicado.",
      fonte: "K2, K3, K7"
    }
  },
  k_alto: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual na prevenção; sem restrição de potássio das diretrizes de DRC.",
      fonte: "A1, REVISAR"
    },
    conservador: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; moderar se os exames indicarem.",
      fonte: "K1, K3, K5"
    },
    dialise: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; limitar porções conforme exames.",
      fonte: "K1, K3, K5"
    }
  },
  leguminosa: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual em padrão alimentar variado com vegetais.",
      fonte: "A1, REVISAR"
    },
    conservador: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; fósforo vegetal tem menor absorção — ajustar porção com nutricionista.",
      fonte: "K1, F4, A2"
    },
    dialise: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; fósforo vegetal tem menor absorção — ajustar porção com nutricionista.",
      fonte: "K1, F4, A2"
    }
  },
  oleaginosa: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual em alimentação variada (preferir sem adição de sal).",
      fonte: "A1, S4, REVISAR"
    },
    conservador: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; moderar porção conforme exames.",
      fonte: "K1, K3, A2"
    },
    dialise: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; moderar porção conforme exames.",
      fonte: "K1, K3, A2"
    }
  },
  bebida_k_alto: {
    prevencao: {
      status: "ok",
      nota: "Opção habitual na prevenção; sem restrição de potássio das diretrizes de DRC.",
      fonte: "REVISAR"
    },
    conservador: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; moderar quando indicado.",
      fonte: "K1, K3"
    },
    dialise: {
      status: "caution",
      nota: "Alto teor de potássio na listagem oficial; limitar porção e contar nos líquidos.",
      fonte: "K1, L1, L2"
    }
  },
  laticinio: {
    prevencao: {
      status: "ok",
      nota: "Fora da listagem — conferir com nutricionista. Uso habitual em alimentação variada.",
      fonte: "REVISAR"
    },
    conservador: {
      status: "caution",
      nota: "Fora da listagem — conferir com nutricionista. Avaliar porções para proteína, potássio absorvível e fósforo.",
      fonte: "A2, K6, F1, REVISAR"
    },
    dialise: {
      status: "caution",
      nota: "Fora da listagem — conferir com nutricionista. Em diálise, preferir baixa relação fósforo/proteína e evitar excesso de laticínios.",
      fonte: "F3, K6, L1, REVISAR"
    }
  },
  sal_light: {
    prevencao: {
      status: "ok",
      nota: "Pode ser alternativa ao sal comum para quem tem função renal normal. Não use se você tem doença renal ou toma certos medicamentos, sem liberação médica.",
      fonte: "K8, REVISAR"
    },
    conservador: {
      status: "avoid",
      nota: "Contém potássio; evitar sem liberação médica.",
      fonte: "K8"
    },
    dialise: {
      status: "avoid",
      nota: "Contém potássio; evitar sem liberação médica.",
      fonte: "K8"
    }
  },
  ultra: {
    prevencao: {
      status: "caution",
      nota: "Fora da listagem — conferir com nutricionista. Reduzir ultraprocessados ajuda a manter o sal abaixo de 5 g/dia.",
      fonte: "A1, S4, REVISAR"
    },
    conservador: {
      status: "avoid",
      nota: "Fora da listagem — conferir com nutricionista. Concentram sódio e aditivos de potássio e fósforo altamente absorvíveis.",
      fonte: "S1, K4, K6, F2, REVISAR"
    },
    dialise: {
      status: "avoid",
      nota: "Fora da listagem — conferir com nutricionista. Excesso de sódio aumenta sede e aditivos elevam fósforo e potássio absorvíveis.",
      fonte: "S1, L2, K4, K6, F2, REVISAR"
    }
  },
  livre: {
    prevencao: {
      status: "ok",
      nota: "Fora da listagem — conferir com nutricionista. Item básico para refeições preparadas com pouco sal.",
      fonte: "A1, S4, REVISAR"
    },
    conservador: {
      status: "ok",
      nota: "Fora da listagem — conferir com nutricionista. Ajustar quantidade proteica e preparo com pouco sal ao seu plano.",
      fonte: "A2, P1, S1, REVISAR"
    },
    dialise: {
      status: "ok",
      nota: "Fora da listagem — conferir com nutricionista. Carnes e clara de ovo têm baixa relação fósforo/proteína; preparar com pouco sal.",
      fonte: "F3, P6, S1, REVISAR"
    }
  }
};

function getStatus(food, profile) {
  if (!food || !food.regra || !REGRAS_POR_PERFIL[food.regra]) {
    return {
      status: "caution",
      nota: "[Erro de classificação: regra ausente] — conferir com nutricionista.",
      fonte: "REVISAR"
    };
  }

  const regraPerfil = REGRAS_POR_PERFIL[food.regra][profile];
  if (!regraPerfil || !regraPerfil.status) {
    return {
      status: "caution",
      nota: "[Erro de classificação: perfil sem regra] — conferir com nutricionista.",
      fonte: "REVISAR"
    };
  }

  let nota = regraPerfil.nota;

  if (food.foraListagem && food.regra !== "carambola" && !nota.includes("Fora da listagem")) {
    nota = `Fora da listagem — conferir com nutricionista. ${nota}`;
  }

  if (profile === "dialise" && food.group === "Bebidas" && regraPerfil.status !== "avoid" && !nota.includes("líquidos")) {
    nota = `${nota} Bebidas entram na conta diária de líquidos.`;
  }

  return {
    status: regraPerfil.status,
    nota,
    fonte: regraPerfil.fonte
  };
}

const PERFIS = {
  prevencao: {
    nome: "Quero me prevenir",
    descricaoCurta: "Cuidar da pressão e manter alimentação saudável no dia a dia.",
    tema: "prevencao",
    pdfFile: "guia-prevencao.pdf",
    avisoFixo: "Orientação geral. As diretrizes de referência são para pessoas com doença renal crônica.",
    resumo: "Foco em alimentação variada com mais vegetais, menos ultraprocessados e menos de 5 g de sal por dia.",
    meta: "Sódio < 2 g/dia (< 5 g de sal/dia — OMS) • Padrão alimentar variado com vegetais • Hidratação: conferir com nutricionista.",
    metasCards: [
      {
        icon: "salt",
        label: "Sal por dia",
        value: "< 5 g/dia",
        desc: "Menos de 2 g de sódio/dia (referência da OMS para adultos).",
        fonte: "S4, REVISAR"
      },
      {
        icon: "protein",
        label: "Padrão do prato",
        value: "Mais vegetais",
        desc: "Dieta saudável e variada, priorizando in natura e menos ultraprocessados.",
        fonte: "A1, REVISAR"
      },
      {
        icon: "water",
        label: "Hidratação e sal",
        value: "Conferir com nutricionista",
        desc: "Volume de água varia por pessoa; sal light pode ser opção só com função renal normal.",
        fonte: "K8, REVISAR"
      }
    ],
    dicas: [
      "Priorize alimentos de origem vegetal e reduza ultraprocessados.",
      "Mantenha o sal total abaixo de 5 g/dia (< 2 g de sódio/dia).",
      "Se tiver pressão alta, diabetes ou histórico renal na família, faça acompanhamento médico e nutricional."
    ],
    preparo: {
      fervuraNecessaria: false,
      fervuraBadge: "Não necessária na prevenção",
      fervuraTitulo: "Cozimento de legumes e tubérculos",
      fervuraIntro: "Na prevenção sem doença renal, não é necessário ferver e descartar a água para retirar potássio.",
      fervuraSteps: [
        "Lave e corte legumes e tubérculos normalmente.",
        "Cozinhe com pouca adição de sal.",
        "Não há necessidade de descartar a água do cozimento.",
        "Finalize com temperos naturais como alho, cebola, ervas e limão."
      ],
      temperosTitulo: "Temperos naturais e controle de sal",
      temperosIntro: "Manter o sódio abaixo de 2 g/dia (< 5 g de sal/dia) ajuda a proteger a pressão e a saúde geral.",
      temperosLista: [
        "<strong>Use no dia a dia:</strong> alho, cebola, cheiro-verde, coentro, salsinha, orégano e limão.",
        "<strong>Modere caldos e temperos prontos:</strong> concentram muito sódio.",
        "<strong>Sal light ou dietético:</strong> pode ser alternativa ao sal comum para quem tem função renal normal; não use sem liberação médica se tiver doença renal ou tomar certos medicamentos."
      ]
    },
    liquidosPdf: "Conferir com nutricionista conforme condições clínicas individuais (orientação geral).",
    fontesResumo: "A1, S4, K8, REVISAR (orientação geral; diretrizes originais são para DRC)."
  },

  conservador: {
    nome: "Renal crônico sem diálise",
    descricaoCurta: "Proteger os rins sem diálise conforme exames e clínica.",
    tema: "conservador",
    pdfFile: "guia-conservador.pdf",
    avisoFixo: "",
    resumo: "Foco em proteger os rins sem diálise, evitando aditivos de fósforo/potássio e ajustando proteína e sal.",
    meta: "Proteína ~0,8 g/kg/dia (KDIGO G3–G5; BRASPEN: 0,6–0,8 g/kg/dia; evitar > 1,3 g/kg/dia) • Sódio < 2 g/dia (< 5 g sal) • Potássio e fósforo com prudência.",
    metasCards: [
      {
        icon: "protein",
        label: "Proteína (G3–G5)",
        value: "~0,8 g/kg/dia",
        desc: "BRASPEN: 0,6–0,8 g/kg/dia; evitar > 1,3 g/kg/dia. Não restringir em instabilidade metabólica ou fragilidade.",
        fonte: "P1–P5"
      },
      {
        icon: "salt",
        label: "Sal por dia",
        value: "< 5 g/dia",
        desc: "Sódio < 2 g/dia (BRASPEN < 2,3 g/dia), salvo nefropatia perdedora de sal.",
        fonte: "S1–S3"
      },
      {
        icon: "water",
        label: "Potássio e líquidos",
        value: "Conforme exames",
        desc: "Avaliar medicamentos antes de restringir potássio; líquidos: conferir com nutricionista.",
        fonte: "K3, K4, F1, REVISAR"
      }
    ],
    dicas: [
      "Evite carambola e não use sal light ou dietético sem liberação médica.",
      "Corte primeiro ultraprocessados com aditivos de fósforo e potássio antes de excluir frutas e verduras.",
      "Não restrinja proteínas em instabilidade metabólica ou fragilidade; acompanhe com médico e nutricionista."
    ],
    preparo: {
      fervuraNecessaria: true,
      fervuraBadge: "♨ Indicada se exames pedirem",
      fervuraTitulo: "Técnica da água fervente (legumes e tubérculos)",
      fervuraIntro: "Recomendada quando houver indicação de reduzir o potássio; deixar de molho por 5–10 min em água fervida também pode reduzir o teor.",
      fervuraSteps: [
        "Descasque e corte os legumes ou tubérculos em pedaços menores.",
        "Cozinhe em panela com bastante água fervente até amolecer.",
        "<strong>Descarte a água do cozimento</strong> — parte do potássio sai nessa água.",
        "Finalize apenas com temperos naturais."
      ],
      temperosTitulo: "Temperos naturais sem aditivos",
      temperosIntro: "Manter o sódio abaixo de 2 g/dia (< 5 g de sal/dia) ajuda no controle da pressão arterial.",
      temperosLista: [
        "<strong>Use à vontade:</strong> alho, cebola, cheiro-verde, coentro, salsinha, orégano e limão.",
        "<strong>Evite caldos prontos e temperos industrializados:</strong> somam sódio e aditivos fosfatados/potássicos.",
        "<strong>Evite sem liberação médica:</strong> sal light ou dietético (contém potássio)."
      ]
    },
    liquidosPdf: "Conferir com nutricionista e médico conforme avaliação clínica individual.",
    fontesResumo: "A1–A2, S1–S3, P1–P5, K1–K8, F1–F4, C2, REVISAR."
  },

  dialise: {
    nome: "Renal crônico em diálise",
    descricaoCurta: "Repor proteínas e ajustar sal, líquidos, potássio e fósforo.",
    tema: "dialise",
    pdfFile: "guia-dialise.pdf",
    avisoFixo: "",
    resumo: "Foco em atingir ~1,2 g/kg/dia de proteína, controlar sal, limitar aditivos de fósforo/potássio e ajustar líquidos.",
    meta: "Proteína ~1,2 g/kg/dia (idosos: 1,2–1,5 g/kg/dia) • Sódio < 2 g/dia (< 5 g sal) • Ganho interdialítico 2–4% do peso seco.",
    metasCards: [
      {
        icon: "protein",
        label: "Proteína (HD / DP)",
        value: "1,2 g/kg/dia",
        desc: "Idosos em diálise: 1,2–1,5 g/kg/dia. Preferir clara de ovo e carnes (baixa relação fósforo/proteína).",
        fonte: "P6, F3"
      },
      {
        icon: "salt",
        label: "Sal por dia",
        value: "< 5 g/dia",
        desc: "Sódio < 2 g/dia (BRASPEN < 2,3 g/dia); excesso de sódio aumenta a sede.",
        fonte: "S1, S2, L2"
      },
      {
        icon: "water",
        label: "Líquidos e potássio",
        value: "2–4% peso seco",
        desc: "Líquidos seguem diurese e ganho interdialítico; evitar aditivos e excesso de laticínios.",
        fonte: "L1, L2, F3, K4"
      }
    ],
    dicas: [
      "Reduzir o sal diminui a sede e ajuda a manter o ganho de peso interdialítico entre 2–4% do peso seco.",
      "Prefira clara de ovo e carnes magras e evite ultraprocessados com aditivos de fósforo e potássio.",
      "Não incentive comer durante a hemodiálise e não use suplementos vitamínicos sem indicação."
    ],
    preparo: {
      fervuraNecessaria: true,
      fervuraBadge: "♨ Indicada se exames pedirem",
      fervuraTitulo: "Técnica da água fervente (legumes e tubérculos)",
      fervuraIntro: "Recomendada quando houver indicação de reduzir o potássio; deixar de molho por 5–10 min em água fervida também pode reduzir o mineral.",
      fervuraSteps: [
        "Descasque e corte os legumes ou tubérculos em pedaços menores.",
        "Cozinhe em panela com bastante água fervente até amolecer.",
        "<strong>Descarte a água do cozimento</strong> — parte do potássio sai nessa água.",
        "Finalize apenas com temperos naturais."
      ],
      temperosTitulo: "Temperos naturais para controlar a sede",
      temperosIntro: "Sódio abaixo de 2 g/dia (< 5 g de sal/dia) reduz a sede e facilita o controle de líquidos entre sessões.",
      temperosLista: [
        "<strong>Use à vontade:</strong> alho, cebola, cheiro-verde, coentro, salsinha, orégano e limão.",
        "<strong>Evite caldos prontos e temperos industrializados:</strong> concentram sódio e aditivos fosfatados/potássicos.",
        "<strong>Evite sem liberação médica:</strong> sal light ou dietético (contém potássio)."
      ]
    },
    liquidosPdf: "Individualizado conforme volume urinário residual e ganho de peso interdialítico (2–4% do peso seco).",
    fontesResumo: "A2, S1–S2, P6, K1–K8, F1–F4, L1–L3, C1–C2, REVISAR."
  }
};

const EXPLICACOES = [
  {
    tag: "Sal e Pressão",
    title: "Por que controlar o sal e o sódio?",
    text: "Na DRC recomenda-se menos de 2 g de sódio (< 5 g de sal) por dia, salvo em nefropatia perdedora de sal. Sódio elevado também aumenta a sede na diálise.",
    tip: "Referência geral em adultos (OMS): < 2 g de sódio (< 5 g de sal) por dia."
  },
  {
    tag: "Potássio e Exames",
    title: "Por que ajustar o potássio com prudência?",
    text: "Medicamentos, função renal residual, hidratação, glicemia e equilíbrio ácido-base influenciam o potássio no sangue. Por isso, ajustes dependem de exames, evitando restrições automáticas a frutas e hortaliças.",
    tip: "Quando houver restrição, evite primeiro ultraprocessados com aditivos de potássio e sal light com cloreto de potássio."
  },
  {
    tag: "Proteína e Nutrição",
    title: "Por que a proteína muda com ou sem diálise?",
    text: "Na DRC G3–G5 sem diálise, a referência é 0,6–0,8 g/kg/dia (KDIGO: 0,8 g/kg/dia), evitando > 1,3 g/kg/dia e sem restringir em instabilidade metabólica ou fragilidade. Na diálise sobe para 1,2 g/kg/dia (idosos: 1,2–1,5 g/kg/dia).",
    tip: "Crianças com DRC não devem ter restrição proteica; metas exigem acompanhamento de nutricionista renal."
  },
  {
    tag: "Fósforo e Aditivos",
    title: "Por que diferenciar fósforo natural de aditivos?",
    text: "O fósforo inorgânico dos aditivos de alimentos processados é muito mais absorvido do que o fósforo natural de vegetais. A restrição foca em hiperfosfatemia persistente após avaliar cálcio e PTH.",
    tip: "Na diálise, prefira fontes com baixa relação fósforo/proteína (como clara de ovo e carnes) e evite excesso de laticínios e suplementos sem prescrição."
  }
];

const MEAL_PERIODS = [
  { key: "cafe", label: "Café da manhã" },
  { key: "almoco", label: "Almoço" },
  { key: "jantar", label: "Jantar" }
];

const FOOD_BY_NAME = new Map(ALIMENTOS.map((food) => [food.name, food]));

function safeGetStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    // Ignora falhas de armazenamento (ex.: modo privado restrito)
  }
}

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function formatPotassioBadge(item, profile) {
  if (profile === "prevencao") return "";
  if (item.regra === "k_baixo_fervura" && item.potassio === "baixo") {
    return `<span class="k-pill k-cook"><span aria-hidden="true">↓</span> Baixo se fervido</span>`;
  }
  if (item.potassio === "baixo") {
    return `<span class="k-pill k-low"><span aria-hidden="true">↓</span> Potássio baixo</span>`;
  }
  if (item.potassio === "alto") {
    return `<span class="k-pill k-high"><span aria-hidden="true">↑</span> Potássio alto</span>`;
  }
  return `<span class="k-pill k-none"><span aria-hidden="true">•</span> Sem classificação</span>`;
}

function formatPotassioText(item, profile) {
  if (profile === "prevencao") return "—";
  if (item.regra === "k_baixo_fervura" && item.potassio === "baixo") return "↓ Baixo se fervido";
  if (item.potassio === "baixo") return "↓ Baixo";
  if (item.potassio === "alto") return "↑ Alto";
  return "Fora da listagem";
}

function groupByFoodGroup(entries) {
  const map = new Map();
  entries.forEach((entry) => {
    const g = entry.item.group;
    if (!map.has(g)) map.set(g, []);
    map.get(g).push(entry);
  });

  const groupOrder = Object.keys(GROUP_ICONS);
  return Array.from(map.keys())
    .sort((a, b) => {
      const ia = groupOrder.indexOf(a);
      const ib = groupOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      return a.localeCompare(b, "pt-BR");
    })
    .map((group) => ({
      group,
      items: map.get(group).sort((a, b) => a.item.name.localeCompare(b.item.name, "pt-BR"))
    }));
}

function buildStatusLists(profile) {
  const evaluated = ALIMENTOS.map((item) => ({ item, ...getStatus(item, profile) }));
  const okEntries = evaluated.filter((e) => e.status === "ok");
  const cookEntries = evaluated.filter((e) => e.status === "cook");
  const cautionEntries = evaluated.filter((e) => e.status === "caution");
  const avoidEntries = evaluated.filter((e) => e.status === "avoid");

  const comerLines = groupByFoodGroup(okEntries).map(({ group, items }) => {
    if (items.length <= 6) {
      return `<strong>${group}:</strong> ${items.map((x) => x.item.name).join(", ")}.`;
    }
    const preview = items.slice(0, 5).map((x) => x.item.name).join(", ");
    return `<strong>${group} (${items.length} opções):</strong> ${preview} e mais ${items.length - 5} no guia abaixo.`;
  });

  const fervuraLines = groupByFoodGroup(cookEntries).map(({ group, items }) => {
    const label = profile === "conservador" ? "se indicado, ferver e descartar a água" : "ferver e descartar a água se indicado";
    return `<strong>${group}:</strong> ${items.map((x) => x.item.name).join(", ")} (${label}).`;
  });

  const evitarLines = avoidEntries.length
    ? avoidEntries.map(({ item, nota }) => `<strong>${item.name}:</strong> ${nota}`)
    : ["Nenhum alimento da lista tem proibição absoluta na prevenção."];

  const moderarLines =
    cautionEntries.length <= 6
      ? cautionEntries.map(({ item, nota }) => `<strong>${item.name}:</strong> ${nota}`)
      : groupByFoodGroup(cautionEntries).map(({ group, items }) => {
          if (items.length <= 6) {
            return `<strong>${group}:</strong> ${items.map((x) => x.item.name).join(", ")}.`;
          }
          const preview = items.slice(0, 5).map((x) => x.item.name).join(", ");
          return `<strong>${group} (${items.length} itens):</strong> ${preview} e mais ${items.length - 5} no guia abaixo.`;
        });

  return { comerLines, fervuraLines, evitarLines, moderarLines };
}

function getMealItemHint(status, profile) {
  if (status === "cook") {
    return profile === "conservador" ? "se indicado, ferver e descartar a água" : "ferver e descartar a água";
  }
  if (status === "caution") {
    return profile === "conservador" ? "moderar conforme exames" : profile === "dialise" ? "limitar porção" : "moderar";
  }
  return "";
}

let currentProfile = "prevencao";
let currentMealPeriod = "cafe";
const currentMealOptionByPeriod = { cafe: 0, almoco: 0, jantar: 0 };
let currentFilter = "all";
let currentGroup = "all";
let searchTerm = "";
let titleBeforePrint = "";

const stickyProfileName = document.getElementById("stickyProfileName");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const topbarMenu = document.getElementById("topbarMenu");
const profileSwitcherBtn = document.getElementById("profileSwitcherBtn");
const profileSwitcherMenu = document.getElementById("profileSwitcherMenu");
const resumoTitle = document.getElementById("resumoTitle");
const profileSummary = document.getElementById("profileSummary");
const prevencaoNotice = document.getElementById("prevencaoNotice");
const metaCardsGrid = document.getElementById("metaCardsGrid");
const tipsList = document.getElementById("tipsList");
const comerContainer = document.getElementById("comerContainer");
const evitarContainer = document.getElementById("evitarContainer");
const mealTabs = document.getElementById("mealTabs");
const mealPanel = document.getElementById("mealPanel");
const foodsContainer = document.getElementById("foodsContainer");
const foodsCount = document.getElementById("foodsCount");
const foodsLegend = document.getElementById("foodsLegend");
const foodSearch = document.getElementById("foodSearch");
const groupFilter = document.getElementById("groupFilter");
const preparoContainer = document.getElementById("preparoContainer");
const qaList = document.getElementById("qaList");
const downloadProfileName = document.getElementById("downloadProfileName");
const staticPdfLink = document.getElementById("staticPdfLink");
const pdfSheet = document.getElementById("pdfSheet");

function populateGroupFilter() {
  const groups = Object.keys(GROUP_ICONS);
  groups.forEach((group) => {
    const opt = document.createElement("option");
    opt.value = group;
    opt.textContent = `${GROUP_ICONS[group]} ${group}`;
    groupFilter.appendChild(opt);
  });
}

function renderQaList() {
  qaList.innerHTML = EXPLICACOES.map(
    (item, idx) => `
      <details class="qa-item"${idx === 0 ? " open" : ""}>
        <summary class="qa-summary">
          <span class="qa-summary-main">
            <span class="qa-tag">${item.tag}</span>
            <span class="qa-title">${item.title}</span>
          </span>
          <span class="chevron" aria-hidden="true"></span>
        </summary>
        <div class="qa-body">
          <p>${item.text}</p>
          <p class="qa-tip">${item.tip}</p>
        </div>
      </details>
    `
  ).join("");
}

function renderComerEvitar(profileKey) {
  const { comerLines, fervuraLines, evitarLines, moderarLines } = buildStatusLists(profileKey);

  comerContainer.innerHTML = `
    <ul class="clean-list">
      ${comerLines.map((line) => `<li>${line}</li>`).join("")}
    </ul>
    ${
      fervuraLines.length
        ? `<h4 class="compare-subhead">♨ Com fervura (se indicado)</h4>
           <ul class="clean-list">
             ${fervuraLines.map((line) => `<li>${line}</li>`).join("")}
           </ul>`
        : ""
    }
  `;

  evitarContainer.innerHTML = `
    <ul class="clean-list">
      ${evitarLines.map((line) => `<li>${line}</li>`).join("")}
    </ul>
    ${
      moderarLines.length
        ? `<h4 class="compare-subhead">⚠ Moderar</h4>
           <ul class="clean-list">
             ${moderarLines.map((line) => `<li>${line}</li>`).join("")}
           </ul>`
        : ""
    }
  `;
}

function renderFoods() {
  const q = normalizeText(searchTerm.trim());

  const enriched = ALIMENTOS.map((item) => {
    const evaluated = getStatus(item, currentProfile);
    return { item, ...evaluated };
  });

  const filtered = enriched.filter(({ item, status, nota }) => {
    const matchesStatus = currentFilter === "all" || status === currentFilter;
    const matchesGroup = currentGroup === "all" || item.group === currentGroup;
    const matchesQuery =
      !q ||
      normalizeText(item.name).includes(q) ||
      normalizeText(item.group).includes(q) ||
      normalizeText(nota).includes(q);
    return matchesStatus && matchesGroup && matchesQuery;
  });

  foodsCount.textContent =
    filtered.length === 1 ? "1 alimento" : `${filtered.length} alimentos`;

  if (!filtered.length) {
    const msg =
      currentFilter === "cook" && currentProfile === "prevencao"
        ? "Na prevenção não há alimentos com exigência de fervura especial."
        : "Nenhum alimento encontrado com os filtros atuais.";
    foodsContainer.innerHTML = `<p class="empty-msg">${msg}</p>`;
    return;
  }

  const grouped = groupByFoodGroup(filtered);
  const expandAllGroups = Boolean(q) || currentFilter !== "all" || currentGroup !== "all";

  foodsContainer.innerHTML = grouped
    .map(({ group, items }, idx) => {
      const icon = GROUP_ICONS[group] || "🍽️";
      return `
      <details class="food-group"${expandAllGroups || idx === 0 ? " open" : ""}>
        <summary class="food-group-summary">
          <span class="food-group-heading">
            <span class="food-group-icon" aria-hidden="true">${icon}</span>
            <span>${group}</span>
            <span class="food-group-count">(${items.length})</span>
          </span>
          <span class="chevron" aria-hidden="true"></span>
        </summary>
        <div class="food-list">
          ${items
            .map(({ item, status, nota }) => {
              const st = STATUS_META[status] || STATUS_META.ok;
              return `
              <details class="food-row">
                <summary class="food-row-summary">
                  <span class="food-row-name">${item.name}</span>
                  <span class="food-row-badges">
                    <span class="status-pill ${st.className}">${st.fullLabel}</span>
                    ${formatPotassioBadge(item, currentProfile)}
                    <span class="chevron chevron-sm" aria-hidden="true"></span>
                  </span>
                </summary>
                <div class="food-row-note">${nota}</div>
              </details>
            `;
            })
            .join("")}
        </div>
      </details>
    `;
    })
    .join("");
}

function renderMealPanel(periodKey) {
  currentMealPeriod = periodKey;
  const options = (REFEICOES[currentProfile] && REFEICOES[currentProfile][periodKey]) || [];
  if (!options.length) {
    mealPanel.innerHTML = `<p class="empty-msg">Nenhuma opção cadastrada para esta refeição.</p>`;
    return;
  }

  let optIdx = currentMealOptionByPeriod[periodKey] || 0;
  if (optIdx >= options.length || optIdx < 0) optIdx = 0;
  currentMealOptionByPeriod[periodKey] = optIdx;
  const option = options[optIdx];

  mealTabs.querySelectorAll(".meal-tab").forEach((tab) => {
    const active = tab.dataset.mealPeriod === periodKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.setAttribute("tabindex", active ? "0" : "-1");
  });

  mealPanel.setAttribute("aria-labelledby", `mealTab-${periodKey}`);
  mealPanel.classList.remove("dynamic-swap");
  void mealPanel.offsetWidth;
  mealPanel.classList.add("dynamic-swap");

  const itemsHtml = option.itens
    .map((itemName) => {
      const food = FOOD_BY_NAME.get(itemName);
      if (!food) {
        return `<li class="meal-item-row"><span>${itemName}</span></li>`;
      }
      const { status } = getStatus(food, currentProfile);
      const st = STATUS_META[status] || STATUS_META.ok;
      const hint = getMealItemHint(status, currentProfile);
      return `
        <li class="meal-item-row">
          <span class="meal-item-main">
            <strong>${food.name}</strong>
            ${hint ? `<span class="meal-item-hint">(${hint})</span>` : ""}
          </span>
          <span class="status-pill ${st.className}">${st.fullLabel}</span>
        </li>
      `;
    })
    .join("");

  mealPanel.innerHTML = `
    <div class="meal-panel-top">
      <div>
        <span class="meal-tag" id="mealCounter">Opção ${optIdx + 1} de ${options.length}</span>
        <h3>${option.titulo}</h3>
      </div>
    </div>

    <div class="meal-nav-bar">
      <div class="meal-nav-group">
        <button type="button" class="btn btn-meal-nav" id="mealPrevBtn" aria-label="Opção anterior">← Anterior</button>
        <button type="button" class="btn btn-meal-nav" id="mealNextBtn" aria-label="Próxima opção">Próxima →</button>
      </div>
      <button type="button" class="btn btn-meal-nav btn-meal-random" id="mealRandomBtn">↻ Sugerir outra</button>
    </div>

    <ul class="clean-list meal-items">${itemsHtml}</ul>
    ${option.dica ? `<div class="meal-note"><strong>Dica:</strong> ${option.dica}</div>` : ""}
  `;
}

function renderMealTabs() {
  mealTabs.innerHTML = MEAL_PERIODS.map(
    (period) => `
      <button
        type="button"
        class="btn meal-tab${period.key === currentMealPeriod ? " active" : ""}"
        id="mealTab-${period.key}"
        role="tab"
        aria-selected="${period.key === currentMealPeriod ? "true" : "false"}"
        aria-controls="mealPanel"
        tabindex="${period.key === currentMealPeriod ? "0" : "-1"}"
        data-meal-period="${period.key}"
      >
        ${period.label}
      </button>
    `
  ).join("");

  renderMealPanel(currentMealPeriod);
}

function renderPreparo(p) {
  const prep = p.preparo;
  const highlightClass = prep.fervuraNecessaria ? "prep-card-highlight" : "prep-card-muted";
  const badgeClass = prep.fervuraNecessaria ? "status-pill status-cook" : "status-pill status-ok";

  preparoContainer.innerHTML = `
    <article class="card ${highlightClass}">
      <span class="${badgeClass}">${prep.fervuraBadge}</span>
      <h3>${prep.fervuraTitulo}</h3>
      <p class="card-intro">${prep.fervuraIntro}</p>
      <ol class="steps">
        ${prep.fervuraSteps.map((s) => `<li>${s}</li>`).join("")}
      </ol>
    </article>

    <article class="card">
      <h3>${prep.temperosTitulo}</h3>
      <p class="card-intro">${prep.temperosIntro}</p>
      <ul class="clean-list">
        ${prep.temperosLista.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `;
}

function buildPdfMenusSection(profileKey) {
  const profileMenus = REFEICOES[profileKey];
  if (!profileMenus) return "";

  const colsHtml = MEAL_PERIODS.map(({ key, label }) => {
    const options = profileMenus[key] || [];
    const optionsHtml = options
      .map((opt, idx) => {
        const itemsHtml = opt.itens
          .map((itemName) => {
            const food = FOOD_BY_NAME.get(itemName);
            const { status } = food ? getStatus(food, profileKey) : { status: "caution" };
            const st = STATUS_META[status] || STATUS_META.ok;
            return `<li><span class="pdf-sym">${st.symbol}</span> ${itemName}</li>`;
          })
          .join("");

        return `
          <div class="pdf-menu-option">
            <strong>${idx + 1}. ${opt.titulo}</strong>
            <ul>${itemsHtml}</ul>
            ${opt.dica ? `<p class="pdf-menu-dica">${opt.dica}</p>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <div class="pdf-menu-col">
        <h3>${label}</h3>
        ${optionsHtml}
      </div>
    `;
  }).join("");

  return `
    <div class="pdf-menus-section">
      <h2>Cardápios prontos — ${PERFIS[profileKey].nome}</h2>
      <p class="pdf-menus-legend">Legenda: ✓ Habitual | ♨ Fervura (se indicado) | ⚠ Moderar conforme exames. Sugestões ilustrativas, sem quantidades — definir porções com nutricionista.</p>
      <div class="pdf-menus-grid">${colsHtml}</div>
    </div>
  `;
}

function buildPdfFoodsTable(profile) {
  const showK = profile !== "prevencao";
  const evaluated = ALIMENTOS.map((item) => ({ item, ...getStatus(item, profile) }));
  const grouped = groupByFoodGroup(evaluated);

  const rows = grouped
    .map(({ group, items }) => {
      const colSpan = showK ? 4 : 3;
      const headerRow = `<tr class="pdf-group-row"><td colspan="${colSpan}">${group} (${items.length})</td></tr>`;
      const itemRows = items
        .map(({ item, status, nota }) => {
          const st = STATUS_META[status] || STATUS_META.ok;
          return `
            <tr>
              <td><strong>${item.name}</strong></td>
              <td>${st.fullLabel}</td>
              ${showK ? `<td>${formatPotassioText(item, profile)}</td>` : ""}
              <td>${nota}</td>
            </tr>
          `;
        })
        .join("");
      return headerRow + itemRows;
    })
    .join("");

  return `
    <div class="pdf-table-section">
      <h2>Guia Completo de Alimentos — ${PERFIS[profile].nome}</h2>
      <table class="pdf-table">
        <thead>
          <tr>
            <th style="width: ${showK ? "23%" : "26%"};">Alimento</th>
            <th style="width: ${showK ? "16%" : "18%"};">Orientação</th>
            ${showK ? `<th style="width: 17%;">Potássio (MS)</th>` : ""}
            <th style="width: ${showK ? "44%" : "56%"};">Observação</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function buildPdfSheet(profileKey, p) {
  const { comerLines, fervuraLines, evitarLines, moderarLines } = buildStatusLists(profileKey);
  const prep = p.preparo;
  const prepSummaryText = prep.fervuraNecessaria
    ? `<ol>${prep.fervuraSteps.map((s) => `<li>${s}</li>`).join("")}</ol>`
    : `<p><strong>Fervura com descarte da água:</strong> não necessária na prevenção sem doença renal.</p><ul>${prep.temperosLista.map((s) => `<li>${s}</li>`).join("")}</ul>`;

  pdfSheet.innerHTML = `
    <div class="pdf-header-box">
      <p class="pdf-kicker">Alimentação e Saúde Renal • Guia Individualizado (${p.nome})</p>
      <h1>Perfil: ${p.nome}</h1>
      ${p.avisoFixo ? `<p class="pdf-aviso-geral"><strong>Nota:</strong> ${p.avisoFixo}</p>` : ""}
      <p><strong>Metas de referência (individualizar com equipe):</strong> ${p.meta}</p>
      <p><strong>Líquidos:</strong> ${p.liquidosPdf}</p>
    </div>

    <div class="pdf-cols-2">
      <div class="pdf-panel">
        <h2>✓ O que comer no dia a dia</h2>
        <ul>${comerLines.map((item) => `<li>${item}</li>`).join("")}</ul>
        ${
          fervuraLines.length
            ? `<p style="margin-top:4px;font-weight:700;">♨ Com fervura (se indicado):</p><ul>${fervuraLines.map((item) => `<li>${item}</li>`).join("")}</ul>`
            : ""
        }
      </div>
      <div class="pdf-panel">
        <h2 class="pdf-heading-avoid">✕ O que evitar ou moderar</h2>
        <ul>${evitarLines.map((item) => `<li>${item}</li>`).join("")}</ul>
        ${
          moderarLines.length
            ? `<p style="margin-top:4px;font-weight:700;">⚠ Moderar:</p><ul>${moderarLines.map((item) => `<li>${item}</li>`).join("")}</ul>`
            : ""
        }
      </div>
    </div>

    <div class="pdf-cols-2">
      <div class="pdf-panel">
        <h2>Dicas essenciais</h2>
        <ul>${p.dicas.map((d) => `<li>${d}</li>`).join("")}</ul>
      </div>
      <div class="pdf-panel">
        <h2>Preparo na cozinha</h2>
        ${prepSummaryText}
      </div>
    </div>

    ${buildPdfMenusSection(profileKey)}

    ${buildPdfFoodsTable(profileKey)}

    <div class="pdf-notes-line">
      <strong>Anotações da equipe de saúde / paciente (exames, metas individualizadas, líquidos ou porções):</strong>
      <div class="pdf-line"></div>
      <div class="pdf-line"></div>
      <div class="pdf-line"></div>
      <p class="pdf-sources-note"><strong>Fontes:</strong> ${p.fontesResumo}</p>
    </div>
  `;
}

function applyProfile(key) {
  const safeKey = PERFIS[key] ? key : "prevencao";
  currentProfile = safeKey;
  safeSetStorage("renal_profile", safeKey);

  document.documentElement.dataset.theme = safeKey;
  const p = PERFIS[safeKey];
  document.title = `Alimentação e Saúde Renal — ${p.nome}`;

  document.querySelectorAll(".profile-card").forEach((card) => {
    const isSelected = card.dataset.profile === safeKey;
    card.classList.toggle("selected", isSelected);
    card.setAttribute("aria-selected", String(isSelected));
  });

  document.querySelectorAll("[data-switch-profile]").forEach((opt) => {
    const isSelected = opt.dataset.switchProfile === safeKey;
    opt.classList.toggle("active", isSelected);
    opt.setAttribute("aria-pressed", String(isSelected));
  });

  stickyProfileName.textContent = p.nome;
  downloadProfileName.textContent = p.nome;
  resumoTitle.textContent = p.nome;
  profileSummary.textContent = p.resumo;

  if (p.avisoFixo) {
    prevencaoNotice.textContent = p.avisoFixo;
    prevencaoNotice.hidden = false;
  } else {
    prevencaoNotice.hidden = true;
  }

  if (ENABLE_STATIC_PDF) {
    staticPdfLink.hidden = false;
    staticPdfLink.setAttribute("href", p.pdfFile);
    staticPdfLink.setAttribute("download", p.pdfFile);
  } else {
    staticPdfLink.hidden = true;
  }

  metaCardsGrid.innerHTML = p.metasCards
    .map(
      (m) => `
      <article class="card meta-card">
        <div class="meta-icon meta-icon-${m.icon}" aria-hidden="true"></div>
        <span class="meta-label">${m.label}</span>
        <strong class="meta-value">${m.value}</strong>
        <p class="meta-desc">${m.desc}</p>
      </article>
    `
    )
    .join("");

  tipsList.innerHTML = p.dicas.map((d) => `<li>${d}</li>`).join("");

  foodsLegend.hidden = safeKey === "prevencao";

  renderComerEvitar(safeKey);
  renderMealTabs();
  renderPreparo(p);
  renderFoods();
  buildPdfSheet(safeKey, p);
}

function auditProfiles() {
  const profiles = Object.keys(PERFIS);

  ALIMENTOS.forEach((food) => {
    if ("status" in food || "note" in food) {
      console.warn(`[Auditoria] Alimento "${food.name}" ainda possui campo global status/note.`);
    }
    if (!food.regra || !REGRAS_POR_PERFIL[food.regra]) {
      console.warn(`[Auditoria] Alimento "${food.name}" sem regra válida ("${food.regra}").`);
      return;
    }
    profiles.forEach((profile) => {
      const rule = REGRAS_POR_PERFIL[food.regra][profile];
      if (!rule || !rule.status) {
        console.warn(`[Auditoria] Regra "${food.regra}" sem status para perfil "${profile}" (${food.name}).`);
      }
    });
  });

  if (typeof REFEICOES !== "object" || !REFEICOES) {
    console.warn("[Auditoria] Objeto REFEICOES não carregado.");
    return;
  }

  profiles.forEach((profile) => {
    const profileMenus = REFEICOES[profile];
    if (!profileMenus) {
      console.warn(`[Auditoria] REFEICOES sem entrada para perfil "${profile}".`);
      return;
    }
    MEAL_PERIODS.forEach(({ key }) => {
      const options = profileMenus[key] || [];
      if (options.length < 6) {
        console.warn(`[Auditoria] Perfil "${profile}" / "${key}" possui apenas ${options.length} opções (mínimo 6).`);
      }
      options.forEach((opt) => {
        opt.itens.forEach((itemName) => {
          const food = FOOD_BY_NAME.get(itemName);
          if (!food) {
            console.warn(`[Auditoria] Refeição "${opt.titulo}" (${profile}/${key}) cita alimento inexistente: "${itemName}".`);
            return;
          }
          const { status } = getStatus(food, profile);
          if (status === "avoid") {
            console.warn(`[Auditoria] Refeição "${opt.titulo}" (${profile}/${key}) inclui item "avoid": "${itemName}".`);
          }
        });
      });
    });
  });
}

// Menu hambúrguer mobile e seletor compacto de perfil no topo
function setMobileMenuOpen(open) {
  topbarMenu.classList.toggle("open", open);
  menuToggleBtn.setAttribute("aria-expanded", String(open));
  menuToggleBtn.setAttribute(
    "aria-label",
    open ? "Fechar menu de navegação" : "Abrir menu de navegação"
  );
  if (!open && !profileSwitcherMenu.hidden) {
    setSwitcherOpen(false);
  }
}

menuToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const nextOpen = !topbarMenu.classList.contains("open");
  setMobileMenuOpen(nextOpen);
});

topbarMenu.addEventListener("click", (e) => {
  if (e.target.closest(".nav-link") || e.target.closest("#downloadPdfBtn")) {
    setMobileMenuOpen(false);
  }
});

function setSwitcherOpen(open) {
  profileSwitcherMenu.hidden = !open;
  profileSwitcherBtn.setAttribute("aria-expanded", String(open));
  if (open) {
    const activeOpt =
      profileSwitcherMenu.querySelector(".switcher-option.active") ||
      profileSwitcherMenu.querySelector(".switcher-option");
    if (activeOpt) activeOpt.focus();
  }
}

profileSwitcherBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = !profileSwitcherMenu.hidden;
  setSwitcherOpen(!isOpen);
});

profileSwitcherMenu.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-switch-profile]");
  if (!btn) return;
  applyProfile(btn.dataset.switchProfile);
  setSwitcherOpen(false);
  if (topbarMenu.classList.contains("open")) {
    setMobileMenuOpen(false);
    menuToggleBtn.focus();
  } else {
    profileSwitcherBtn.focus();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!profileSwitcherMenu.hidden) {
      setSwitcherOpen(false);
      profileSwitcherBtn.focus();
    } else if (topbarMenu.classList.contains("open")) {
      setMobileMenuOpen(false);
      menuToggleBtn.focus();
    }
  }
});

document.addEventListener("click", (e) => {
  if (!profileSwitcherMenu.hidden && !e.target.closest(".profile-switcher")) {
    setSwitcherOpen(false);
  }
  if (topbarMenu.classList.contains("open") && !e.target.closest(".topbar")) {
    setMobileMenuOpen(false);
  }
});

// Eventos — Cards de perfil (clique e teclado)
const profileButtons = Array.from(document.querySelectorAll(".profile-card"));
profileButtons.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    applyProfile(btn.dataset.profile);
  });

  btn.addEventListener("keydown", (e) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % profileButtons.length;
    if (e.key === "ArrowLeft") nextIdx = (idx - 1 + profileButtons.length) % profileButtons.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = profileButtons.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      profileButtons[nextIdx].focus();
      applyProfile(profileButtons[nextIdx].dataset.profile);
    }
  });
});

// Eventos — Abas e botões de navegação das refeições
mealTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".meal-tab");
  if (!btn) return;
  renderMealPanel(btn.dataset.mealPeriod);
});

mealTabs.addEventListener("keydown", (e) => {
  const tabs = Array.from(mealTabs.querySelectorAll(".meal-tab"));
  const idx = tabs.indexOf(document.activeElement);
  if (idx === -1) return;

  let nextIdx = null;
  if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
  if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
  if (e.key === "Home") nextIdx = 0;
  if (e.key === "End") nextIdx = tabs.length - 1;
  if (nextIdx !== null) {
    e.preventDefault();
    tabs[nextIdx].focus();
    renderMealPanel(tabs[nextIdx].dataset.mealPeriod);
  }
});

mealPanel.addEventListener("click", (e) => {
  const options = (REFEICOES[currentProfile] && REFEICOES[currentProfile][currentMealPeriod]) || [];
  if (options.length <= 1) return;
  const current = currentMealOptionByPeriod[currentMealPeriod] || 0;

  if (e.target.closest("#mealPrevBtn")) {
    currentMealOptionByPeriod[currentMealPeriod] = (current - 1 + options.length) % options.length;
    renderMealPanel(currentMealPeriod);
  } else if (e.target.closest("#mealNextBtn")) {
    currentMealOptionByPeriod[currentMealPeriod] = (current + 1) % options.length;
    renderMealPanel(currentMealPeriod);
  } else if (e.target.closest("#mealRandomBtn")) {
    let next = current;
    while (next === current) {
      next = Math.floor(Math.random() * options.length);
    }
    currentMealOptionByPeriod[currentMealPeriod] = next;
    renderMealPanel(currentMealPeriod);
  }
});

// Eventos — Filtros de alimentos
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderFoods();
  });
});

groupFilter.addEventListener("change", (e) => {
  currentGroup = e.target.value;
  renderFoods();
});

foodSearch.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderFoods();
});

// Eventos — Impressão / PDF com título do perfil ativo
window.addEventListener("beforeprint", () => {
  titleBeforePrint = document.title;
  document.title = `Guia Alimentar - ${PERFIS[currentProfile].nome}`;
});

window.addEventListener("afterprint", () => {
  if (titleBeforePrint) {
    document.title = titleBeforePrint;
    titleBeforePrint = "";
  }
});

document.getElementById("downloadPdfBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("downloadPdfBtnBottom").addEventListener("click", () => {
  window.print();
});

// Inicialização
populateGroupFilter();
renderQaList();
applyProfile(currentProfile);
auditProfiles();
