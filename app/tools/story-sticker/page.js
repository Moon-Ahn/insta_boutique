"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles, RefreshCw, Palette, Info, Heart, Download,
  ChevronRight, Check, Timer
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdFit from "@/components/AdFit";

const STICKER_FONTS = [
  { name: '나눔고딕', font: 'Nanum Gothic', class: 'f-gothic', category: 'gothic' },
  { name: '나눔명조', font: 'Nanum Myeongjo', class: 'f-myeongjo', category: 'myeongjo' },
  { name: '고운바탕', font: 'Gowun Batang', class: 'f-gowunbatang', category: 'myeongjo,hand' },
  { name: '나눔펜', font: 'Nanum Pen Script', class: 'f-nanumpen', category: 'hand' },
  { name: '감자꽃', font: 'Gamja Flower', class: 'f-gamja', category: 'hand' },
  { name: '고운돋움', font: 'Gowun Dodum', class: 'f-gowundodum', category: 'hand' },
  { name: '해바라기', font: 'Sunflower', class: 'f-sunflower', category: 'hand' },
  { name: '싱글데이', font: 'Single Day', class: 'f-singleday', category: 'hand' },
  { name: '독도체', font: 'East Sea Dokdo', class: 'f-dokdo', category: 'hand' },
  { name: '푸어스토리', font: 'Poor Story', class: 'f-poorstory', category: 'hand' },
  { name: '개구체', font: 'Gaegu', class: 'f-gaegu', category: 'hand' },
  { name: '하이멜로디', font: 'Hi Melody', class: 'f-himelody', category: 'hand' },
  { name: '연성체', font: 'Yeon Sung', class: 'f-yeonsung', category: 'hand' },
  { name: 'Dancing Script', font: 'Dancing Script', class: 'f-dancing', category: 'english' },
  { name: 'Pacifico', font: 'Pacifico', class: 'f-pacifico', category: 'english' },
  { name: 'Satisfy', font: 'Satisfy', class: 'f-satisfy', category: 'english' }
];

const PRESET_COLORS = ["#FFFFFF", "#000000", "#FFB7B2", "#FFDAC1", "#E2F0CB", "#B5EAD7", "#C7CEEA"];

