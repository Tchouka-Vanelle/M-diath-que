// Valide les champs avec le schéma du domaine puis associe les erreurs métier aux bons champs.
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GENRES, GENRE_LABELS, BookInputSchema, type Book, type BookInput } from "@/domain/book";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { useCreateBook } from "../api/mutations";
export function BookForm({ onCreated }: { onCreated: (book: Book) => void }) {
  const mutation = useCreateBook();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<BookInput>({ resolver: zodResolver(BookInputSchema), defaultValues: { genre: "roman" } });
  const submit = async (input: BookInput) => {
    try { onCreated(await mutation.mutateAsync(input)); }
    catch (error) { if (error instanceof HttpError && error.code === "isbn_taken") setError("isbn", { message: "Cet ISBN est déjà au catalogue" }); else setError("root", { message: "L'enregistrement a échoué, réessayez." }); }
  };
  return <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-3">
    <Field label="Titre" error={errors.title?.message}>{(props) => <input {...props} {...register("title")} />}</Field>
    <Field label="Auteur" error={errors.author?.message}>{(props) => <input {...props} {...register("author")} />}</Field>
    <Field label="ISBN" error={errors.isbn?.message}>{(props) => <input {...props} inputMode="numeric" {...register("isbn")} />}</Field>
    <Field label="Année" error={errors.year?.message}>{(props) => <input {...props} type="number" {...register("year", { valueAsNumber: true })} />}</Field>
    <label className="grid gap-1">Genre<select {...register("genre")}>{GENRES.map((genre) => <option key={genre} value={genre}>{GENRE_LABELS[genre]}</option>)}</select></label>
    {errors.root && <p role="alert">{errors.root.message}</p>}
    <button disabled={isSubmitting}>{isSubmitting ? "Enregistrement…" : "Ajouter le livre"}</button>
  </form>;
}
