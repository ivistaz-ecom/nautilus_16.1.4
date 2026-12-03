import NextSeo from "@/components/Seo/Seo"
import CrewManagement from "@/components/ServicePage/CrewManagement/CrewManagement"

export default function Page() {
  const seoField = {
    title: "Crew Management Services | Nautilus Shipping",
    description:
      "Nautilus Shipping provides marine crew management, recruitment, training, and welfare programs, ensuring skilled crews for global fleet operations.",
    path: "/service/crew-management",
    metaImage: "/our-approach/img01.png",
    pageType: "WebSite",
  }

  return (
    <>
      <NextSeo {...seoField} />
      <script
        id="crew-management-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.nautilusshipping.com/service/crew-management#service",
            name: "Crew Management",
            serviceType: "Crew Management",
            url: "https://www.nautilusshipping.com/service/crew-management",
            description:
              "Crew recruitment, training and welfare-focused support to provide skilled, dependable crews for every voyage.",
            provider: {
              "@type": "Organization",
              "@id": "https://www.nautilusshipping.com/#organization",
              name: "Nautilus Shipping",
              url: "https://www.nautilusshipping.com/",
            },
          }),
        }}
      />
      <CrewManagement />
    </>
  )
}
