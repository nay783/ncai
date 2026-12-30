/** Verified business details. Do not add anything here that has not been confirmed by NCAI. */
export const business = {
  legalName: "NCAI Consultorias e Serviços, EI",
  brandName: "NCAI",
  country: "Mozambique",
  countryCode: "MZ",
  email: "ncai.servicos@gmail.com",
} as const;

/** Free 45-minute NCAI Discovery Call on Cal.com (event type 8454825). Phone and WhatsApp are not shown publicly. */
export const bookingUrl = "https://cal.com/naylton-chilundo-bex8ob/ncai-discovery-call";

export const contactLinks = {
  email: `mailto:${business.email}`,
  booking: bookingUrl,
};
