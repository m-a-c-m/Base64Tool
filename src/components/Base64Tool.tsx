"use client";

import { useState, useEffect } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";
import { MdSwapHoriz } from "react-icons/md";

interface Props {
  locale?: string;
}

const SAMPLE = "Hello, World! Esta es una cadena de ejemplo para codificar en Base64. 🚀";

export default function Base64Tool({ locale = "es" }: Props) {
  const isEs = locale === "es";
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copiedIn, setCopiedIn] = useState(false);
  const [copiedOut, setCopiedOut] = useState(false);

  useEffect(() => {
    if (!input.trim()) { setOutput(""); setError(""); return; }
    try {
      if (mode === "encode") {
        let encoded = btoa(unescape(encodeURIComponent(input)));
        if (urlSafe) encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
        setOutput(encoded);
        setError("");
      } else {
        let toDecode = input.trim();
        if (urlSafe) toDecode = toDecode.replace(/-/g, "+").replace(/_/g, "/");
        const pad = toDecode.length % 4;
        if (pad) toDecode += "=".repeat(4 - pad);
        const decoded = decodeURIComponent(escape(atob(toDecode)));
        setOutput(decoded);
        setError("");
      }
    } catch {
      setOutput("");
      setError(isEs ? "Base64 inválido — revisa el input" : "Invalid Base64 — check your input");
    }
  }, [input, mode, urlSafe, isEs]);

  function copyText(text: string, which: "in" | "out") {
    navigator.clipboard.writeText(text);
    if (which === "in") { setCopiedIn(true); setTimeout(() => setCopiedIn(false), 2000); }
    else { setCopiedOut(true); setTimeout(() => setCopiedOut(false), 2000); }
  }

  function swap() {
    if (!output || error) return;
    setInput(output);
    setMode(m => (m === "encode" ? "decode" : "encode"));
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl border border-border/30 bg-surface/60 p-1">
          {(["encode", "decode"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                mode === m ? "bg-primary text-background" : "text-text-muted hover:text-text"
              }`}
            >
              {m === "encode" ? (isEs ? "Codificar" : "Encode") : (isEs ? "Decodificar" : "Decode")}
            </button>
          ))}
        </div>

        <button
          onClick={() => setUrlSafe(u => !u)}
          className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
            urlSafe
              ? "border-primary/50 bg-primary/10 text-primary"
              : "border-border/30 bg-surface/60 text-text-muted hover:text-text"
          }`}
        >
          URL-safe
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => { setInput(SAMPLE); setMode("encode"); }}
            className="rounded-xl border border-border/30 bg-surface/60 px-3 py-1.5 text-xs text-text-muted transition-colors hover:text-text"
          >
            {isEs ? "Ejemplo" : "Sample"}
          </button>
          <button
            onClick={() => { setInput(""); setOutput(""); setError(""); }}
            className="rounded-xl border border-border/30 bg-surface/60 px-3 py-1.5 text-xs text-text-muted transition-colors hover:text-text"
          >
            {isEs ? "Limpiar" : "Clear"}
          </button>
          <button
            onClick={swap}
            title={isEs ? "Intercambiar" : "Swap"}
            className="rounded-xl border border-border/30 bg-surface/60 p-1.5 text-text-muted transition-colors hover:text-text"
          >
            <MdSwapHoriz className="text-lg" />
          </button>
        </div>
      </div>

      {/* Panels */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-text-muted/60">
            {mode === "encode" ? (isEs ? "Texto plano" : "Plain text") : "Base64"}
          </label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={
              mode === "encode"
                ? (isEs ? "Escribe o pega tu texto…" : "Type or paste your text…")
                : (isEs ? "Pega tu cadena Base64 aquí…" : "Paste your Base64 string here…")
            }
            className="min-h-[220px] w-full resize-y rounded-xl border border-border/30 bg-surface/60 p-4 font-mono text-sm text-text placeholder:text-text-muted/40 outline-none transition-colors focus:border-primary/50 focus:bg-surface/80"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted/50">
              {input.length.toLocaleString()} {isEs ? "caracteres" : "chars"}
            </span>
            <button
              onClick={() => copyText(input, "in")}
              disabled={!input}
              className="flex items-center gap-1.5 rounded-lg border border-border/20 bg-surface/60 px-3 py-1 text-xs text-text-muted transition-colors hover:text-text disabled:opacity-30"
            >
              {copiedIn ? <FiCheck className="text-green-400" /> : <FiCopy />}
              {copiedIn ? (isEs ? "Copiado" : "Copied") : (isEs ? "Copiar" : "Copy")}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-text-muted/60">
            {mode === "encode" ? "Base64" : (isEs ? "Texto plano" : "Plain text")}
          </label>
          <textarea
            readOnly
            value={error || output}
            placeholder={isEs ? "El resultado aparecerá aquí…" : "Result will appear here…"}
            className={`min-h-[220px] w-full resize-y rounded-xl border p-4 font-mono text-sm outline-none transition-colors placeholder:text-text-muted/40 ${
              error
                ? "border-red-500/30 bg-red-500/5 text-red-400"
                : "border-border/30 bg-surface/40 text-text"
            }`}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted/50">
              {output.length.toLocaleString()} {isEs ? "caracteres" : "chars"}
            </span>
            <button
              onClick={() => copyText(output, "out")}
              disabled={!output || !!error}
              className="flex items-center gap-1.5 rounded-lg border border-border/20 bg-surface/60 px-3 py-1 text-xs text-text-muted transition-colors hover:text-text disabled:opacity-30"
            >
              {copiedOut ? <FiCheck className="text-green-400" /> : <FiCopy />}
              {copiedOut ? (isEs ? "Copiado" : "Copied") : (isEs ? "Copiar" : "Copy")}
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      {output && !error && (
        <div className="rounded-xl border border-border/20 bg-surface/40 p-4">
          <div className="flex flex-wrap gap-6 text-sm">
            <div>
              <span className="text-text-muted/60">{isEs ? "Entrada" : "Input"}: </span>
              <span className="font-mono font-medium text-text">{input.length.toLocaleString()} B</span>
            </div>
            <div>
              <span className="text-text-muted/60">{isEs ? "Salida" : "Output"}: </span>
              <span className="font-mono font-medium text-text">{output.length.toLocaleString()} B</span>
            </div>
            <div>
              <span className="text-text-muted/60">Ratio: </span>
              <span className="font-mono font-medium text-text">
                {mode === "encode"
                  ? `+${Math.round(((output.length / Math.max(input.length, 1)) - 1) * 100)}%`
                  : `-${Math.round((1 - output.length / Math.max(input.length, 1)) * 100)}%`}
              </span>
            </div>
            <div>
              <span className="text-text-muted/60">{isEs ? "Modo" : "Mode"}: </span>
              <span className="font-mono font-medium text-text">{urlSafe ? "URL-safe" : "Standard"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
