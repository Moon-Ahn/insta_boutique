import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata = {
  // 브랜딩 변경: 인스타 부티크
  title: "Insta Boutique | 인스타그램 감성 도구 모음",
  description: "인스타그램 색감 진단, 스토리 스티커 제작, 릴스 스캐너까지 인플루언서를 위한 필수 도구",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        {/* 16종 이상의 모든 감성 폰트 통합 링크  */}
        <link
          href="https://fonts.googleapis.com/css2?family=Jua&family=Dancing+Script:wght@700&family=Nanum+Myeongjo:wght@700&family=Pacifico&family=Playfair+Display:ital,wght@1,700&family=Gaegu&family=Nanum+Pen+Script&family=Gamja+Flower&family=Hi+Melody&family=Yeon+Sung&family=Caveat:wght@700&family=Satisfy&family=Nanum+Gothic:wght@700;800&family=Gowun+Dodum&family=Gowun+Batang:wght@700&family=Sunflower:wght@500;700&family=Single+Day&family=East+Sea+Dokdo&family=Poor+Story&display=swap"
          rel="stylesheet"
        />

        {/* 광고 스크립트 유지 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1338625680860845"
          crossOrigin="anonymous"
        ></script>
        <script type="text/javascript" src="//t1.daumcdn.net/kas/static/ba.min.js" async></script>
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
        <GoogleAnalytics gaId="G-0EP4BEM1QD" />
      </body>
    </html>
  );
}