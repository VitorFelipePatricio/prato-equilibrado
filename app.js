/*
 * Alimentação e Saúde Renal — Lógica de Perfis, Regras, Cardápios e PDF
 *
 * Referência do perfil Prevenção (extraída de bases_cientificas.pdf):
 * TORRES, Elizabeth Aparecida Ferraz da Silva; SILVA, Sandra Maria Chemin Seabra da (coord.).
 * Bases científicas da alimentação saudável: diretrizes da OMS.
 * Autoras: Eliana Bistriche Giuntini, Fernanda de Oliveira Martins, Kristy Soraya Coelho e Silvia Cozzolino.
 * São Paulo: ILSI Brasil — International Life Sciences Institute do Brasil, 2025. E-book (Versão 01).
 * REVISAR: O PDF anexo não traz ficha catalográfica, ISBN nem edição definitiva ("Material em processo de finalização. Versão 01 (17/11/2025)", pág. 47).
 *
 * IDs internos ligados às páginas/seções de bases_cientificas.pdf:
 * - AS1 [pág. 9, Cap. 1; pág. 10, Seções 2.1–2.2]: Alimentação equilibrada, variada e diversificada promove saúde e previne deficiências, excessos e DCNT; padrões diversos podem ser saudáveis.
 * - AS2 [pág. 11, Seção 2.2]: Quatro princípios da dieta saudável (OMS, 2024): Adequada, Balanceada, Moderada e Diversa.
 * - AS3 [pág. 11, Seção 2.2; pág. 16, Seção 3.2; págs. 41–42, Cap. 5]: Equilíbrio energético de macronutrientes para adultos (carboidratos 45–75%, proteínas 10–15%, lipídios 15–30%).
 * - AS4 [pág. 12, Seção 2.2; págs. 16–17, Seção 3.2; pág. 24, Quadro 1; pág. 42, Cap. 5]: Carboidratos principalmente de cereais integrais, hortaliças, frutas e leguminosas (>= 400 g/dia de vegetais e frutas; >= 25 g/dia de fibras alimentares).
 * - AS5 [pág. 11, Seção 2.2; págs. 17–18, Seção 3.2; pág. 28, Seção 3.5; págs. 41–42, Cap. 5]: Açúcares livres <= 10% da energia diária (benefício adicional <= 5%); evitar excesso em bebidas adoçadas e doces.
 * - AS6 [pág. 12, Seção 2.2; págs. 41–42, Cap. 5]: Sódio limitado a < 2 g/dia (2.000 mg/dia), equivalente a < 5 g de sal de cozinha/dia.
 * - AS7 [pág. 11, Seção 2.2; págs. 34–38, Seções 4.2–4.7; págs. 41–42, Cap. 5]: Lipídios <= 30% da energia, gorduras saturadas < 10% e trans < 1%; preferir gorduras insaturadas (azeite, óleos vegetais, peixes, nozes/sementes com ômega-3) e substituir manteiga/banha.
 * - AS8 [págs. 13–14, Seções 2.4–2.5; pág. 40, Cap. 5]: Dietas saudáveis dependem do conjunto dos alimentos, variedade, porções e frequência de consumo, respeitando contexto e individualidades.
 * - AS9 [pág. 10, Seção 2.1; pág. 14, Seção 2.5; págs. 24–25, Seção 3.5; pág. 38, Seção 4.7]: Segurança alimentar e preparo: lavar vegetais/frutas com água potável (e hipoclorito quando possível); benefícios em frescos, cozidos, congelados ou enlatados; cozinhar em vez de fritar; moderar molhos/condimentos prontos.
 * - AS10 [págs. 18–25 e 28, Seções 3.3–3.5]: Priorizar fibras naturais dos alimentos (não suplementos isolados); combinar cereais integrais e refinados sem eliminar cereais.
 * - AS11 [pág. 38, Seção 4.7]: Óleos, gorduras, nozes e castanhas têm alta densidade energética (9 kcal/g); atenção às porções (2 a 4 porções/dia no total: 1–2 de óleos/gorduras e 1–2 de nozes/castanhas).
 */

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
      nota: "Sem restrição específica para quem tem função renal normal; consumir com moderação. Se você tem hipertensão, diabetes ou histórico familiar e nunca fez exame de função renal, converse com um profissional antes.",
      // REVISAR: carambola não consta em bases_cientificas.pdf; aviso mantido conforme definição clínica.
      fonte: "Ressalva clínica"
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
      nota: "Opção habitual; frutas e hortaliças são base da alimentação saudável (meta da OMS: pelo menos 400 g/dia somando vegetais e frutas) e fornecem fibras naturais.",
      fonte: "AS4, AS9, AS10"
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
      nota: "Opção habitual; faz parte de uma alimentação variada e não exige fervura com descarte da água. Prefira preparos cozidos a frituras e use pouco sal.",
      fonte: "AS4, AS6, AS9"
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
      nota: "Opção habitual em alimentação variada e equilibrada, sem restrição de potássio; prefira versões frescas e sem excesso de açúcares adicionados.",
      fonte: "AS2, AS4, AS5"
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
      nota: "Opção habitual; leguminosas são fontes recomendadas de carboidratos de alta qualidade e fibras naturais (meta da OMS: pelo menos 25 g/dia de fibras).",
      fonte: "AS4, AS10"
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
      nota: "Opção habitual; fontes de gorduras insaturadas e ômega-3. Prefira sem adição de sal e observe as porções (1 a 2 porções/dia de nozes e castanhas).",
      fonte: "AS6, AS7, AS11"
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
      nota: "Opção habitual em alimentação variada, sem restrição de potássio; evite adicionar excesso de açúcar.",
      fonte: "AS2, AS5"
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
      nota: "Opção habitual em alimentação variada e equilibrada; atenção a versões adoçadas e ao contexto individual (como intolerância à lactose).",
      fonte: "AS2, AS5, AS8"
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
      // REVISAR: sal light não é abordado em bases_cientificas.pdf; ressalva clínica mantida conforme definição.
      fonte: "AS6"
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
      nota: "Moderar o consumo e a frequência: bebidas adoçadas, embutidos e temperos prontos costumam concentrar sódio, açúcares livres ou gorduras saturadas (metas da OMS: sal < 5 g/dia, açúcares livres ≤ 10% e gorduras saturadas < 10%).",
      fonte: "AS2, AS5, AS6, AS7, AS9"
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
      nota: "Opção habitual para compor refeições equilibradas e variadas; prefira preparos simples (cozido ou grelhado em vez de frito), com pouco sal e combinados a vegetais e fibras.",
      fonte: "AS2, AS4, AS6, AS9, AS10"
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

  if (profile !== "prevencao" && food.foraListagem && food.regra !== "carambola" && !nota.includes("Fora da listagem")) {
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
    descricaoCurta: "Orientações de alimentação saudável e equilibrada para o dia a dia.",
    rotuloConteudo: "Orientações de alimentação saudável",
    tema: "prevencao",
    pdfFile: "guia-prevencao.pdf",
    avisoFixo: "Se você tem hipertensão, diabetes ou histórico familiar de doença renal, converse com um profissional de saúde.",
    resumoTag: "Orientações de alimentação saudável",
    resumoCaveat: "Orientações de alimentação saudável — adapte às suas necessidades individuais com um profissional de saúde.",
    comerEvitarIntro: "Orientações de alimentação saudável com itens acessíveis do dia a dia, priorizando variedade e equilíbrio nas porções.",
    sugestaoDiaIntro: "Toque em cada refeição para ver combinações variadas de alimentos frescos e preparos simples — sem quantidades fixas.",
    alimentosIntro: "Busque ou filtre orientações de alimentação saudável para itens do dia a dia — variedade e equilíbrio nas porções fazem parte de uma dieta saudável.",
    preparoTitle: "Higiene, preparo simples e temperos",
    entenderIntro: "Toque em cada pergunta para entender os princípios de uma alimentação saudável segundo as diretrizes da OMS.",
    resumo: "Orientações de alimentação saudável para pessoas sem doença renal diagnosticada, baseadas nos princípios da OMS: dieta adequada, balanceada, moderada e diversa.",
    meta: "Frutas, hortaliças, leguminosas e cereais integrais ≥ 400 g/dia • Fibras naturais ≥ 25 g/dia • Sal < 5 g/dia (< 2 g de sódio) • Açúcares livres ≤ 10% (benefício extra ≤ 5%) • Gorduras saturadas < 10% e trans < 1%.",
    habitosPdf: "Dieta adequada, balanceada, moderada e diversa, com alimentos seguros, porções equilibradas e redução de bebidas adoçadas e frituras.",
    metasCards: [
      {
        icon: "protein",
        label: "Base da alimentação",
        value: "≥ 400 g/dia",
        desc: "Priorize frutas, hortaliças, leguminosas e cereais integrais, buscando pelo menos 25 g/dia de fibras naturais e variedade entre grupos.",
        fonte: "AS2, AS4, AS10"
      },
      {
        icon: "salt",
        label: "Sal por dia",
        value: "< 5 g/dia",
        desc: "Limite o sódio a menos de 2 g/dia (OMS), usando temperos naturais e moderando molhos e condimentos prontos.",
        fonte: "AS6, AS9"
      },
      {
        icon: "water",
        label: "O que limitar",
        value: "Açúcar e gorduras",
        desc: "Açúcares livres até 10% da energia (melhor ≤ 5%), gorduras saturadas < 10% e trans < 1%. Prefira óleos vegetais e alimentos cozidos a frituras.",
        fonte: "AS5, AS7, AS9"
      }
    ],
    comerLista: [
      "<strong>Frutas, verduras e legumes variados:</strong> busque pelo menos 400 g por dia (frescos, cozidos, congelados ou enlatados sem excesso de sal ou açúcar).",
      "<strong>Leguminosas e cereais (incluindo integrais):</strong> feijão, lentilha, grão-de-bico, arroz, milho e aveia são fontes de carboidratos de qualidade e ajudam a atingir 25 g/dia ou mais de fibras naturais.",
      "<strong>Fontes variadas de proteínas:</strong> inclua peixes (fontes de ômega-3), ovos, frango, carnes magras e laticínios dentro de uma dieta balanceada.",
      "<strong>Gorduras insaturadas com atenção às porções:</strong> prefira azeite de oliva, óleos vegetais (canola, soja, milho, girassol, gergelim), nozes e castanhas sem sal (2 a 4 porções/dia no total).",
      "<strong>Temperos naturais e preparo simples:</strong> cozinhe, asse ou grelhe com alho, cebola, ervas frescas e limão."
    ],
    evitarLista: [
      "<strong>Excesso de sal e temperos prontos:</strong> mantenha o sal total abaixo de 5 g/dia (< 2 g de sódio) e modere caldos e molhos industrializados.",
      "<strong>Açúcares livres e bebidas adoçadas:</strong> limite a até 10% das calorias (ideal ≤ 5%), reduzindo refrigerantes, refrescos adoçados, doces e sobremesas.",
      "<strong>Gorduras saturadas, trans e frituras:</strong> prefira cozinhar a fritar, troque manteiga e banha por óleos vegetais e modere óleo de coco e industrializados como biscoitos recheados, sorvetes e margarinas.",
      "<strong>Embutidos e industrializados ricos em sal e gordura:</strong> salsicha, linguiça, presunto e mortadela devem ser reduzidos na rotina.",
      "<strong>Carambola (cautela):</strong> consumir com moderação; se você tem hipertensão, diabetes ou histórico familiar e nunca avaliou a função renal, converse com um profissional antes."
    ],
    dicas: [
      "Olhe para o conjunto da alimentação: variedade entre grupos e porções equilibradas contam mais do que alimentos isolados.",
      "Reduza sal (< 5 g/dia), açúcares livres (≤ 10%, melhor ≤ 5%) e frituras; troque manteiga e banha por óleos vegetais.",
      "Lave vegetais e frutas frescas com água potável (e hipoclorito quando possível); opções cozidas, congeladas ou enlatadas também são válidas.",
      "Se você tem hipertensão, diabetes ou histórico familiar de doença renal, converse com um profissional de saúde."
    ],
    preparo: {
      fervuraNecessaria: false,
      fervuraBadge: "Alimentos seguros e preparo simples",
      fervuraTitulo: "Higienização e métodos de preparo",
      fervuraIntro: "Cuidar da segurança dos alimentos e escolher preparos sem fritura preserva nutrientes e evita excesso de gorduras e sal.",
      fervuraSteps: [
        "Lave vegetais e frutas frescas cuidadosamente com água potável (e hipoclorito de sódio, quando possível).",
        "Prefira cozinhar, assar ou grelhar em vez de fritar, pois a fritura aumenta a quantidade de lipídios.",
        "Vegetais cozidos, congelados ou enlatados também trazem benefícios quando preparados sem excesso de sal ou molhos prontos.",
        "Substitua manteiga e banha por óleos vegetais ricos em gorduras insaturadas (como soja, milho, girassol, canola ou azeite)."
      ],
      temperosTitulo: "Temperos naturais e controle de sal",
      temperosIntro: "Limitar o sódio a menos de 2 g/dia (< 5 g de sal de cozinha) reduz riscos associados ao consumo excessivo.",
      temperosLista: [
        "<strong>Use no dia a dia:</strong> alho, cebola, cheiro-verde, coentro, salsinha, orégano e limão.",
        "<strong>Modere molhos e condimentos prontos:</strong> podem aumentar bastante o teor de sal e açúcares das preparações.",
        "<strong>Sal light ou dietético:</strong> pode ser alternativa ao sal comum para quem tem função renal normal; não use sem liberação médica se tiver doença renal ou tomar certos medicamentos."
      ]
    },
    liquidosPdf: "",
    disclaimerHtml: "<strong>Atenção:</strong> Materiais educativos; não substituem avaliação profissional. Se você tem hipertensão, diabetes ou histórico familiar de doença renal, converse com um profissional de saúde.",
    referenciasHtml: "<strong>Referências:</strong> TORRES, Elizabeth Aparecida Ferraz da Silva; SILVA, Sandra Maria Chemin Seabra da (coord.). <em>Bases científicas da alimentação saudável: diretrizes da OMS</em>. Autoras: Eliana Bistriche Giuntini, Fernanda de Oliveira Martins, Kristy Soraya Coelho e Silvia Cozzolino. São Paulo: ILSI Brasil — International Life Sciences Institute do Brasil, 2025. E-book (Versão 01). Projeto acadêmico — UFPB.",
    fontesResumo: "TORRES, Elizabeth Aparecida Ferraz da Silva; SILVA, Sandra Maria Chemin Seabra da (coord.). Bases científicas da alimentação saudável: diretrizes da OMS. Autoras: Eliana Bistriche Giuntini, Fernanda de Oliveira Martins, Kristy Soraya Coelho e Silvia Cozzolino. São Paulo: ILSI Brasil — International Life Sciences Institute do Brasil, 2025. E-book (Versão 01)."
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
    fontesResumo: "A1–A2, S1–S3, P1–P5, K1–K8, F1–F4, C2, REVISAR.",
    disclaimerHtml: "<strong>Atenção:</strong> Materiais educativos; não substituem avaliação profissional. Necessidades de proteína, potássio, fósforo e líquidos variam conforme estágio da doença renal, modalidade de tratamento, exames laboratoriais e estado nutricional.",
    referenciasHtml: "<strong>Referências científicas:</strong> KDIGO 2024 <em>Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease</em>; Diretriz BRASPEN de Terapia Nutricional no Paciente com Doença Renal (2021); Linhas de Cuidado do Ministério da Saúde (DRC em Adultos — listagem de potássio); Guia REA Fiocruz/OPAS e literatura especializada atual. Projeto acadêmico — Nefrologia / UFPB."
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
    fontesResumo: "A2, S1–S2, P6, K1–K8, F1–F4, L1–L3, C1–C2, REVISAR.",
    disclaimerHtml: "<strong>Atenção:</strong> Materiais educativos; não substituem avaliação profissional. Necessidades de proteína, potássio, fósforo e líquidos variam conforme estágio da doença renal, modalidade de tratamento, exames laboratoriais e estado nutricional.",
    referenciasHtml: "<strong>Referências científicas:</strong> KDIGO 2024 <em>Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease</em>; Diretriz BRASPEN de Terapia Nutricional no Paciente com Doença Renal (2021); Linhas de Cuidado do Ministério da Saúde (DRC em Adultos — listagem de potássio); Guia REA Fiocruz/OPAS e literatura especializada atual. Projeto acadêmico — Nefrologia / UFPB."
  }
};

