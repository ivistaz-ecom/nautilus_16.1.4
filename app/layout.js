import { Merriweather } from "next/font/google"
import "@/styles/globals.css"
import ConditionalFooter from "@/components/ConditionalFooter/ConditionalFooter"
import ScrollButton from "@/components/ScrollButton/ScrollButton"
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"
import Script from "next/script"
import MetaPixel from "@/components/MetaPixel/MetaPixel"

//import CookieConsentComponent from "@/components/CookieConsent/CookieConsent"
//import "vanilla-cookieconsent/dist/cookieconsent.css"

const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
})

export const metadata = {
  metadataBase: new URL("https://www.nautilusshipping.com"),
  robots: "index, follow",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={merriweather.className}>
      <head>
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//snap.licdn.com" />
        <link rel="dns-prefetch" href="//px.ads.linkedin.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://snap.licdn.com" />
        <link rel="preconnect" href="https://px.ads.linkedin.com" />
        {/* Other head elements */}
        <meta
          name="google-site-verification"
          content="ximcwDn5nLvnNzaFd5RFKg4kZIsdRpd2fZ5waaTkXZw"
        />

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MC9BP82');
          `}
        </Script>
        {/* End Google Tag Manager */}

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2595072507917264');
            fbq('track', 'PageView');
          `}
        </Script>
        {/* End Meta Pixel Code */}

        {/* GA is loaded via GTM (GTM-MC9BP82) — avoid duplicate gtag.js on first load (hurts TBT). */}

        {/* Apollo Tracking — deferred until idle so it does not compete with LCP */}
        <Script strategy="lazyOnload" id="apollo-tracking">
          {`
            (window.requestIdleCallback || function(cb){setTimeout(cb, 4000)})(function(){
              function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
              o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
              o.onerror=function(){};o.onload=function(){try{if(window.trackingFunctions&&window.trackingFunctions.onLoad){Promise.resolve(window.trackingFunctions.onLoad({appId:"663865f413aed80300110b0d"})).catch(function(){})}}catch(e){}},
              document.head.appendChild(o)}initApollo();
            }, {timeout: 5000});
          `}
        </Script>
        {/* Apollo Tracking End */}

        {/* Apollo Form Enrichment — production only; their script logs a fetch error on localhost */}
        {process.env.NODE_ENV === "production" && (
        <Script strategy="lazyOnload" id="apollo-form-enrichment">
          {`
            (window.requestIdleCallback || function(cb){setTimeout(cb, 5000)})(function(){
              if (!document.querySelector('form input[type="email" i], form input[name="email" i], .hs-form-iframe')) return;
              (function initApolloInbound(){var TIMEOUT_MS=15000;var timeoutId;var style=document.createElement('style');style.id='apollo-form-prehide-css';style.textContent='form:has(input[type="email" i]),form:has(input[name="email" i]),.hs-form-iframe{position:relative!important}form:has(input[type="email" i])::before,form:has(input[name="email" i])::before,.hs-form-iframe::before{content:\\'\\';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;width:50px;height:50px;margin:auto;border:2.5px solid #e1e1e1;border-top:2.5px solid #9ea3a6;border-radius:50%;animation:spin 1s linear infinite;background-color:transparent;pointer-events:auto;z-index:999999;opacity:1}form:has(input[type="email" i]) *,form:has(input[name="email" i]) *,.hs-form-iframe *{opacity:0!important;user-select:none!important;pointer-events:none!important}@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}';(document.head || document.documentElement).appendChild(style);function cleanup(){var styleEl=document.getElementById('apollo-form-prehide-css');if(styleEl)styleEl.remove();if(timeoutId)clearTimeout(timeoutId);}timeoutId=setTimeout(function(){cleanup();},TIMEOUT_MS);var nocache=Math.random().toString(36).substring(7);var script=document.createElement('script');script.src='https://assets.apollo.io/js/apollo-inbound.js?nocache=' + nocache;script.defer=true;script.onerror=function(){cleanup();};script.onload=function(){try{var enrichment=window.ApolloInbound&&window.ApolloInbound.formEnrichment;if(!enrichment||typeof enrichment.init!=="function"){cleanup();return;}enrichment.init({appId:'69294cad8f89910019798011',onReady:function(){cleanup();},onError:function(){cleanup();}});}catch(err){cleanup();}};document.head.appendChild(script);})();
            }, {timeout: 6000});
          `}
        </Script>
        )}
        {/* Apollo Form Enrichment End */}
      </head>

      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MC9BP82"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* Meta Pixel Code (noscript) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2595072507917264&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code (noscript) */}

        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.nautilusshipping.com/#organization",
              name: "Nautilus Shipping",
              url: "https://www.nautilusshipping.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://www.nautilusshipping.com/logo.png",
                contentUrl: "https://www.nautilusshipping.com/logo.png",
                caption: "Nautilus Shipping",
              },
              description:
                "Nautilus Shipping provides ship management and marine services, including ship management, crew management, inspection and commercial services for ship owners.",
              email: "hello@nautilusshipping.com",
              telephone: "+91-44-4684-9999",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "1st Floor, Maalavika Centre, 144/145, Kodambakkam High Road, Nungambakkam",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                postalCode: "600034",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-44-4684-9999",
                email: "hello@nautilusshipping.com",
                contactType: "customer service",
              },
              founder: [
                {
                  "@type": "Person",
                  "@id": "https://www.nautilusshipping.com/about-us/team#ajay-krishnamani",
                  name: "Ajay Krishnamani",
                  jobTitle: "Co-Founder & Managing Director",
                },
                {
                  "@type": "Person",
                  "@id": "https://www.nautilusshipping.com/about-us/team#narayan-rajan",
                  name: "Narayan Rajan",
                  jobTitle: "Co-Founder & Managing Director",
                },
              ],
              sameAs: [
                "https://www.linkedin.com/company/nautilusshipping/",
                "https://www.instagram.com/nautilusshipping",
                "https://x.com/Nautilushipping",
                "https://www.youtube.com/@NautilusShippingIndia",
              ],
            }),
          }}
        />
        <MetaPixel />
        <ScrollToTop />
        <Script id="disable-scroll-restoration" strategy="afterInteractive">
          {`
            if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
              history.scrollRestoration = 'manual';
            }
          `}
        </Script>
        {children}
        <ConditionalFooter />
        <ScrollButton />
        {/* <CookieConsentComponent /> */}
      </body>
    </html>
  )
}
