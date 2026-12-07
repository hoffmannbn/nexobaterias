const WHATSAPP_NUMBER = "5548992171836";

function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Consulta direta pelos cards do catálogo
document.querySelectorAll(".js-consult-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const model = btn.getAttribute("data-model") || "Bateria Pioneiro";
    const line = btn.getAttribute("data-line") || "Linha Institucional";
    const msg = `Olá! Vi no site institucional a ${model} (${line}) da Pioneiro e gostaria de consultar disponibilidade, garantia e condições.`;
    window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
  });
});

// Simulador de bateria ideal
const vehicleTypeEl = document.getElementById("vehicleType");
const batteryProfileEl = document.getElementById("batteryProfile");
const vehicleModelEl = document.getElementById("vehicleModel");
const hasStartStopEl = document.getElementById("hasStartStop");

const recTitleEl = document.getElementById("recTitle");
const recDescEl = document.getElementById("recDesc");
const recAmpEl = document.getElementById("recAmp");
const recTechEl = document.getElementById("recTech");
const recServiceEl = document.getElementById("recService");
const recWhatsAppBtn = document.getElementById("recWhatsAppBtn");

const recommendations = {
  carro: {
    leve: {
      title: "Pioneiro 45Ah / 50Ah Selada",
      desc: "Indicada para compactos e hatches urbanos com demanda elétrica padrão.",
      amp: "45Ah a 50Ah (12V)",
      tech: "Chumbo-ácido selada livre de manutenção",
      service: "Teste de alternador + instalação no local"
    },
    medio: {
      title: "Pioneiro 60Ah Selada Alta Performance",
      desc: "Ideal para sedãs médios, SUVs compactos e veículos com multimídia, alarme e ar-condicionado.",
      amp: "60Ah (12V)",
      tech: "Grade laminada com alta reserva de partida",
      service: "Teste de alternador + instalação no local"
    },
    pesado: {
      title: "Pioneiro 70Ah / 75Ah / Start-Stop",
      desc: "Projetada para SUVs maiores, picapes leves e carros com maior carga eletrônica.",
      amp: "70Ah a 75Ah (12V)",
      tech: "Alta corrente de partida (CCA) / EFB ou AGM",
      service: "Diagnóstico elétrico completo + instalação"
    }
  },
  moto: {
    leve: {
      title: "Pioneiro Moto 5Ah / 6Ah Selada",
      desc: "Indicada para motos urbanas de baixa cilindrada com partida elétrica e uso diário.",
      amp: "5Ah a 6Ah (12V)",
      tech: "VRLA / Selada resistente a vibrações",
      service: "Conferência de carga e instalação rápida"
    },
    medio: {
      title: "Pioneiro Moto 7Ah / 9Ah Selada",
      desc: "Recomendada para motocicletas de média cilindrada e trajetos mistos.",
      amp: "7Ah a 9Ah (12V)",
      tech: "Selada de alta durabilidade",
      service: "Conferência de carga e instalação rápida"
    },
    pesado: {
      title: "Pioneiro Moto Alta Capacidade (12Ah+)",
      desc: "Para motos de maior porte com acessórios elétricos adicionais.",
      amp: "12Ah ou superior (12V)",
      tech: "Alta estabilidade de descarga",
      service: "Teste de sistema de carga e instalação"
    }
  },
  pesado: {
    leve: {
      title: "Pioneiro Pesada 100Ah",
      desc: "Indicada para utilitários de carga, vans e caminhões leves.",
      amp: "100Ah (12V)",
      tech: "Construção reforçada contra trepidação",
      service: "Atendimento para frota e entrega agendada"
    },
    medio: {
      title: "Pioneiro Pesada 150Ah",
      desc: "Projetada para caminhões médios e operações rodoviárias contínuas.",
      amp: "150Ah (12V)",
      tech: "Alta resistência a ciclos de carga e descarga",
      service: "Atendimento corporativo e pronta entrega"
    },
    pesado: {
      title: "Pioneiro Pesada 180Ah / 200Ah",
      desc: "Indicada para caminhões extrapesados, ônibus e máquinas de alta exigência.",
      amp: "180Ah a 200Ah (12V)",
      tech: "Máxima robustez para linha pesada",
      service: "Suporte técnico para frotas e empresas"
    }
  },
  estacionaria: {
    leve: {
      title: "Pioneiro Estacionária / Ciclo Profundo",
      desc: "Indicada para nobreaks, alarmes, centrais de monitoramento e backups leves.",
      amp: "Conforme autonomia do sistema (12V)",
      tech: "Ciclo profundo / Estacionária",
      service: "Consultoria técnica por WhatsApp"
    },
    medio: {
      title: "Pioneiro Estacionária / Náutica Média",
      desc: "Ideal para sistemas solares de pequeno porte, embarcações leves e telecomunicações.",
      amp: "Conforme projeto elétrico (12V)",
      tech: "Estável para descargas graduais",
      service: "Orientação técnica para instalação"
    },
    pesado: {
      title: "Pioneiro Banco de Baterias / Alta Capacidade",
      desc: "Para aplicações estacionárias ou náuticas de maior autonomia.",
      amp: "Dimensionamento sob consulta",
      tech: "Alta durabilidade em regime estacionário",
      service: "Atendimento especializado"
    }
  }
};

