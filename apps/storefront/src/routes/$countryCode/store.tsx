import { createFileRoute, notFound } from "@tanstack/react-router"
import { getRegion } from "@/lib/data/regions"
import Store from "@/pages/store"

export const Route = createFileRoute("/$countryCode/store")({
  loader: async ({ params, context }) => {
    const { countryCode } = params
    const { queryClient } = context

    const region = await queryClient.ensureQueryData({
      queryKey: ["region", countryCode],
      queryFn: () => getRegion({ country_code: countryCode }),
    })

    if (!region) {
      throw notFound()
    }

    return { countryCode, region }
  },
  head: () => ({
    meta: [
      { title: "كل الساعات | CARROT — ساعات وإكسسوارات" },
      { name: "description", content: "تصفح جميع الساعات والإكسسوارات لدينا" },
    ],
  }),
  component: Store,
})
