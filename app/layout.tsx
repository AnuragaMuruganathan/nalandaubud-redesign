import type { Metadata, Viewport } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";

// The logo wordmark is set in Adobe Garamond Pro (also used on the original site).
// EB Garamond is its open-licence web revival and is used for all text.
const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  ),
  title: "Nālandā Ubud | Yoga Shala Venue Rental in Ubud, Bali",
  description:
    "Rent Nālandā Ubud, a consecrated open-air yoga shala for up to 50 students in Penestanan, Ubud. Ideal for retreats, teacher trainings, workshops and classes.",
  openGraph: {
    title: "Nālandā Ubud | Yoga Shala Venue Rental in Ubud",
    description: "A consecrated open-air shala in Penestanan, Ubud for retreats, trainings and workshops.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Nālandā Ubud shala and temple garden" }],
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Nālandā Ubud",
  description: "Consecrated open-air yoga shala for rent in Penestanan, Ubud: retreats, teacher trainings, workshops and classes for up to 50 students.",
  image: "/og.jpg",
  email: "nalandaschoolubud@gmail.com",
  telephone: "+628123924649",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Banjar Penestanan Kelod",
    addressLocality: "Ubud, Gianyar",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: -8.50825, longitude: 115.24752 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "06:30", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "06:30", closes: "13:00" },
  ],
  sameAs: ["https://www.instagram.com/nalandaubud/"],
};

export const viewport: Viewport = {
  themeColor: "#F7F3EC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={garamond.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
