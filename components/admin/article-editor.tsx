"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapImage from "@tiptap/extension-image";
import TiptapLink from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Article = {
  id: string;
  title: string;
  body: string;
  coverImage: string | null;
  draft: boolean;
};

export function ArticleEditor({ article }: { article?: Article }) {
  const router = useRouter();
  const isEditing = !!article;

  const [title, setTitle] = useState(article?.title ?? "");
  const [coverImage, setCoverImage] = useState<string | null>(article?.coverImage ?? null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      TiptapImage,
      TiptapLink.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "Escribe tu artículo..." }),
    ],
    content: article?.body ?? "",
    immediatelyRender: false,
  });

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Error al subir imagen");
      setCoverImage(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir imagen");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(draft: boolean) {
    if (!title.trim()) {
      setError("El título es obligatorio.");
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      title,
      body: editor?.getHTML() ?? "",
      coverImage,
      draft,
    };

    try {
      const res = await fetch(
        isEditing ? `/api/admin/articles/${article.id}` : "/api/admin/articles",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Error al guardar");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al guardar");
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12">
      <Input
        placeholder="Título del artículo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-none bg-transparent px-0 font-display text-3xl italic text-ink placeholder:text-ink/30 focus:outline-none"
      />

      <div className="space-y-2">
        <label className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
          Imagen de portada
        </label>
        {coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverImage} alt="" className="max-h-48 rounded-sm border border-ink/15" />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleCoverUpload}
          disabled={uploading}
          className="font-sans text-sm text-ink/70"
        />
        {uploading && <p className="font-sans text-sm text-ink/60">Subiendo...</p>}
      </div>

      <div className="prose min-h-[300px] rounded-sm border border-ink/15 p-5 font-sans prose-p:text-ink prose-headings:text-ink prose-strong:text-ink prose-a:text-ink">
        <EditorContent editor={editor} />
      </div>

      {error && <p className="font-sans text-sm text-red-700">{error}</p>}

      <div className="flex gap-2">
        <Button variant="secondary" disabled={saving} onClick={() => handleSave(true)}>
          Guardar borrador
        </Button>
        <Button disabled={saving} onClick={() => handleSave(false)}>
          Publicar
        </Button>
      </div>
    </div>
  );
}
