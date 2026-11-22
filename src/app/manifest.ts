import type { MetadataRoute } from "next"

import { profile } from "@/content/profile"
import { site } from "@/lib/seo"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${profile.name} - Portfolio`,
        short_name: profile.name,
        description: site.description,
        start_url: "/",
        display: "standalone",
        background_color: "#0a0a0b",
        theme_color: "#0a0a0b",
        icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
    }
}
