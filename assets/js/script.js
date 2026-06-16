// Helper to map data pipeline step names to visual emojis
function getStepEmoji(stepName) {
    const name = stepName.toLowerCase();
    if (name.includes("sap") || name.includes("erp") || name.includes("excel") || name.includes("wms") || name.includes("crm")) return "📥";
    if (name.includes("bigquery") || name.includes("banco") || name.includes("db") || name.includes("data warehouse")) return "🛢️";
    if (name.includes("sql") || name.includes("view") || name.includes("etl") || name.includes("sams_pss")) return "⚙️";
    if (name.includes("tableau") || name.includes("looker") || name.includes("dashboard") || name.includes("painel") || name.includes("maps")) return "📊";
    if (name.includes("decisão") || name.includes("ação") || name.includes("impacto") || name.includes("comercial") || name.includes("otimização") || name.includes("redução") || name.includes("auditoria") || name.includes("abastecimento") || name.includes("margem") || name.includes("giro") || name.includes("planejamento")) return "🎯";
    return "🔹";
}

// Portfolio Data (ONLY projects published by mariana_franca_1@carrefour.com)
const portfolioData = {
    "ritmo_sams": {
        title: "Ritmo Sam's",
        category: "comercial",
        categoryLabel: "Comercial & Vendas",
        views: "23.282",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A diretoria comercial e os gerentes de compras precisavam acompanhar as vendas diárias, metas e margens de lucro de forma consolidada e ágil para reagir a desvios no faturamento diário.",
        challenge: "Unificar visões complexas de Ritmo Comercial, histórico de vendas do mês atual e projeções de faturamento. Necessidade de calcular comparações Like-for-Like (LFL) considerando abertura de novos clubes sem comprometer a performance de processamento.",
        solution: "Estruturação do painel no Tableau em abas de Story Points ('Ritmo', 'Diário', 'Ritmo Mensal'). Uso avançado de parâmetros de data dinâmicos e expressões LOD para isolar vendas LFL por regional. Modelagem prévia de tabelas agregadas no BigQuery com cargas automáticas.",
        impact: "Visibilidade integrada em tempo real de vendas e metas para compradores de 40+ clubes Sam's Club, acelerando decisões de abastecimento, ajuste de preços e aumentando a eficiência operacional das reuniões de comitê comercial.",
        tech: ["Tableau Desktop", "Tableau Cloud", "Google BigQuery", "SQL", "LOD Expressions", "LFL Analysis"],
        pipelineSteps: ["SAP ERP", "BigQuery", "SQL Views", "Tableau", "Decisões de Faturamento"]
    },
    "quebras": {
        title: "Quebra Total",
        category: "perdas",
        categoryLabel: "Prevenção de Perdas",
        views: "3.615",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A área de Prevenção de Perdas do Sam's Club necessitava de um controle analítico rigoroso sobre as quebras físicas de estoque, vencimento de produtos e descartes operacionais para conter vazamentos de margem.",
        challenge: "Centralizar dados brutos de inventário, relatórios de descarte manuais e baixas fiscais originárias de múltiplos sistemas do SAP e do Centro de Distribuição, agrupando-os por motivo e criticidade por departamento.",
        solution: "Criação de um dashboard Tableau estruturado em árvore analítica de Pareto. Implementação de filtros por motivos fiscais e operacionais. Modelagem lógica de tabelas dimensionais no BigQuery com atualizações diárias incrementais.",
        impact: "Visibilidade instantânea sobre o percentual de quebras sobre a venda líquida por loja. Permitiu aos gerentes focarem ações de auditoria nos setores mais críticos (ex: perecíveis e linha fria), reduzindo perdas e blindando a margem operacional.",
        tech: ["Tableau", "Google BigQuery", "SQL", "Análise de Pareto", "SAP Data"],
        pipelineSteps: ["SAP / WMS", "BigQuery", "SQL ETL", "Tableau", "Auditoria de Quebras"]
    },
    "gerencial_televendas": {
        title: "Televendas Sam's",
        category: "comercial",
        categoryLabel: "Comercial & Vendas",
        views: "1.909",
        updated: "Diário",
        source: "Google BigQuery",
        context: "O canal de vendas corporativo B2B (Televendas) do Sam's Club não possuía uma visão consolidada de performance individual dos assessores comerciais e andamento dos pedidos de grandes contas.",
        challenge: "Medir a produtividade dos assessores com base no funil de vendas (pedidos orçados, gerados, aprovados e faturados) de forma automatizada, evitando planilhas Excel lentas e dispersas.",
        solution: "Desenvolvimento de um dashboard tático gerencial no Tableau, conectado a views consolidadas no BigQuery. Integração de metas mensais por carteira de clientes com cálculo dinâmico de ticket médio e margem em tempo real.",
        impact: "Otimização do pipeline de televendas e eliminação de 100% do tempo gasto em relatórios manuais diários pelos assessores, permitindo um acompanhamento ágil de comissionamento e metas de faturamento pela gerência.",
        tech: ["Tableau", "Google BigQuery", "SQL", "B2B Sales Funnel", "CRM Metrics"],
        pipelineSteps: ["CRM / B2B", "BigQuery", "SQL Views", "Tableau", "Metas de Assessores"]
    },
    "arvore_perdas": {
        title: "Árvore de Perdas",
        category: "perdas",
        categoryLabel: "Prevenção de Perdas",
        views: "1.638",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A controladoria e a diretoria financeira do Grupo Carrefour Brasil necessitavam de uma ferramenta visual multinível para entender exatamente quais fatores (descarte, furtos, divergência de inventário) impactavam o resultado financeiro.",
        challenge: "Apresentar a decomposição hierárquica das perdas de forma simples e intuitiva, permitindo drill-down interativo desde o nível nacional até o subgrupo de produtos em cada loja específica.",
        solution: "Implementação de uma Árvore de Perdas visual utilizando gráficos de cascata (Waterfall charts) e conexões relacionais dinâmicas. Agrupamento de dados de perdas operacionais e fiscais no BigQuery.",
        impact: "Visibilidade transparente e imediata sobre o impacto das perdas na margem bruta, permitindo a identificação de anomalias operacionais e otimização das políticas de compras e precificação por categoria de produto.",
        tech: ["Tableau", "BigQuery", "SQL", "Waterfall Charts", "Decomposição Financeira"],
        pipelineSteps: ["SAP Fatores", "BigQuery", "SQL Cascata", "Tableau", "Foco em Margem"]
    },
    "estoque_cd": {
        title: "Estoque CD",
        category: "logistica",
        categoryLabel: "Logística & Abastecimento",
        views: "1.425",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A diretoria de logística e abastecimento do Carrefour precisava gerenciar a volumetria de estoque armazenada em múltiplos Centros de Distribuição (CD) e monitorar a ocupação física das instalações.",
        challenge: "Controlar e prever o aging (idade de estoque) de produtos sem giro (parados há mais de 30, 60 ou 90 dias) para evitar obsolescência e perdas financeiras por validade.",
        solution: "Dashboard tático de logística no Tableau apresentando KPIs de dias de venda (Days on Hand), aging do estoque por lote de produto e taxa de ocupação das docas. ETL e higienização de dados WMS modelados no BigQuery.",
        impact: "Melhoria na tomada de decisão sobre remanejamento e liquidação de estoque parado, prevenindo rupturas em lojas físicas e reduzindo custos com armazenamento excessivo em CDs.",
        tech: ["Tableau", "BigQuery", "SQL", "WMS Systems", "Supply Chain Analytics"],
        pipelineSteps: ["WMS CD", "BigQuery", "SQL Aging", "Tableau", "Giro de Estoque"]
    },
    "carteira_pedidos": {
        title: "Carteira Geral de Pedidos",
        category: "logistica",
        categoryLabel: "Logística & Abastecimento",
        views: "1.023",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A mesa comercial e a equipe de logística precisavam rastrear o fluxo de entrega de pedidos de compra feitos aos fornecedores, medindo atrasos e falhas no abastecimento de lojas.",
        challenge: "Acompanhar em tempo real se os pedidos emitidos foram faturados pelo fornecedor, agendados e entregues nos CDs dentro do prazo estipulado (indicador OTIF - On Time In Full).",
        solution: "Modelagem lógica no BigQuery unindo dados de pedidos de compra, faturamento de Notas Fiscais e agendamento logístico. Desenvolvimento de um dashboard operacional no Tableau com alertas visuais de atrasos iminentes.",
        impact: "Redução da ruptura de produtos nas gôndolas através da detecção precoce de atrasos de fornecedores e controle detalhado do lead time logístico da cadeia de suprimentos.",
        tech: ["Tableau", "BigQuery", "SQL", "KPI OTIF", "Lead Time Analysis"],
        pipelineSteps: ["Fornecedores", "BigQuery", "SQL OTIF", "Tableau", "Abastecimento Lojas"]
    },
    "mapeamento_calor": {
        title: "Mapeamento de Calor",
        category: "comercial",
        categoryLabel: "Comercial & Vendas",
        views: "810",
        updated: "Diário",
        source: "Google BigQuery",
        context: "A diretoria de expansão e o comitê comercial precisavam de uma visão geográfica intuitiva sobre a distribuição espacial das vendas e rentabilidade por estado e microrregião.",
        challenge: "Apresentar dados volumosos de faturamento e margem Like-for-Like em mapas sem sobrecarregar a memória do navegador ou dificultar a identificação de áreas pouco exploradas.",
        solution: "Uso de Tableau Maps alimentado por consultas espaciais consolidadas no BigQuery. Integração de gráficos de ranking dinâmicos (bump charts) e dispersão de margem percentual com mapas interativos.",
        impact: "Decisões estratégicas de expansão física de lojas e campanhas de marketing regionalizadas guiadas por dados geográficos consolidados, resultando em um direcionamento preciso de novos investimentos comerciais.",
        tech: ["Tableau Maps", "BigQuery", "SQL", "Geomarketing", "Bump Charts"],
        pipelineSteps: ["Dados Regionais", "BigQuery", "SQL Espacial", "Tableau Maps", "Expansão Comercial"]
    },
    "painel_agendamento": {
        title: "Painel de Agendamento",
        category: "logistica",
        categoryLabel: "Logística & Abastecimento",
        views: "684",
        updated: "Diário",
        source: "BigQuery / Logística",
        context: "Os Centros de Distribuição sofriam com filas constantes de caminhões e gargalos logísticos devido à falta de coordenação no horário de chegada de fornecedores para descarga.",
        challenge: "Monitorar e otimizar a grade diária de agendamento de docas em tempo real, visualizando horários livres, atrasos e fornecedores faltantes (No-Show).",
        solution: "Dashboard logístico operacional no Tableau exibindo cronogramas diários de docas estilo gráfico de Gantt. Cruzamento de dados de agendamento e faturamento no BigQuery.",
        impact: "Otimização do tempo de descarga de veículos de fornecedores e melhor planejamento de alocação de equipes internas do CD para recebimento físico de mercadorias.",
        tech: ["Tableau", "BigQuery", "SQL", "Gráficos de Gantt", "Logistics Planning"],
        pipelineSteps: ["Agendamentos", "BigQuery", "SQL Gantt", "Tableau", "Planejamento CD"]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Spotlight/tilt dynamic effect on hover
    const cards = document.querySelectorAll(".project-card");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--x", `${x}px`);
            card.style.setProperty("--y", `${y}px`);
        });
    });

    // Gallery Filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove("active"));
            // Add active class to clicked button
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                
                if (filterValue === "all" || cardCategory === filterValue) {
                    card.style.display = "flex";
                    card.style.animation = "none";
                    setTimeout(() => {
                        card.style.animation = "fadeInUp 0.4s ease forwards";
                    }, 10);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // Modal Control
    const modal = document.getElementById("projectModal");
    const closeModalBtn = document.querySelector(".close-modal-btn");
    
    // Open Modal
    const tabSelector = document.getElementById("modalTabSelector");
    const tabButtons = document.querySelectorAll(".modal-tab-btn");

    // Add click listeners to tab buttons
    tabButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); // prevent modal from closing
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetTab = btn.getAttribute("data-tab");
            document.getElementById("modalImg").src = `assets/images/${targetTab}.jpg`;
        });
    });

    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const projectId = card.getAttribute("data-id");
            const project = portfolioData[projectId];
            
            if (project) {
                // Handle tab selector visibility
                if (projectId === "ritmo_sams") {
                    tabSelector.style.display = "flex";
                    // Reset to default active tab
                    tabButtons.forEach(btn => {
                        if (btn.getAttribute("data-tab") === "ritmo_sams") {
                            btn.classList.add("active");
                        } else {
                            btn.classList.remove("active");
                        }
                    });
                } else {
                    tabSelector.style.display = "none";
                }

                // Populate Modal Elements
                document.getElementById("modalImg").src = `assets/images/${projectId}.jpg`;
                document.getElementById("modalImg").alt = `Censored preview of ${project.title}`;
                document.getElementById("modalCategory").textContent = project.categoryLabel;
                document.getElementById("modalTitle").textContent = project.title;
                document.getElementById("modalViews").textContent = project.views;
                document.getElementById("modalUpdated").textContent = project.updated;
                document.getElementById("modalSource").textContent = project.source;
                
                // Populate Case Study Sections
                document.getElementById("modalContext").textContent = project.context;
                document.getElementById("modalChallenge").textContent = project.challenge;
                document.getElementById("modalSolution").textContent = project.solution;
                document.getElementById("modalImpact").textContent = project.impact;
                
                // Populate Pipeline Stepper
                const stepperContainer = document.getElementById("modalPipelineStepper");
                stepperContainer.innerHTML = "";
                if (project.pipelineSteps && project.pipelineSteps.length > 0) {
                    project.pipelineSteps.forEach((step, idx) => {
                        const stepDiv = document.createElement("div");
                        stepDiv.className = "stepper-step";
                        
                        const iconDiv = document.createElement("div");
                        iconDiv.className = "step-icon";
                        iconDiv.textContent = getStepEmoji(step);
                        
                        const labelSpan = document.createElement("span");
                        labelSpan.className = "step-label";
                        labelSpan.textContent = step;
                        labelSpan.title = step;
                        
                        stepDiv.appendChild(iconDiv);
                        stepDiv.appendChild(labelSpan);
                        stepperContainer.appendChild(stepDiv);
                        
                        if (idx < project.pipelineSteps.length - 1) {
                            const arrowDiv = document.createElement("div");
                            arrowDiv.className = "stepper-arrow";
                            arrowDiv.innerHTML = `
                                <svg viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;">
                                    <path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6-1.41 1.41M13 6v12l6-6-6-6z"/>
                                </svg>
                            `;
                            stepperContainer.appendChild(arrowDiv);
                        }
                    });
                }
                
                // Populate Tech Tags
                const techList = document.getElementById("modalTech");
                techList.innerHTML = "";
                project.tech.forEach(t => {
                    const span = document.createElement("span");
                    span.className = "tag";
                    span.style.background = "rgba(255, 255, 255, 0.03)";
                    span.style.borderColor = "rgba(255, 255, 255, 0.08)";
                    span.style.color = "var(--text-secondary)";
                    span.style.padding = "0.3rem 0.6rem";
                    span.style.fontSize = "0.75rem";
                    span.style.fontWeight = "600";
                    span.textContent = t;
                    techList.appendChild(span);
                });
                
                // Open Modal with classes
                modal.classList.add("active");
                document.body.style.overflow = "hidden"; // Disable background scrolling
            }
        });
    });

    // Close Modal Function
    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = ""; // Restore scrolling
    };

    closeModalBtn.addEventListener("click", closeModal);
    
    // Close modal on click outside container
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on ESC key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
});
