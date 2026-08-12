import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/$countryCode")({
  component: CountryCodeWrapper,
})

function CountryCodeWrapper() {
  return <Outlet />
}
