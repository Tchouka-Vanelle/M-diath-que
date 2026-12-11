// Fusionne les classes Tailwind en supprimant les utilitaires qui se contredisent.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]): string { return twMerge(clsx(inputs)); }
