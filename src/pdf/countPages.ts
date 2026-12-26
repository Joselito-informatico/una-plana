/** Cuenta las hojas mirando el archivo ya creado (leído como latin1). */
export const countPages = (source: string) => source.match(/\/Type \/Page\b(?!s)/g)?.length ?? 1;
