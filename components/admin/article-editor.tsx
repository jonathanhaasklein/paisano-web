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
    <div className="flex flex-col gap-6 p-8 max-w-3xl">
      <Input
        placeholder="Título del artículo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="text-2xl font-semibold border-none px-0 focus:outline-none"
      />

      <div className="space-y-2">
        <label className="text-sm font-medium">Imagen de portada</label>
        {coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverImage} alt="" className="max-h-48 rounded-md border border-black/10" />
        )}
        <input type="file" accept="image/*" onChange={handleCoverUpload} disabled={uploading} />
        {uploading && <p className="text-sm text-black/60">Subiendo...</p>}
      </div>

      <div className="rounded-md border border-black/15 p-4 min-h-[300px] prose">
        <EditorContent editor={editor} />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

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
