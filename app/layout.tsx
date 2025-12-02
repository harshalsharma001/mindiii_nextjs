import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CommonLayout from "@/app/appComponents/common/CommonLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata = {
  // metadataBase: new URL("https://www.mindiii.com"),

  title: {
    default:
      "Home – Web & Mobile App Development Company in India | IT Solution | Digital Transformation | MINDIII",
    template: "%s",
  },

  description:
    "MINDIII is a leading Web and Mobile App Development Company in India, providing cutting-edge IT solutions and digital transformation services.",

  openGraph: {
    type: "website",
    siteName: "MINDIII",
    title:
      "Home – Web & Mobile App Development Company in India | IT Solution | Digital Transformation | MINDIII",
    description:
      "MINDIII is a leading Web and Mobile App Development Company in India, providing cutting-edge IT solutions and digital transformation services.",
    url: "https://www.mindiii.com/",
    images: [
      {
        url: "https://www.mindiii.com/wp-content/themes/mindiiitheme/assets/image/mindiii_banner_img.png",
        width: 1200,
        height: 630,
        alt: "MINDIII - Web & Mobile App Development Company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Home – Web & Mobile App Development Company in India | IT Solution | Digital Transformation | MINDIII",
    description:
      "MINDIII is a leading Web & Mobile App Development Company in India, providing cutting-edge IT solutions and digital transformation services.",
    images: [
      "https://www.mindiii.com/wp-content/themes/mindiiitheme/assets/image/mindiii_banner_img.png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CommonLayout>{children}</CommonLayout>
      </body>
    </html>
  );
}
