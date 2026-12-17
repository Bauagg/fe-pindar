// Hapus tag HTML, rapikan spasi, potong max 155 karakter
export const toDescription = (text?: string, fallback = "", max = 155) => {
  const clean = (text ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return fallback;
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
};
