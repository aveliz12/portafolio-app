"use client";

import { useState } from "react";
import { perfil, stack, repos } from "./data";
import styles from "./QueryHero.module.css";

type Campo = "rol" | "base" | "stack" | "formacion" | "proyectos";

const CAMPOS: { id: Campo; valor: unknown }[] = [
  { id: "rol", valor: perfil.rol },
  { id: "base", valor: perfil.base },
  { id: "stack", valor: stack },
  { id: "formacion", valor: perfil.formacionCorta },
  { id: "proyectos", valor: repos.map((r) => r.nombre) },
];

// Pinta un valor JSON con colores por tipo de token, con la sangría dada.
function Json({ valor, nivel }: { valor: unknown; nivel: number }) {
  const pad = "  ".repeat(nivel);
  if (typeof valor === "string") {
    return <span className={styles.str}>&quot;{valor}&quot;</span>;
  }
  if (Array.isArray(valor)) {
    const enLinea = valor.every((v) => typeof v === "string") && valor.join("").length < 30;
    if (enLinea) {
      return (
        <>
          <span className={styles.punct}>[</span>
          {valor.map((v, i) => (
            <span key={i}>
              <Json valor={v} nivel={nivel + 1} />
              {i < valor.length - 1 && <span className={styles.punct}>, </span>}
            </span>
          ))}
          <span className={styles.punct}>]</span>
        </>
      );
    }
    return (
      <>
        <span className={styles.punct}>[</span>
        {"\n"}
        {valor.map((v, i) => (
          <span key={i}>
            {pad}
            {"  "}
            <Json valor={v} nivel={nivel + 1} />
            {i < valor.length - 1 && <span className={styles.punct}>,</span>}
            {"\n"}
          </span>
        ))}
        {pad}
        <span className={styles.punct}>]</span>
      </>
    );
  }
  if (valor && typeof valor === "object") {
    const entradas = Object.entries(valor);
    return (
      <>
        <span className={styles.punct}>{"{"}</span>
        {"\n"}
        {entradas.map(([k, v], i) => (
          <span key={k}>
            {pad}
            {"  "}
            <span className={styles.key}>&quot;{k}&quot;</span>
            <span className={styles.punct}>: </span>
            <Json valor={v} nivel={nivel + 1} />
            {i < entradas.length - 1 && <span className={styles.punct}>,</span>}
            {"\n"}
          </span>
        ))}
        {pad}
        <span className={styles.punct}>{"}"}</span>
      </>
    );
  }
  return <span>{String(valor)}</span>;
}

export default function QueryHero() {
  const [activos, setActivos] = useState<Set<Campo>>(
    () => new Set<Campo>(["rol", "base", "stack"]),
  );

  function alternar(id: Campo) {
    setActivos((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const seleccion = CAMPOS.filter((c) => activos.has(c.id));

  return (
    <div className={styles.playground}>
      <p className={styles.hint} id="query-hint">
        Elige qué quieres saber de mí
      </p>
      <div className={styles.panel}>
        <pre className={styles.code} aria-describedby="query-hint">
          <span className={styles.kw}>query</span> <span className={styles.punct}>{"{"}</span>
          {"\n  "}
          <span className={styles.type}>alexander</span> <span className={styles.punct}>{"{"}</span>
          {"\n"}
          {CAMPOS.map((c) => {
            const on = activos.has(c.id);
            return (
              <span key={c.id} className={styles.fieldLine}>
                {"    "}
                <button
                  type="button"
                  className={styles.field}
                  aria-pressed={on}
                  onClick={() => alternar(c.id)}
                >
                  <span className={styles.check} aria-hidden="true" />
                  {c.id}
                </button>
                {"\n"}
              </span>
            );
          })}
          {"  "}
          <span className={styles.punct}>{"}"}</span>
          {"\n"}
          <span className={styles.punct}>{"}"}</span>
        </pre>
      </div>

      <div className={`${styles.panel} ${styles.response}`} aria-live="polite">
        <pre className={styles.code}>
          <span className={styles.punct}>{"{"}</span>
          {"\n  "}
          <span className={styles.key}>&quot;alexander&quot;</span>
          <span className={styles.punct}>: </span>
          {seleccion.length === 0 ? (
            <span className={styles.punct}>{"{}"}</span>
          ) : (
            <>
              <span className={styles.punct}>{"{"}</span>
              {"\n"}
              {seleccion.map((c, i) => (
                <span key={c.id} className={styles.entry}>
                  {"    "}
                  <span className={styles.key}>&quot;{c.id}&quot;</span>
                  <span className={styles.punct}>: </span>
                  <Json valor={c.valor} nivel={2} />
                  {i < seleccion.length - 1 && <span className={styles.punct}>,</span>}
                  {"\n"}
                </span>
              ))}
              {"  "}
              <span className={styles.punct}>{"}"}</span>
            </>
          )}
          {"\n"}
          <span className={styles.punct}>{"}"}</span>
        </pre>
      </div>
    </div>
  );
}
