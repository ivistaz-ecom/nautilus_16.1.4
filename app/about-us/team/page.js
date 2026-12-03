import Team from "@/components/AboutUsPage/Team/Team"
import NextSeo from "@/components/Seo/Seo"

export default function Page() {
  const seoField = {
    title:
      "Nautilus Shipping Leadership and Team | Experienced Maritime Professionals",
    description:
      "Meet the experienced maritime leaders and experts at Nautilus Shipping, driving innovation, excellence, and high standards across ship management.",
    path: "/about-us/team",
    metaImage: "/our-approach/img01.png",
    pageType: "WebSite",
  }

  return (
    <>
      <NextSeo {...seoField} />
      <script
        id="ajay-krishnamani-person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": "https://www.nautilusshipping.com/about-us/team#ajay-krishnamani",
            name: "Ajay Krishnamani",
            jobTitle: "Co-Founder & Managing Director",
            image: "https://www.nautilusshipping.com/about-us/member/Ajay.jpg",
            worksFor: {
              "@id": "https://www.nautilusshipping.com/#organization",
            },
          }),
        }}
      />
      <Team />
    </>
  )
}