const EXPLICACOES_PREVENCAO = [
  {
    tag: "Princípios da OMS",
    title: "O que torna uma alimentação saudável?",
    paragraphs: [
      "Segundo as diretrizes da OMS reunidas no material de base, não existe apenas um alimento isolado \"saudável\" ou \"não saudável\", mas sim padrões alimentares saudáveis construídos pelo conjunto dos alimentos, pela adequação das porções e pela frequência de consumo.",
      "Uma dieta saudável atende a quatro princípios: adequada (fornece nutrientes suficientes sem excessos), balanceada (equilíbrio entre energia e fontes de carboidratos, proteínas e gorduras), moderada (limita o que pode prejudicar a saúde) e diversa (varia alimentos dentro e entre grupos), sempre com alimentos seguros."
    ],
    tip: "Busque variedade no prato ao longo da semana, lavando frutas e hortaliças em água potável e combinando alimentos frescos e preparos caseiros."
  },
  {
    tag: "Carboidratos e Fibras",
    title: "Por que priorizar frutas, vegetais, leguminosas e grãos integrais?",
    paragraphs: [
      "A OMS recomenda que a maior parte dos carboidratos venha de cereais integrais, hortaliças, frutas e leguminosas — somando pelo menos 400 g por dia de vegetais e frutas e pelo menos 25 g por dia de fibras presentes naturalmente nos alimentos (não em cápsulas ou suplementos isolados).",
      "Essas fibras contribuem para a saciedade, a saúde intestinal, o controle da glicose após as refeições e do colesterol. Já os açúcares livres (açúcar de mesa, refrigerantes, refrescos e doces) devem ficar em até 10% das calorias diárias — com benefício adicional em 5% ou menos."
    ],
    tip: "Combine cereais integrais e tradicionais sem excluir cereais do dia a dia, e troque bebidas adoçadas por opções sem açúcar adicionado."
  },
  {
    tag: "Sal e Gorduras",
    title: "Como cuidar do sal e escolher melhores gorduras no preparo?",
    paragraphs: [
      "A OMS recomenda limitar o sódio a menos de 2 g por dia (equivalente a menos de 5 g de sal de cozinha), manter os lipídios totais em até 30% das calorias, as gorduras saturadas abaixo de 10% e as gorduras trans abaixo de 1%.",
      "No preparo diário, cozinhar em vez de fritar reduz o aporte de lipídios, e substituir manteiga e banha por óleos vegetais (como soja, milho, girassol, canola ou azeite de oliva), além de consumir peixes, nozes e sementes (com atenção às porções de óleos, nozes e castanhas: 2 a 4 porções/dia no total), favorece gorduras insaturadas protetoras."
    ],
    tip: "Use alho, cebola, ervas frescas e limão para dar sabor com menos sal, e modere molhos prontos, embutidos e industrializados com gordura hidrogenada."
  },
  {
    tag: "Cuidado Individual",
    title: "Quando é preciso orientação profissional específica?",
    paragraphs: [
      "As orientações deste perfil valem para pessoas saudáveis, sem doença renal diagnosticada, e lembram que até alimentos comuns variam conforme o contexto individual (como no caso de intolerância à lactose).",
      "Se você tiver doença renal, converse com seu médico — pois orientações específicas de minerais como potássio, fósforo ou de quantidade de proteína dependem de avaliação clínica e exames. O mesmo vale se você tem hipertensão, diabetes ou histórico familiar de doença renal."
    ],
    tip: "Materiais educativos ajudam nas escolhas do dia a dia, mas não substituem a avaliação individual com médico ou nutricionista."
  }
];

