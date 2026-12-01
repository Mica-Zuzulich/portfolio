/** Acceso tipado y centralizado a las variables de entorno públicas. */
const read = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

export const env = {
  formEndpoint: read(import.meta.env.VITE_FORM_ENDPOINT),
  siteUrl: read(import.meta.env.VITE_SITE_URL),
} as const;
