"use client";

import { useEffect, useState } from "react";

export default function AdFit({ unit, width, height }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 클라이언트 사이드 렌더링 전에는 광고 크기만큼의 공간만 미리 확보합니다.
  if (!isClient) return <div style={{ width: `${width}px`, height: `${height}px`, margin: '0 auto' }} />;

  const iframeHtml = `
    <!DOCTYPE html>
    <html lang="ko">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          /* iframe 내부 여백을 완전히 제거하여 광고가 정중앙에 오게 합니다. */
          body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background-color: transparent; overflow: hidden; }
        </style>
      </head>
      <body>
        <ins class="kakao_ad_area" style="display:none;"
          data-ad-unit="${unit}"
          data-ad-width="${width}"
          data-ad-height="${height}"></ins>
        <script type="text/javascript" src="https://t1.daumcdn.net/kas/static/ba.min.js"></script>
      </body>
    </html>
  `;

  return (
    <div
      className="flex justify-center my-4 w-full"
      style={{
        // 🚨 핵심: 부모 요소의 여백(Padding)이 있더라도 광고 크기만큼은 무조건 보장합니다.
        minWidth: `${width}px`,
        minHeight: `${height}px`,
        overflow: 'visible' // 광고가 영역 밖으로 1px이라도 나갔을 때 짤리지 않게 함
      }}
    >
      <iframe
        key={unit} // Unit ID 변경 시 광고를 새로 로드하도록 강제
        title={`kakao-ad-${unit}`}
        srcDoc={iframeHtml}
        width={width}
        height={height}
        frameBorder="0"
        scrolling="no"
        style={{
          border: "none",
          width: `${width}px`,
          height: `${height}px`,
          display: "block",
          // 🚨 핵심: 플렉스 박스 안에서 압축(shrink)되는 것을 방지합니다.
          flexShrink: 0
        }}
      />
    </div>
  );
}