const EXPLICACOES = [
  {
    tag: "Sal e Pressão",
    title: "Por que precisamos controlar o sal e o sódio?",
    paragraphs: [
      "O sal de cozinha e o sódio escondido nos alimentos industrializados fazem o corpo reter mais água e elevam a pressão arterial. Quando a pressão fica alta por muito tempo, os rins precisam trabalhar redobrado e podem se desgastar mais rápido. Por isso, reduzir o sal ajuda a proteger os rins tanto de quem quer se prevenir quanto de quem já tem doença renal.",
      "Para quem faz diálise, o excesso de sal traz mais um desafio no dia a dia: ele dá muita sede, o que dificulta controlar a quantidade de líquidos entre uma sessão e outra. Apenas em situações raras, quando o médico identifica que o rim está perdendo sal em excesso, essa orientação pode ser diferente."
    ],
    tip: "Na cozinha, o segredo é trocar o excesso de sal e os temperos prontos por temperos naturais — como alho, cebola, cheiro-verde, limão e ervas. Aos poucos, o paladar se acostuma e a comida continua muito saborosa."
  },
  {
    tag: "Potássio e Exames",
    title: "Por que o potássio deve ser ajustado com cuidado?",
    paragraphs: [
      "O potássio é um mineral importante para o corpo e está presente em muitas frutas, verduras e legumes que fazem bem à saúde. Quando os rins não conseguem eliminar o excesso como deveriam, o potássio pode se acumular no sangue — mas a comida não é a única causa disso. Os remédios que a pessoa toma, o nível de açúcar no sangue, a hidratação e o quanto os rins ainda funcionam também interferem nesse resultado.",
      "Por isso, não vale sair cortando frutas, verduras e legumes por conta própria sem orientação. Esses alimentos oferecem fibras e nutrientes essenciais, e tirar tudo sem necessidade pode até prejudicar a alimentação. O ajuste do potássio deve sempre acompanhar os exames de sangue e a orientação do médico ou do nutricionista."
    ],
    tip: "Se os exames mostrarem que é preciso reduzir o potássio, comece evitando alimentos ultraprocessados (que costumam levar aditivos com potássio) e o sal light, que substitui parte do sal comum por potássio. E, quando orientado, ferver legumes e descartar a água ajuda a diminuir o potássio do prato."
  },
  {
    tag: "Proteína e Nutrição",
    title: "Por que a quantidade de proteína muda com ou sem diálise?",
    paragraphs: [
      "As proteínas — presentes em alimentos como carnes, ovos, frango, peixe e feijão — são fundamentais para manter a força, os músculos e o corpo bem nutrido. Quando a pessoa tem doença renal e não faz diálise, comer proteína em excesso faz os rins trabalharem demais para filtrar os resíduos. Por isso, nessa fase costuma-se moderar as porções, sem exagerar, mas também sem cortar demais para não enfraquecer o organismo.",
      "Já quando a pessoa começa a fazer diálise, a situação se inverte: durante o tratamento, parte das proteínas acaba sendo perdida. Por isso, quem faz diálise precisa caprichar um pouco mais nas proteínas todos os dias — especialmente idosos, que precisam ainda mais de cuidado para não perder massa muscular. Em momentos de fraqueza, doença aguda ou no caso de crianças com doença renal, também não se faz restrição de proteína."
    ],
    tip: "Cada fase pede um equilíbrio diferente. O ideal é nunca fazer dietas radicais por conta própria e combinar a quantidade certa de proteínas com o nutricionista que acompanha o seu tratamento."
  },
  {
    tag: "Fósforo e Aditivos",
    title: "Qual a diferença entre o fósforo natural e o dos alimentos industrializados?",
    paragraphs: [
      "Nem todo fósforo que comemos age da mesma forma no corpo. O fósforo natural, encontrado em alimentos de origem vegetal como feijão, lentilha e sementes, é aproveitado só em parte pelo intestino. Já o fósforo artificial — adicionado pela indústria em embutidos, refrigerantes, comidas congeladas e temperos prontos para conservar e dar sabor — é absorvido quase por completo e sobe muito mais rápido no sangue.",
      "Por causa disso, antes de restringir alimentos saudáveis, o cuidado principal é cortar os industrializados cheios de aditivos. A redução mais rigorosa de fósforo só costuma ser indicada quando os exames de sangue mostram que ele continua alto de forma persistente, avaliado junto com outros exames dos ossos e do cálcio."
    ],
    tip: "Para quem faz diálise, boas escolhas do dia a dia são a clara de ovo e as carnes magras, que entregam bastante proteína sem carregar tanto fósforo. Também vale evitar excesso de queijos e laticínios e nunca usar suplementos de vitaminas ou minerais sem prescrição médica."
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
const resumoTag = document.getElementById("resumoTag");
const resumoTitle = document.getElementById("resumoTitle");
const profileSummary = document.getElementById("profileSummary");
const resumoCaveat = document.getElementById("resumoCaveat");
const prevencaoNotice = document.getElementById("prevencaoNotice");
const metaCardsGrid = document.getElementById("metaCardsGrid");
const tipsList = document.getElementById("tipsList");
const comerEvitarIntro = document.getElementById("comerEvitarIntro");
const comerContainer = document.getElementById("comerContainer");
const evitarContainer = document.getElementById("evitarContainer");
const sugestaoDiaIntro = document.getElementById("sugestaoDiaIntro");
const mealTabs = document.getElementById("mealTabs");
const mealPanel = document.getElementById("mealPanel");
const alimentosIntro = document.getElementById("alimentosIntro");
const foodsContainer = document.getElementById("foodsContainer");
const foodsCount = document.getElementById("foodsCount");
const foodsLegend = document.getElementById("foodsLegend");
const foodSearch = document.getElementById("foodSearch");
const groupDropdown = document.getElementById("groupDropdown");
const groupFilterBtn = document.getElementById("groupFilterBtn");
const groupFilterLabel = document.getElementById("groupFilterLabel");
const groupFilterMenu = document.getElementById("groupFilterMenu");
const preparoTitle = document.getElementById("preparoTitle");
const preparoIntro = document.getElementById("preparoIntro");
const preparoContainer = document.getElementById("preparoContainer");
const entenderIntro = document.getElementById("entenderIntro");
const qaList = document.getElementById("qaList");
const downloadProfileName = document.getElementById("downloadProfileName");
const staticPdfLink = document.getElementById("staticPdfLink");
const footerDisclaimer = document.getElementById("footerDisclaimer");
const footerReferences = document.getElementById("footerReferences");
const pdfSheet = document.getElementById("pdfSheet");

function populateGroupFilter() {
  const options = [
    { value: "all", icon: "🍽️", label: "Todos os grupos" },
    ...Object.keys(GROUP_ICONS).map((group) => ({
      value: group,
      icon: GROUP_ICONS[group] || "🍽️",
      label: group
    }))
  ];

  groupFilterMenu.innerHTML = options
    .map(
      (opt) => `
      <button
        type="button"
        class="group-option"
        role="option"
        data-group-value="${opt.value}"
        aria-selected="false"
      >
        <span class="group-option-main">
          <span class="group-select-icon" aria-hidden="true">${opt.icon}</span>
          <span>${opt.label}</span>
        </span>
        <span class="group-option-check" aria-hidden="true">✓</span>
      </button>
    `
    )
    .join("");

  updateGroupFilterUI();
}

function setGroupDropdownOpen(open) {
  groupFilterMenu.hidden = !open;
  groupFilterBtn.setAttribute("aria-expanded", String(open));
}

function updateGroupFilterUI() {
  const isAll = currentGroup === "all";
  const icon = isAll ? "🍽️" : GROUP_ICONS[currentGroup] || "🍽️";
  const label = isAll ? "Todos os grupos" : currentGroup;

  groupFilterLabel.innerHTML = `
    <span class="group-select-icon" aria-hidden="true">${icon}</span>
    <span>${label}</span>
  `;

  groupFilterMenu.querySelectorAll(".group-option").forEach((opt) => {
    const isSelected = opt.dataset.groupValue === currentGroup;
    opt.classList.toggle("active", isSelected);
    opt.setAttribute("aria-selected", String(isSelected));
  });
}

function selectFoodGroup(value) {
  currentGroup = value || "all";
  updateGroupFilterUI();
  setGroupDropdownOpen(false);
  renderFoods();
}

function renderQaList(profileKey = currentProfile) {
  const list = profileKey === "prevencao" ? EXPLICACOES_PREVENCAO : EXPLICACOES;
  qaList.innerHTML = list.map((item) => {
    const paragraphsHtml = (item.paragraphs || [item.text])
      .filter(Boolean)
      .map((p) => `<p>${p}</p>`)
      .join("");

    return `
      <details class="qa-item">
        <summary class="qa-summary">
          <span class="qa-summary-main">
            <span class="qa-tag">${item.tag}</span>
            <span class="qa-title">${item.title}</span>
          </span>
          <span class="chevron" aria-hidden="true"></span>
        </summary>
        <div class="qa-body">
          ${paragraphsHtml}
          <p class="qa-tip">${item.tip}</p>
        </div>
      </details>
    `;
  }).join("");
}

function renderComerEvitar(profileKey) {
  const profileObj = PERFIS[profileKey];
  if (profileObj && Array.isArray(profileObj.comerLista) && Array.isArray(profileObj.evitarLista)) {
    comerContainer.innerHTML = `
      <ul class="clean-list">
        ${profileObj.comerLista.map((line) => `<li>${line}</li>`).join("")}
      </ul>
    `;
    evitarContainer.innerHTML = `
      <ul class="clean-list">
        ${profileObj.evitarLista.map((line) => `<li>${line}</li>`).join("")}
      </ul>
    `;
    return;
  }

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
    .map(({ group, items }) => {
      const icon = GROUP_ICONS[group] || "🍽️";
      return `
      <details class="food-group"${expandAllGroups ? " open" : ""}>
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

  const legendText =
    profileKey === "prevencao"
      ? "Legenda: ✓ Habitual | ⚠ Moderar. Sugestões ilustrativas, sem quantidades — ajuste porções às suas necessidades e preferências."
      : "Legenda: ✓ Habitual | ♨ Fervura (se indicado) | ⚠ Moderar conforme exames. Sugestões ilustrativas, sem quantidades — definir porções com nutricionista.";

  return `
    <div class="pdf-menus-section">
      <h2>Cardápios prontos — ${PERFIS[profileKey].nome}</h2>
      <p class="pdf-menus-legend">${legendText}</p>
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
  const prep = p.preparo;
  const isPrevencao = profileKey === "prevencao";

  let comerHtml = "";
  let evitarHtml = "";
  if (Array.isArray(p.comerLista) && Array.isArray(p.evitarLista)) {
    comerHtml = `<ul>${p.comerLista.map((item) => `<li>${item}</li>`).join("")}</ul>`;
    evitarHtml = `<ul>${p.evitarLista.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  } else {
    const { comerLines, fervuraLines, evitarLines, moderarLines } = buildStatusLists(profileKey);
    comerHtml = `
      <ul>${comerLines.map((item) => `<li>${item}</li>`).join("")}</ul>
      ${
        fervuraLines.length
          ? `<p style="margin-top:4px;font-weight:700;">♨ Com fervura (se indicado):</p><ul>${fervuraLines.map((item) => `<li>${item}</li>`).join("")}</ul>`
          : ""
      }
    `;
    evitarHtml = `
      <ul>${evitarLines.map((item) => `<li>${item}</li>`).join("")}</ul>
      ${
        moderarLines.length
          ? `<p style="margin-top:4px;font-weight:700;">⚠ Moderar:</p><ul>${moderarLines.map((item) => `<li>${item}</li>`).join("")}</ul>`
          : ""
      }
    `;
  }

  const prepSummaryText = prep.fervuraNecessaria
    ? `<ol>${prep.fervuraSteps.map((s) => `<li>${s}</li>`).join("")}</ol>`
    : `<ol>${prep.fervuraSteps.map((s) => `<li>${s}</li>`).join("")}</ol><p style="margin-top:4px;"><strong>${prep.temperosTitulo}:</strong></p><ul>${prep.temperosLista.map((s) => `<li>${s}</li>`).join("")}</ul>`;

  const kickerText = isPrevencao
    ? `${p.rotuloConteudo} • ${p.nome}`
    : `Alimentação e Saúde Renal • Guia Individualizado (${p.nome})`;

  const headerLines = isPrevencao
    ? `
      ${p.avisoFixo ? `<p class="pdf-aviso-geral"><strong>Nota:</strong> ${p.avisoFixo}</p>` : ""}
      <p><strong>${p.rotuloConteudo}:</strong> ${p.meta}</p>
      <p><strong>Princípios e hábitos:</strong> ${p.habitosPdf}</p>
    `
    : `
      ${p.avisoFixo ? `<p class="pdf-aviso-geral"><strong>Nota:</strong> ${p.avisoFixo}</p>` : ""}
      <p><strong>Metas de referência (individualizar com equipe):</strong> ${p.meta}</p>
      <p><strong>Líquidos:</strong> ${p.liquidosPdf}</p>
    `;

  const notesTitle = isPrevencao
    ? "Anotações pessoais / consulta (hábitos, metas ou orientações profissionais):"
    : "Anotações da equipe de saúde / paciente (exames, metas individualizadas, líquidos ou porções):";

  const sourcesLine = isPrevencao
    ? `<p class="pdf-sources-note">${p.referenciasHtml}</p><p class="pdf-sources-note">Materiais educativos; não substituem avaliação profissional.</p>`
    : `<p class="pdf-sources-note"><strong>Fontes:</strong> ${p.fontesResumo}</p>`;

  pdfSheet.innerHTML = `
    <div class="pdf-header-box">
      <p class="pdf-kicker">${kickerText}</p>
      <h1>Perfil: ${p.nome}</h1>
      ${headerLines}
    </div>

    <div class="pdf-cols-2">
      <div class="pdf-panel">
        <h2>✓ O que comer no dia a dia</h2>
        ${comerHtml}
      </div>
      <div class="pdf-panel">
        <h2 class="pdf-heading-avoid">✕ O que evitar ou moderar</h2>
        ${evitarHtml}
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
      <strong>${notesTitle}</strong>
      <div class="pdf-line"></div>
      <div class="pdf-line"></div>
      <div class="pdf-line"></div>
      ${sourcesLine}
    </div>
  `;
}

function applyProfile(key) {
  const safeKey = PERFIS[key] ? key : "prevencao";
  currentProfile = safeKey;
  safeSetStorage("renal_profile", safeKey);

  document.documentElement.dataset.theme = safeKey;
  const p = PERFIS[safeKey];
  const isPrevencao = safeKey === "prevencao";
  document.title = isPrevencao
    ? `${p.rotuloConteudo} — ${p.nome}`
    : `Alimentação e Saúde Renal — ${p.nome}`;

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
  resumoTag.textContent = p.resumoTag || "Resumo do seu perfil";
  resumoTitle.textContent = p.nome;
  profileSummary.textContent = p.resumo;
  resumoCaveat.textContent = p.resumoCaveat || "Metas gerais — ajuste sempre conforme exames e orientação profissional.";
  comerEvitarIntro.textContent = p.comerEvitarIntro || "Orientações para o seu perfil com itens acessíveis — adapte sempre conforme exames e orientação profissional.";
  sugestaoDiaIntro.textContent = p.sugestaoDiaIntro || "Toque em cada refeição para ver combinações práticas — quantidades dependem de exames e orientação profissional.";
  alimentosIntro.textContent = p.alimentosIntro || "Busque ou filtre pela orientação para o perfil ativo — ajustes individuais dependem de exames e orientação profissional.";
  preparoTitle.textContent = p.preparoTitle || "Técnica da água fervente e temperos";
  preparoIntro.textContent = isPrevencao
    ? "Cuidados de higiene e preparo simples para o dia a dia."
    : "Cuidados na cozinha adaptados ao perfil escolhido.";
  entenderIntro.textContent = p.entenderIntro || "Toque em cada pergunta para entender como sódio, potássio, proteína e fósforo atuam nos rins.";
  footerDisclaimer.innerHTML = p.disclaimerHtml;
  footerReferences.innerHTML = p.referenciasHtml;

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

  foodsLegend.hidden = isPrevencao;

  renderComerEvitar(safeKey);
  renderMealTabs();
  renderPreparo(p);
  renderFoods();
  renderQaList(safeKey);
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
    if (!groupFilterMenu.hidden) {
      setGroupDropdownOpen(false);
      groupFilterBtn.focus();
    } else if (!profileSwitcherMenu.hidden) {
      setSwitcherOpen(false);
      profileSwitcherBtn.focus();
    } else if (topbarMenu.classList.contains("open")) {
      setMobileMenuOpen(false);
      menuToggleBtn.focus();
    }
  }
});

document.addEventListener("click", (e) => {
  if (!groupFilterMenu.hidden && !e.target.closest("#groupDropdown")) {
    setGroupDropdownOpen(false);
  }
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

groupFilterBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const nextOpen = groupFilterMenu.hidden;
  setGroupDropdownOpen(nextOpen);
  if (nextOpen) {
    const activeOpt = groupFilterMenu.querySelector(".group-option.active");
    if (activeOpt) activeOpt.focus();
  }
});

groupFilterMenu.addEventListener("click", (e) => {
  const opt = e.target.closest(".group-option");
  if (!opt) return;
  selectFoodGroup(opt.dataset.groupValue);
  groupFilterBtn.focus();
});

groupDropdown.addEventListener("keydown", (e) => {
  const options = Array.from(groupFilterMenu.querySelectorAll(".group-option"));
  if (!options.length) return;

  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (groupFilterMenu.hidden) {
      setGroupDropdownOpen(true);
      const activeIdx = Math.max(0, options.findIndex((o) => o.classList.contains("active")));
      options[activeIdx].focus();
      return;
    }
    const currentIdx = options.indexOf(document.activeElement);
    const step = e.key === "ArrowDown" ? 1 : -1;
    const nextIdx = currentIdx === -1 ? 0 : (currentIdx + step + options.length) % options.length;
    options[nextIdx].focus();
  } else if (e.key === "Home" && !groupFilterMenu.hidden) {
    e.preventDefault();
    options[0].focus();
  } else if (e.key === "End" && !groupFilterMenu.hidden) {
    e.preventDefault();
    options[options.length - 1].focus();
  }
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
applyProfile(currentProfile);
auditProfiles();
