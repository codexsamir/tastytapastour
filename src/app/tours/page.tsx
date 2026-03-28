import type { Metadata } from "next";

import { ToursShop } from "@/components/tours/tours-shop";

export const metadata: Metadata = {
  title: "Tours de Tapas en Barcelona | Reserva",
  description:
    "Explora y reserva tours de tapas en Barcelona con filtros por tipo, horario y precio. Experiencia premium con pago seguro.",
};

export default function ToursPage() {
  return <ToursShop />;
}
