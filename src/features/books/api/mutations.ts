// Invalide les listes concernées après mutation et rend le retour instantané avec restauration sur erreur.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Book } from "@/domain/book";
import { borrowBook, createBook, returnBook } from "./books";
import { bookQueries } from "./queries";
export function useBorrowBook() {
  const client = useQueryClient();
  return useMutation({ mutationFn: ({ id, userId }: { id: string; userId: string }) => borrowBook(id, userId), onSuccess: () => client.invalidateQueries({ queryKey: bookQueries.all() }) });
}
export function useReturnBook(userId: string) {
  const client = useQueryClient(); const key = bookQueries.borrowedBy(userId).queryKey;
  return useMutation({ mutationFn: (id: string) => returnBook(id),
    onMutate: async (id) => { await client.cancelQueries({ queryKey: key }); const previous = client.getQueryData<Book[]>(key); client.setQueryData<Book[]>(key, (books) => books?.filter((book) => book.id !== id)); return { previous }; },
    onError: (_error, _id, context) => { if (context?.previous) client.setQueryData(key, context.previous); },
    onSettled: () => client.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}
export function useCreateBook() {
  const client = useQueryClient();
  return useMutation({ mutationFn: createBook, onSuccess: () => client.invalidateQueries({ queryKey: bookQueries.all() }) });
}
