import NextSeo from "@/components/Seo/Seo"
import CommercialServices from "@/components/ServicePage/CommercialServices/CommercialServices"

export default function Page() {
  const seoField = {
    title: "Commercial Shipping Companies | Nautilus Shipping",
    description:
      "Maximize fleet profitability with Nautilus Shipping’s chartering, crewing, operational support, and post-fixture management services.",
    path: "/service/commercial-services",
    metaImage: "/our-approach/img01.png",
    pageType: "WebSite",
  }

  return (
    <>
      <NextSeo {...seoField} />
      <script
        id="commercial-services-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.nautilusshipping.com/service/commercial-services#service",
            name: "Commercial Services",
            serviceType: "Commercial Ship Services",
            url: "https://www.nautilusshipping.com/service/commercial-services",
            description:
              "Commercial solutions to improve fleet profitability and operational efficiency.",
            provider: {
              "@type": "Organization",
              "@id": "https://www.nautilusshipping.com/#organization",
              name: "Nautilus Shipping",
              url: "https://www.nautilusshipping.com/",
            },
          }),
        }}
      />
      <CommercialServices />
    </>
  )
}
