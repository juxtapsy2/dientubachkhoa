import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import MainContent from '@/components/MainContent';
import NavBar from '@/components/NavBar';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trungtamdientuhalen.com.vn';

// app/page.tsx or app/home/page.tsx (App Router style)
export const metadata = {
  title: "Trung Tâm Điện Tử Halen",
  description: "Dịch vụ sửa chữa Tivi chuyên nghiệp, chuyên sửa chữa Tivi tại nhà — nhanh chóng, giá rẻ, phục vụ khắp Hà Nội.",
  keywords: ["sua tv halen", "dien tu halen", "trung tam dien tu halen", "sua tv", "sua chua tv", "sua tivi ha noi", "sua tivi halen", "TV repair", "television repair", "screen fix", "electronics repair", "local TV repair"],
  authors: [{ name: "Trung Tâm Điện Tử Halen" }],
  openGraph: {
    title: "Trung Tâm Điện Tử Halen",
    description: "Dịch vụ sửa chữa Tivi chuyên nghiệp, chuyên sửa chữa Tivi tại nhà — nhanh chóng, giá rẻ, phục vụ khắp Hà Nội.",
    url: siteUrl,
    siteName: "Trung Tâm Điện Tử Halen",
    images: [
      {
        url: `${siteUrl}/favicon.png`,
        width: 800,
        height: 600,
        alt: "Trung Tâm Điện Tử Halen logo",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
  icon: "/favicon.png",
  alternates: {
    canonical: `${siteUrl}/`,
  },
};

export default function HomePage() {
  return (
    <>
      <main>
        <NavBar />
        <HeroSection />
        <MainContent />
        <Footer />
      </main>
    </>
  );
}