import { useState } from "react";
import { motion } from "motion/react";
import { Prompt } from "../data/prompts";

interface PromptCardProps {
  prompt: Prompt;
  index: number;
}

export function PromptCard({ prompt, index }: PromptCardProps) {
  const [activeLang, setActiveLang] = useState<"pt" | "es" | "en">("pt");
  const [copied, setCopied] = useState(false);

  const textToShow = prompt[activeLang];
  const noteToShow = prompt.notes[activeLang] || prompt.notes["pt"];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToShow);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Erro ao copiar texto: ", err);
    }
  };

  return (
    <motion.div
      className={`prompt-card stage-${prompt.stage}`}
      id={`card-${prompt.id}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3, ease: "easeOut" }}
    >
      <div className="card-header">
        <div className="card-meta">
          <span className="stage-badge">Etapa {prompt.stage}</span>
          <span className="id-badge">ID {prompt.id}</span>
        </div>
        <h3 className="card-title">{prompt.title}</h3>
      </div>
      <div className="card-body">
        <p className="card-desc">{prompt.description}</p>
        
        {/* Abas de Idioma */}
        <div className="lang-tabs" role="tablist">
          <button
            className={`lang-tab ${activeLang === "pt" ? "active" : ""}`}
            onClick={() => setActiveLang("pt")}
            role="tab"
            aria-selected={activeLang === "pt"}
          >
            🇧🇷 Português
          </button>
          <button
            className={`lang-tab ${activeLang === "es" ? "active" : ""}`}
            onClick={() => setActiveLang("es")}
            role="tab"
            aria-selected={activeLang === "es"}
          >
            🇪🇸 Original (ES)
          </button>
          <button
            className={`lang-tab ${activeLang === "en" ? "active" : ""}`}
            onClick={() => setActiveLang("en")}
            role="tab"
            aria-selected={activeLang === "en"}
          >
            🇺🇸 Original (EN)
          </button>
        </div>

        {/* Conteúdo do Prompt */}
        <div className="prompt-text-container">
          <div className="prompt-text-scroller">
            <pre className="prompt-text" id={`text-${prompt.id}`}>
              {textToShow}
            </pre>
          </div>
          <button
            className={`copy-btn ${copied ? "copied" : ""}`}
            onClick={handleCopy}
            title="Copiar prompt"
          >
            <span className="copy-icon">{copied ? "✔️" : "📋"}</span>
            <span className="copy-label">{copied ? "Copiado!" : "Copiar"}</span>
          </button>
        </div>

        {/* Instruções/Dicas */}
        <div className="prompt-notes">
          <span className="notes-icon">💡</span>
          <span className="notes-text">
            <strong>Nota:</strong> {noteToShow}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
