import { createFileRoute } from "@tanstack/react-router"
import Gallery from "@/pages/gallery"

export const Route = createFileRoute("/$countryCode/gallery")({
  component: Gallery,
})
