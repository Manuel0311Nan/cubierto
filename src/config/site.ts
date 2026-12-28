/**
 * Configuración central de la web.
 * Todo lo que tengas que cambiar (marca, contacto, precios, tus datos) está aquí.
 * Los valores marcados con TODO son provisionales: revísalos antes de publicar.
 */

export const site = {
  name: 'Cubierto',
  /**
   * "Apellido" de la marca. "Cubierto" es una palabra común: al buscarla salen el diccionario
   * y tiendas de cubiertos. El nombre completo sale junto al logo, en og:site_name y en el JSON-LD,
   * y es el que se usa en Instagram, LinkedIn y directorios. En la ficha de Google el nombre
   * es solo "Cubierto" (sus directrices no permiten añadir descripciones al nombre).
   */
  brandLine: 'carta QR y reservas',
  fullName: 'Cubierto · carta QR y reservas',
  alternateName: ['Cubierto · carta QR y reservas', 'cubierto.site'],
  url: 'https://cubierto.site', // se usa en canonical, sitemap y JSON-LD (cámbialo también en astro.config.mjs)
  // El eslogan y la descripción de la marca están traducidos en src/i18n/ (meta.tagline y meta.description).
  city: 'Alcalá de Henares',
  region: 'Comunidad de Madrid',
  /** Zonas que atiendes (JSON-LD). `type` es el tipo schema.org: City para municipios, Place para comarcas. */
  areaServed: [
    { type: 'City', name: 'Alcalá de Henares' },
    { type: 'City', name: 'Torrejón de Ardoz' },
    { type: 'City', name: 'Guadalajara' },
    { type: 'Place', name: 'Corredor del Henares' },
    { type: 'AdministrativeArea', name: 'Comunidad de Madrid' },
  ],

  contact: {
    email: 'hola@cubierto.site',
    phone: '+34614898447', // formato internacional para tel: y JSON-LD (vacío = no se muestra)
    phoneDisplay: '614 89 84 47', // cómo se lee en la web
    phoneDisplayIntl: '+34 614 89 84 47', // cómo se lee en la web en otros idiomas (con prefijo de España)
    whatsapp: '34614898447', // número para WhatsApp en formato 34600000000 (vacío = no se muestra)
    /**
     * Endpoint que recibe el formulario: /api/contacto/ (src/pages/api/contacto.ts).
     * Se lee de la variable PUBLIC_CONTACT_ENDPOINT. Sin valor, el formulario
     * ofrece enviar el mensaje por email.
     */
    formEndpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? '',
  },

  /**
   * Perfiles públicos de la marca (JSON-LD sameAs). Vacío = no se publica.
   * Rellénalos cuando existan, con el mismo nombre y teléfono que la web.
   */
  profiles: {
    googleBusiness: 'https://maps.google.com/?cid=12569571851848537674', // ficha de Google Business Profile
    instagram: '', // TODO
    linkedin: '', // TODO: página de empresa
  },

  /**
   * Analítica sin cookies (Umami Cloud). Las variables PUBLIC_UMAMI_* lo sobrescriben;
   * déjalas vacías en .env para usar estos valores. Solo cuenta visitas del dominio de `url`
   * (ni localhost ni previews de Vercel).
   */
  umami: {
    src: import.meta.env.PUBLIC_UMAMI_SRC || 'https://cloud.umami.is/script.js',
    websiteId: import.meta.env.PUBLIC_UMAMI_WEBSITE_ID || 'f814f029-7515-4c47-b8da-2f79f9623a03',
  },

  /** Datos legales para aviso legal y privacidad (LSSI y RGPD). */
  legal: {
    holder: 'Manuel Alcázar',
    taxId: '[NIF]', // TODO
    address: '[Dirección fiscal], Alcalá de Henares (Madrid)', // TODO
    email: 'hola@cubierto.site',
  },

  pilot: {
    enabled: true,
    spots: 3, // locales que buscas para el piloto
    firstMonth: 149, // primer mes con los tres módulos (alta + primera cuota), IVA INCLUIDO. Después, la cuota normal del pack (pricing.pack)
  },
} as const;

export type ModuleKey = 'web' | 'carta' | 'reservas';

/**
 * Precios orientativos sin IVA, salvo las altas (`webSetup` y `packSetup`), que llevan el IVA incluido.
 * Cambia aquí y se actualiza toda la web. Deben coincidir con cubierto/specs (01-contexto y 05-pagos).
 */
export const pricing = {
  monthly: { web: 39, carta: 24, reservas: 44 } satisfies Record<ModuleKey, number>,
  pack: 79, // los tres módulos juntos
  webSetup: 299, // alta de la web suelta, pago único, IVA INCLUIDO
  packSetup: 299, // alta del pack completo (los tres módulos), pago único, IVA INCLUIDO. Incluye la primera cuota
  // La nota de IVA está traducida en src/i18n/ (common.vatNote).
};

/** Menú principal: páginas de src/i18n/routes.ts; las etiquetas están en src/i18n/ (nav). */
export const nav = ['web', 'carta', 'reservas', 'precios', 'sobreMi'] as const;

export const formatEuros = (n: number) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
