import "dotenv/config";
import { prisma } from "@/lib/prisma";

async function main() {
  const article = await prisma.article.create({
    data: {
      title: "Smoke test",
      slug: `smoke-test-${Date.now()}`,
      body: "If you can read this, Prisma + better-sqlite3 works.",
    },
  });
  console.log("Created:", article.id);

  const found = await prisma.article.findUnique({ where: { id: article.id } });
  console.log("Read back:", found?.title);

  await prisma.article.delete({ where: { id: article.id } });
  console.log("Cleaned up.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
