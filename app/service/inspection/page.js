import NextSeo from "@/components/Seo/Seo"
import Inspection from "@/components/ServicePage/Inspection/Inspection"

export default function Page() {
  const seoField = {
    title: "Vessel Inspection Services | Nautilus Shipping",
    description:
      "Ensure compliance and safety with Nautilus Shipping’s vessel inspections, safety audits, and condition monitoring services.",
    path: "/service/inspection",
    metaImage: "/our-approach/img01.png",
    pageType: "WebSite",
  }

  return (
    <>
      <NextSeo {...seoField} />
      <script
        id="inspection-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.nautilusshipping.com/service/inspection#service",
            name: "Inspection",
            serviceType: "Vessel Inspection",
            url: "https://www.nautilusshipping.com/service/inspection",
            description:
              "Vessel inspections to uphold safety, performance and compliance with industry standards.",
            provider: {
              "@type": "Organization",
              "@id": "https://www.nautilusshipping.com/#organization",
              name: "Nautilus Shipping",
              url: "https://www.nautilusshipping.com/",
            },
          }),
        }}
      />
      <Inspection />
    </>
  )
}
