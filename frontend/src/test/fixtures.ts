import type { Destination } from "../types/destination";

export const mockDestination: Destination = {
  id: 1,
  name: "Isla WiFi Gratis",
  emoji: "🏝️",
  tagline: "Donde siempre tienes 5 barras",
  climate: "tropical",
  vibe: "relax",
  funFact: "El router funciona con cocos",
};

export const mockDestinations: Destination[] = [
  mockDestination,
  {
    id: 2,
    name: "Monte Fin de Semana Largo",
    emoji: "🏔️",
    tagline: "Aquí todos los días son viernes",
    climate: "templado",
    vibe: "aventura",
    funFact: "Los despertadores están prohibidos por ley",
  },
  {
    id: 3,
    name: "Aldea Sin Reuniones",
    emoji: "🏘️",
    tagline: "Aquí no hay reuniones jamás",
    climate: "mediterráneo",
    vibe: "relax",
    funFact: "Las salas de conferencias se convirtieron en siestódromos",
  },
];
