// Vérifie un export json-server à part du navigateur pour repérer les données invalides avant l'exécution.
import { readFile } from "node:fs/promises";
import { BookSchema } from "../src/domain/book.ts";
const file = process.argv[2] ?? "db.json";
const database: unknown = JSON.parse(await readFile(file, "utf8"));
if (typeof database !== "object" || database === null || !("books" in database) || !Array.isArray(database.books)) throw new Error("Le fichier ne contient pas de tableau books.");
let invalid = 0;
for (const [index, book] of database.books.entries()) {
  const parsed = BookSchema.safeParse(book);
  if (!parsed.success) { invalid += 1; console.error(`Livre n°${index + 1} :\n${JSON.stringify(parsed.error.issues, null, 2)}`); }
}
console.log(`${database.books.length - invalid} livres valides, ${invalid} refusé(s).`);
if (invalid) process.exitCode = 1;