function updateSimulator() {
  if (!vehicleTypeEl || !batteryProfileEl) return;

  const type = vehicleTypeEl.value;
  const profile = batteryProfileEl.value;
  const modelText = (vehicleModelEl?.value || "").trim();
  const startStop = hasStartStopEl?.value || "nao";

  const base = recommendations[type]?.[profile] || recommendations.carro.medio;
  let finalTitle = base.title;
  let finalTech = base.tech;

  if (type === "carro" && startStop === "sim") {
    finalTitle = "Pioneiro Start-Stop (EFB / AGM)";
    finalTech = "Tecnologia específica para veículos com sistema Start-Stop";
  }

  if (recTitleEl) recTitleEl.textContent = finalTitle;
  if (recDescEl) recDescEl.textContent = base.desc;
  if (recAmpEl) recAmpEl.textContent = base.amp;
  if (recTechEl) recTechEl.textContent = finalTech;
  if (recServiceEl) recServiceEl.textContent = base.service;

  const vehicleLabelMap = {
    carro: "Carro / SUV / Utilitário",
    moto: "Motocicleta",
    pesado: "Caminhão / Ônibus / Frota",
    estacionaria: "Estacionária / Náutica"
  };

  const summaryMsg = [
    "Olá! Usei o simulador do site institucional e gostaria de confirmar a bateria ideal:",
    `• Categoria: ${vehicleLabelMap[type] || type}`,
    `• Veículo/Modelo: ${modelText || "Não informado"}`,
    `• Start-Stop: ${startStop === "sim" ? "Sim" : "Não / Não sei"}`,
    `• Sugestão inicial: ${finalTitle} (${base.amp})`
  ].join("\n");

  if (recWhatsAppBtn) {
    recWhatsAppBtn.href = buildWhatsAppLink(summaryMsg);
  }
}

[vehicleTypeEl, batteryProfileEl, vehicleModelEl, hasStartStopEl].forEach((el) => {
  if (el) {
    el.addEventListener("input", updateSimulator);
    el.addEventListener("change", updateSimulator);
  }
});

updateSimulator();

// Acordeão FAQ
document.querySelectorAll(".faq-question").forEach((questionBtn) => {
  questionBtn.addEventListener("click", () => {
    const item = questionBtn.closest(".faq-item");
    if (!item) return;

    const isOpen = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("active");
      const icon = other.querySelector(".faq-icon");
      if (icon) icon.textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("active");
      const icon = item.querySelector(".faq-icon");
      if (icon) icon.textContent = "−";
    }
  });
});

// Ano automático no rodapé
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}