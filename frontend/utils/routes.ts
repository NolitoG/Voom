/**
 * Mapa de rutas (App Router).
 * Flujo reserva: explore → parking/[slug] → time-selection → payment → confirmation → route
 */
export const routes = {
  home: "/",
  onboarding: "/onboarding",
  login: "/login",
  loginEmail: "/login/email",
  register: "/register",
  explore: "/explore",
  parkingDetail: (slug: string) => `/parking/${slug}`,
  timeSelection: "/time-selection",
  payment: "/payment",
  confirmation: "/confirmation",
  route: "/route",
  reservations: "/reservations",
} as const;
