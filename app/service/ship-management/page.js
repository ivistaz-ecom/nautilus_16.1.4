"use client"
import NextSeo from "@/components/Seo/Seo"
import ShipManagement from "@/components/ServicePage/ShipManagement/ShipManagement"

const page = () => {
  const seoField = {
    title: "Ship Management Services India | Nautilus Shipping",
    description:
      "Nautilus Shipping delivers expert ship management services in India, ensuring compliance, efficiency, and performance across diverse vessel types.",
    path: "/service/ship-management",
    metaImage: "/our-approach/img01.png",
    pageType: "WebSite",
  }

  return (
    <>
      <NextSeo {...seoField} />
      <script
        id="ship-management-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.nautilusshipping.com/service/ship-management#service",
            name: "Ship Management",
            serviceType: "Ship Management",
            url: "https://www.nautilusshipping.com/service/ship-management",
            description:
              "Fleet management services covering technical management, safety, efficiency and compliance, tailored to the needs of each vessel.",
            provider: {
              "@type": "Organization",
              "@id": "https://www.nautilusshipping.com/#organization",
              name: "Nautilus Shipping",
              url: "https://www.nautilusshipping.com/",
            },
          }),
        }}
      />
      <ShipManagement />
    </>
  )
}

export default page