export default function StoryStickerPage() {
  const router = useRouter();
  const [text, setText] = useState("Hello, Autumn");
  const [hsl, setHsl] = useState({ h: 0, s: 0, l: 0 });
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAd, setShowAd] = useState(false);
  const [adTimer, setAdTimer] = useState(10);
  const [pendingSticker, setPendingSticker] = useState(null);
  const [toast, setToast] = useState({ show: false, msg: "", type: "check" });
  const canvasRef = useRef(null);

  const hexToHsl = (hex) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) { r = "0x" + hex[1] + hex[1]; g = "0x" + hex[2] + hex[2]; b = "0x" + hex[3] + hex[3]; }
    else if (hex.length === 7) { r = "0x" + hex[1] + hex[2]; g = "0x" + hex[3] + hex[4]; b = "0x" + hex[5] + hex[6]; }
    r /= 255; g /= 255; b /= 255;
    let cmin = Math.min(r,g,b), cmax = Math.max(r,g,b), delta = cmax - cmin, h = 0, s = 0, l = 0;
    if (delta === 0) h = 0;
    else if (cmax === r) h = ((g - b) / delta) % 6;
    else if (cmax === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h = Math.round(h * 60); if (h < 0) h += 360;
    l = (cmax + cmin) / 2;
    s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    return { h, s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const showToast = (msg, type = "check") => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "check" }), 3000);
  };

  const finalizeAction = async () => {
    if (!pendingSticker) return;

    const fontName = pendingSticker;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const colorString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

    // 폰트가 확실히 로드될 때까지 대기 (모바일 필수)
    await document.fonts.load(`200px "${fontName}"`);
    ctx.font = `200px "${fontName}"`;
    const metrics = ctx.measureText(text);

    canvas.width = metrics.width + 240;
    canvas.height = 450;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `200px "${fontName}"`;
    ctx.fillStyle = colorString;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.shadowColor = "rgba(0,0,0,0.18)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 10;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    canvas.toBlob(async (blob) => {
      if (navigator.clipboard && window.ClipboardItem) {
        try {
          await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
          showToast("클립보드에 복사되었습니다!");
        } catch (e) { downloadImage(blob); }
      } else { downloadImage(blob); }
    }, 'image/png');

    setShowAd(false);
    setPendingSticker(null);
  };

  const downloadImage = (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sticker_${Date.now()}.png`;
    a.click();
    showToast("이미지로 저장되었습니다!", "download");
  };

  useEffect(() => {
    let timer;
    if (showAd && adTimer > 0) timer = setInterval(() => setAdTimer(p => p - 1), 1000);
    return () => clearInterval(timer);
  }, [showAd, adTimer]);

  const isWhiteMode = hsl.l > 80 && hsl.s < 15;

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4">
      {/* 모바일 폰트 적용을 위한 강력한 스타일 태그 */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Nanum+Myeongjo:wght@700&family=Pacifico&family=Gaegu&family=Nanum+Pen+Script&family=Gamja+Flower&family=Hi+Melody&family=Yeon+Sung&family=Gowun+Dodum&family=Gowun+Batang:wght@700&family=Sunflower:wght@500;700&family=Single+Day&family=East+Sea+Dokdo&family=Poor+Story&family=Satisfy&display=swap');

        /* globals.css의 Jua를 이기기 위한 강력한 클래스 설정 */
        .sticker-text { font-family: inherit !important; }
        .f-gothic { font-family: 'Nanum Gothic', sans-serif !important; }
        .f-myeongjo { font-family: 'Nanum Myeongjo', serif !important; }
        .f-gowunbatang { font-family: 'Gowun Batang', serif !important; }
        .f-nanumpen { font-family: 'Nanum Pen Script', cursive !important; }
        .f-gamja { font-family: 'Gamja Flower', cursive !important; }
        .f-gowundodum { font-family: 'Gowun Dodum', sans-serif !important; }
        .f-sunflower { font-family: 'Sunflower', sans-serif !important; }
        .f-singleday { font-family: 'Single Day', cursive !important; }
        .f-dokdo { font-family: 'East Sea Dokdo', cursive !important; }
        .f-poorstory { font-family: 'Poor Story', cursive !important; }
        .f-gaegu { font-family: 'Gaegu', cursive !important; }
        .f-himelody { font-family: 'Hi Melody', cursive !important; }
        .f-yeonsung { font-family: 'Yeon Sung', cursive !important; }
        .f-dancing { font-family: 'Dancing Script', cursive !important; }
        .f-pacifico { font-family: 'Pacifico', cursive !important; }
        .f-satisfy { font-family: 'Satisfy', cursive !important; }
      `}</style>

      <div className="max-w-md mx-auto pb-20">
        <header className="pt-10 pb-8 flex flex-col items-center text-center relative">
          <button onClick={() => router.push('/')} className="absolute left-0 top-10 p-2 text-slate-300">
            <ChevronRight className="rotate-180" />
          </button>
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center mb-4">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black italic uppercase tracking-tighter font-jua">Story Sticker</h1>
        </header>

        {/* 입력 및 컬러 컨트롤러 (font-jua 유지) */}
        <section className="mb-8 font-jua">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-50 rounded-[2rem] px-6 py-5 text-xl text-center font-bold focus:border-pink-200 outline-none transition-all"
            placeholder="문구를 입력하세요"
          />
        </section>

        <section className="bg-white rounded-[2.5rem] p-8 border border-slate-50 shadow-sm mb-8 font-jua">
          <div className="flex justify-between items-center mb-6 px-1">
            <span className="text-[10px] font-black text-slate-300 tracking-widest uppercase">Color Studio</span>
            <input type="color" onChange={(e) => setHsl(hexToHsl(e.target.value))} className="w-6 h-6 rounded-full border-none bg-transparent cursor-pointer" />
          </div>
          <div className="grid grid-cols-7 gap-3 mb-8">
            {PRESET_COLORS.map((hex) => (
              <button key={hex} onClick={() => setHsl(hexToHsl(hex))} className="aspect-square rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: hex }} />
            ))}
          </div>
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-400"><span>SATURATION</span><span>{hsl.s}%</span></div>
              <input type="range" min="0" max="100" value={hsl.s} onChange={(e) => setHsl({...hsl, s: parseInt(e.target.value)})} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none accent-pink-500" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-400"><span>BRIGHTNESS</span><span>{hsl.l}%</span></div>
              <input type="range" min="0" max="100" value={hsl.l} onChange={(e) => setHsl({...hsl, l: parseInt(e.target.value)})} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none accent-slate-900" />
            </div>
          </div>
        </section>

        {/* 카테고리 탭 */}
        <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar font-jua">
          {['all', 'gothic', 'myeongjo', 'hand', 'english'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-black transition-all border ${activeCategory === cat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-400 border-slate-100'}`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* 폰트 리스트: 여기서 핵심 클래스 적용 */}
        <div className="space-y-6">
          {STICKER_FONTS.filter(f => activeCategory === 'all' || f.category.includes(activeCategory)).map((font, i) => (
            <div
              key={i}
              onClick={() => { setPendingSticker(font.font); setShowAd(true); setAdTimer(10); }}
              className={`sticker-preview group cursor-pointer flex items-center justify-center rounded-[2.5rem] border-2 border-dashed border-slate-100 p-12 relative overflow-hidden transition-all hover:border-pink-200 ${isWhiteMode ? 'bg-slate-600' : 'bg-white'}`}
            >
              <span
                className={`sticker-text ${font.class} text-4xl whitespace-nowrap transition-transform group-active:scale-95`}
                style={{ color: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` }}
              >
                {text}
              </span>
              <span className="absolute top-4 right-8 text-[9px] font-black text-slate-300 uppercase tracking-widest font-jua">{font.name}</span>
            </div>
          ))}
        </div>

        <canvas ref={canvasRef} className="hidden" />

        {/* 광고 모달 */}
        {showAd && (
          <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-6 backdrop-blur-md font-jua">
            <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-50">
                <div className="h-full bg-slate-900 transition-all duration-1000 ease-linear" style={{ width: `${((10 - adTimer) / 10) * 100}%` }}></div>
              </div>
              <h3 className="text-2xl font-black mb-1 italic">Sticker Ready!</h3>
              <p className="text-slate-400 text-xs mb-6">광고 확인 후 스티커를 저장할 수 있습니다.</p>
              <div className="w-full flex justify-center items-center py-4 overflow-visible">
                <div className="w-[300px] h-[250px] flex items-center justify-center overflow-visible">
                  <AdFit unit="DAN-SZOJBBnjob3QqBA6" width="300" height="250" />
                </div>
              </div>
              <button
                onClick={finalizeAction}
                disabled={adTimer > 0}
                className={`w-full py-5 rounded-[1.5rem] font-black text-lg transition-all ${adTimer > 0 ? 'bg-slate-100 text-slate-300' : 'bg-slate-900 text-white shadow-xl active:scale-95'}`}
              >
                {adTimer > 0 ? `잠시만 기다려 주세요 (${adTimer}s)` : '스티커 가져오기'}
              </button>
            </div>
          </div>
        )}

        {/* 토스트 */}
        {toast.show && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-8 py-4 rounded-full font-jua font-bold shadow-2xl flex items-center gap-3 animate-bounce">
            <Check className="w-4 h-4 text-pink-400" />
            {toast.msg}
          </div>
        )}
      </div>
    </div>
  );
}