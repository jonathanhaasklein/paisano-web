"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function DeleteArticleButton({ id }: { id: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("¿Eliminar este artículo? No se puede deshacer.")) return;
    setDeleting(true);
    await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <Button variant="danger" disabled={deleting} onClick={handleDelete}>
      Eliminar
    </Button>
  );
}
