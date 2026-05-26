import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { promptsData, Prompt } from "./data/prompts";
import { PromptCard } from "./components/PromptCard";
import { SplineScene } from "./components/SplineScene";

export default function App() {
  const [currentFilter, setCurrentFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [copiedAllPt, setCopiedAllPt] = useState(false);
  const [copiedAllEs, setCopiedAllEs] = useState(false);

  // Initialize theme
  useEffect(() => {
    const storedTheme = (localStorage.getItem("theme") as "dark" | "light") || "dark";
    setTheme(storedTheme);
    if (storedTheme === "light") {
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "light") {
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }
  };

  // Stats
  const totalPrompts = promptsData.length;
  const categoriesCount = new Set(promptsData.map((p) => p.stage)).size;
  const animationsCount = promptsData.filter((p) => p.stage === 4).length;

  // Filtering
  const filteredPrompts = promptsData.filter((p) => {
    const matchesFilter = currentFilter === "all" || p.stage === parseInt(currentFilter);
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.id.includes(searchLower) ||
      p.es.toLowerCase().includes(searchLower) ||
      p.en.toLowerCase().includes(searchLower) ||
      p.pt.toLowerCase().includes(searchLower);

    return matchesFilter && matchesSearch;
  });

  const handleCopyAllPt = async () => {
    const text = promptsData
      .map((p) => `--- ${p.title} (${p.id}) ---\n${p.pt}`)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllPt(true);
      setTimeout(() => setCopiedAllPt(false), 2000);
    } catch (err) {
      console.error("Erro ao copiar: ", err);
    }
  };

  const handleCopyAllEs = async () => {
    const text = promptsData
      .map((p) => `--- ${p.title} (${p.id}) ---\n${p.es}`)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllEs(true);
      setTimeout(() => setCopiedAllEs(false), 2000);
    } catch (err) {
      console.error("Erro ao copiar: ", err);
    }
  };

  const handleExportJson = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(promptsData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "gui_maestra_inmobiliaria_prompts.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="app-container">
      {/* 3D Spline Scene Header Background / Visual element */}
      <div className="spline-header-container" style={{ height: "220px", position: "relative", marginBottom: "20px", borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border-color)", background: "rgba(15, 23, 42, 0.3)", backdropFilter: "blur(8px)" }}>
        <SplineScene 
          scene="https://prod.spline.design/kZiZUI7IIwNatCba/scene.splinecode" 
          className="w-full h-full"
        />
        <div style={{ position: "absolute", bottom: "16px", left: "16px", pointerEvents: "none", zIndex: 10, background: "rgba(15, 23, 42, 0.75)", padding: "8px 16px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <span style={{ fontSize: "12px", color: "var(--accent-glow)", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>Visualizador 3D Interativo</span>
        </div>
      </div>

      {/* Cabeçalho Principal */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="brand-section">
          <div className="brand-icon-wrapper" aria-hidden="true">
            <span className="brand-icon">🏠</span>
          </div>
          <div className="brand-text">
            <h1>Guia Maestra Inmobiliaria</h1>
            <p>Central de Prompts para Visualização Profissional com IA</p>
          </div>
        </div>

        <div className="actions-section">
          <button
            id="theme-toggle"
            className="theme-btn"
            onClick={toggleTheme}
            title={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
            aria-label="Alternar tema visual"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </motion.header>

      {/* Banner de Estatísticas Rápidas */}
      <motion.section
        className="stats-banner"
        aria-label="Estatísticas da Central"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2,
            },
          },
        }}
      >
        <motion.div
          className="stat-card"
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1 },
          }}
        >
          <div className="stat-icon" aria-hidden="true">
            📋
          </div>
          <div className="stat-info">
            <h4 id="stat-total">{totalPrompts}</h4>
            <p>Prompts Totais</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1 },
          }}
        >
          <div className="stat-icon" aria-hidden="true">
            ⚡
          </div>
          <div className="stat-info">
            <h4 id="stat-categories">{categoriesCount}</h4>
            <p>Etapas de Trabalho</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1 },
          }}
        >
          <div className="stat-icon" aria-hidden="true">
            🎬
          </div>
          <div className="stat-info">
            <h4 id="stat-animations">{animationsCount}</h4>
            <p>Prompts de Vídeo/Animação</p>
          </div>
        </motion.div>
      </motion.section>

      {/* Painel de Controle: Filtros, Busca e Ações Rápidas */}
      <section className="control-panel" aria-label="Filtros e Busca">
        <div className="panel-row-top">
          {/* Barra de Busca */}
          <div className="search-wrapper">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="text"
              id="search-input"
              className="search-input"
              placeholder="Pesquisar prompts, etapas, termos..."
              aria-label="Buscar prompts"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                id="clear-search"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                title="Limpar busca"
                aria-label="Limpar termo de busca"
                style={{ display: "block" }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Ações Globais */}
          <div className="global-actions">
            <button
              id="copy-all-pt"
              className={`btn-action btn-primary-gradient ${copiedAllPt ? "copied" : ""}`}
              onClick={handleCopyAllPt}
              title="Copiar todos os prompts em Português"
            >
              <span>{copiedAllPt ? "✔️" : "📋"}</span>{" "}
              {copiedAllPt ? "Todos PT Copiados!" : "Copiar Todos em PT-BR"}
            </button>
            <button
              id="copy-all-es"
              className={`btn-action ${copiedAllEs ? "copied" : ""}`}
              onClick={handleCopyAllEs}
              title="Copiar todos os prompts em Espanhol"
            >
              <span>{copiedAllEs ? "✔️" : "🇪🇸"}</span>{" "}
              {copiedAllEs ? "Todos ES Copiados!" : "Copiar Todos em ES"}
            </button>
            <button
              id="export-json"
              className="btn-action"
              onClick={handleExportJson}
              title="Exportar dados dos prompts como arquivo JSON"
            >
              <span>💾</span> Exportar JSON
            </button>
          </div>
        </div>

        {/* Abas de Categorias (Etapas de Produção) */}
        <nav className="filter-tabs" aria-label="Filtrar por etapa do projeto">
          <button
            className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
            onClick={() => setCurrentFilter("all")}
          >
            Todos os Prompts
          </button>
          <button
            className={`filter-btn ${currentFilter === "1" ? "active" : ""}`}
            onClick={() => setCurrentFilter("1")}
          >
            Etapa 1: Fotos Estáticas (Base)
          </button>
          <button
            className={`filter-btn ${currentFilter === "2" ? "active" : ""}`}
            onClick={() => setCurrentFilter("2")}
          >
            Etapa 2: Transformação Arquitetônica
          </button>
          <button
            className={`filter-btn ${currentFilter === "3" ? "active" : ""}`}
            onClick={() => setCurrentFilter("3")}
          >
            Etapa 3: Fachada e Interiores
          </button>
          <button
            className={`filter-btn ${currentFilter === "4" ? "active" : ""}`}
            onClick={() => setCurrentFilter("4")}
          >
            Etapa 4: Animações (Vídeo IA)
          </button>
        </nav>
      </section>

      {/* Container Principal dos Prompts */}
      <main className="prompts-grid" id="prompts-container" aria-live="polite">
        {filteredPrompts.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>Nenhum prompt encontrado</h3>
            <p>Tente alterar sua busca ou selecionar outra categoria.</p>
          </div>
        ) : (
          filteredPrompts.map((prompt, index) => (
            <PromptCard key={prompt.id} prompt={prompt} index={index} />
          ))
        )}
      </main>

      {/* Rodapé */}
      <footer>
        <span className="footer-brand">Guia Maestra Inmobiliaria — AleksanderDes</span>
        <p>Desenvolvido com design premium e responsivo para cópia rápida.</p>
        <div className="footer-links">
          <a href="https://paypal.me/aleksanderdes" target="_blank" rel="noopener noreferrer">
            Donation (PayPal)
          </a>
          <a href="https://instagram.com/aleksanderdes" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://tiktok.com/@aleksanderdes" target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </div>
      </footer>
    </div>
  );
}
