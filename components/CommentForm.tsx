"use client";

import { useState } from "react";

export default function CommentForm({ articleId }: { articleId: string }) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ article_id: articleId, author_name: name, content }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setName("");
      setContent("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="text-body-md text-editorial-red">
        Gracias por tu comentario. Se publicará luego de ser revisado.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Tu nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        maxLength={100}
        className="w-full border border-outline-variant px-4 py-2 bg-surface"
      />
      <textarea
        placeholder="Escribe un comentario..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        maxLength={2000}
        rows={3}
        className="w-full border border-outline-variant px-4 py-2 bg-surface"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-editorial-red text-white label-caps px-6 py-2 hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {status === "sending" ? "Enviando..." : "Comentar"}
      </button>
      {status === "error" && (
        <p className="text-body-md text-error">
          No se pudo enviar el comentario. Intenta de nuevo.
        </p>
      )}
    </form>
  );
}
