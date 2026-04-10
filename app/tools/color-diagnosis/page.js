"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Instagram, Smartphone, Sparkles, RefreshCw,
  Palette, Info, Lightbulb, Heart, Download,
  Share2, ChevronRight, X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdFit from "@/components/AdFit";

const AESTHETIC_TYPES = [
  // 1-10: White & Cream (밝은 무채색)
  { name: '퓨어 화이트', baseColor: { r: 255, g: 255, b: 255 }, desc: '깨끗한 순백의 미학', advice: '공백을 살린 미니멀한 구도를 추천합니다.', recommendations: ['#FFFFFF', '#F9FAFB', '#F3F4F6'] },
  { name: '스노우 화이트', baseColor: { r: 250, g: 250, b: 250 }, desc: '눈처럼 차가운 화이트', advice: '푸른 조명 아래서 촬영하면 청량감이 살아납니다.', recommendations: ['#F8FAFC', '#F1F5F9', '#E2E8F0'] },
  { name: '본 화이트', baseColor: { r: 245, g: 245, b: 240 }, desc: '부드러운 상아빛 무드', advice: '따뜻한 질감의 천이나 종이 배경이 잘 어울립니다.', recommendations: ['#F5F5F0', '#FAF9F6', '#E5E5E0'] },
  { name: '크림 바닐라', baseColor: { r: 255, g: 250, b: 230 }, desc: '달콤한 바닐라 크림 컬러', advice: '디저트나 홈카페 사진에 최적화된 색감입니다.', recommendations: ['#FFF8E1', '#FFECB3', '#FFE082'] },
  { name: '에그쉘', baseColor: { r: 240, g: 235, b: 220 }, desc: '매끈한 달걀껍질 같은 단정함', advice: '무광 재질의 소품을 활용해 보세요.', recommendations: ['#F0EBDC', '#E6E0D0', '#DCD5C0'] },
  { name: '밀크 폼', baseColor: { r: 245, g: 245, b: 245 }, desc: '우유 거품처럼 폭신한 느낌', advice: '대비가 낮은 부드러운 필터를 적용해 보세요.', recommendations: ['#FFFFFF', '#F0F0F0', '#E0E0E0'] },
  { name: '진주빛 펄', baseColor: { r: 250, g: 245, b: 250 }, desc: '은은하게 빛나는 광택감', advice: '빛 반사를 활용한 클로즈업 사진이 좋습니다.', recommendations: ['#FDFCFB', '#E2D1C3', '#F5F7FA'] },
  { name: '라이트 그레이', baseColor: { r: 220, g: 220, b: 225 }, desc: '도시적인 라이트 그레이', advice: '금속 재질이나 도시 풍경과 조화가 좋습니다.', recommendations: ['#E2E8F0', '#CBD5E1', '#94A3B8'] },
  { name: '코튼 캔디', baseColor: { r: 255, g: 245, b: 245 }, desc: '솜사탕처럼 가벼운 화이트', advice: '하얀색 커튼을 배경으로 역광 촬영을 추천합니다.', recommendations: ['#FFF5F5', '#FFE3E3', '#FFC9C9'] },
  { name: '애쉬 화이트', baseColor: { r: 235, g: 235, b: 230 }, desc: '차분하게 가라앉은 화이트', advice: '채도를 낮춘 정적인 분위기가 핵심입니다.', recommendations: ['#F5F5F5', '#E5E5E5', '#D5D5D5'] },

  // 11-25: Beige & Neutral (베이지, 오트밀, 라떼) - 질문하신 RGB 영역 보강
  { name: '소프트 베이지', baseColor: { r: 225, g: 215, b: 195 }, desc: '포근한 일상의 베이지', advice: '린넨 소재와 원목 가구를 피드에 섞어주세요.', recommendations: ['#F5F5DC', '#EEDC82', '#E1C16E'] },
  { name: '린넨 베이지', baseColor: { r: 205, g: 195, b: 175 }, desc: '자연스러운 질감의 린넨 컬러', advice: '내추럴한 옷차림이나 자연광 사진이 베스트입니다.', recommendations: ['#D2B48C', '#C2B280', '#BC8F8F'] },
  { name: '오트밀 뮤트', baseColor: { r: 215, g: 205, b: 190 }, desc: '담백하고 건강한 무드', advice: '곡물이나 무채색 일상의 소소한 기록에 좋습니다.', recommendations: ['#E3D9C6', '#CDBEAB', '#B9A995'] },
  { name: '샌드 스톤', baseColor: { r: 195, g: 180, b: 150 }, desc: '모래사장 같은 단단한 베이지', advice: '야외 피크닉이나 해변 사진에 적합합니다.', recommendations: ['#C2B280', '#D2B48C', '#E1C16E'] },
  { name: '카페 라떼', baseColor: { r: 180, g: 160, b: 140 }, desc: '고소한 라떼의 부드러움', advice: '브라운 계열 소품으로 톤온톤 매치를 시도하세요.', recommendations: ['#A67B5B', '#8B5E3C', '#6F4E37'] },
  { name: '모닝 토스트', baseColor: { r: 230, g: 210, b: 180 }, desc: '바삭하게 구운 토스트 빛', advice: '노란 전구 조명 아래에서 감성이 배가됩니다.', recommendations: ['#DEB887', '#F4A460', '#D2691E'] },
  { name: '얼그레이 티', baseColor: { r: 190, g: 180, b: 170 }, desc: '은은한 찻잎색의 베이지', advice: '비 오는 날 창가 자리 사진과 잘 어울립니다.', recommendations: ['#BDB76B', '#808000', '#556B2F'] },
  { name: '시나몬 파우더', baseColor: { r: 170, g: 140, b: 120 }, desc: '향긋한 시나몬 브라운', advice: '빈티지한 가구와 함께 연출해 보세요.', recommendations: ['#D2691E', '#A0522D', '#CD853F'] },
  { name: '누드 피치', baseColor: { r: 240, g: 210, b: 200 }, desc: '살구빛이 도는 따스한 베이지', advice: '인물 사진 촬영 시 피부톤이 가장 예쁘게 나옵니다.', recommendations: ['#FFDAB9', '#FFE4E1', '#FFE4B5'] },
  { name: '샴페인 골드', baseColor: { r: 245, g: 235, b: 210 }, desc: '은은하게 고급스러운 빛', advice: '주얼리나 화려한 소품 촬영에 추천합니다.', recommendations: ['#FAFAD2', '#EEE8AA', '#F0E68C'] },
  { name: '카라멜 시럽', baseColor: { r: 200, g: 150, b: 100 }, desc: '달콤하게 코팅된 브라운', advice: '음식 사진의 채도를 살짝 높여보세요.', recommendations: ['#D2691E', '#CD853F', '#F4A460'] },
  { name: '마른 풀잎', baseColor: { r: 180, g: 175, b: 150 }, desc: '차분한 올리브 베이지', advice: '가을 겨울 시즌의 야외 풍경과 잘 맞습니다.', recommendations: ['#BDB76B', '#B8860B', '#9ACD32'] },
  { name: '쿠키 앤 크림', baseColor: { r: 210, g: 200, b: 190 }, desc: '포근하고 조화로운 베이지', advice: '흑백 사진과 컬러 사진을 적절히 섞어보세요.', recommendations: ['#DCDCDC', '#C0C0C0', '#A9A9A9'] },
  { name: '라이트 카키', baseColor: { r: 170, g: 170, b: 150 }, desc: '세련된 느낌의 카키 베이지', advice: '아웃도어 활동이나 캠핑 사진에 활용하세요.', recommendations: ['#8F8F5F', '#707040', '#555520'] },
  { name: '페일 골드', baseColor: { r: 230, g: 220, b: 190 }, desc: '창백하지만 우아한 골드', advice: '정갈한 인테리어 사진에 포인트로 사용하세요.', recommendations: ['#EEE8AA', '#F0E68C', '#BDB76B'] },

  // 26-40: Brown & Earthy (브라운, 우드, 가을)
  { name: '딥 마호가니', baseColor: { r: 80, g: 40, b: 30 }, desc: '중후한 매력의 딥 브라운', advice: '어두운 배경에서 대비를 살려 촬영하세요.', recommendations: ['#4A2C2A', '#3D1C02', '#5C2E01'] },
  { name: '앤티크 체어', baseColor: { r: 120, g: 80, b: 60 }, desc: '오래된 나무의 시간', advice: '황동 소품이나 가죽 제품과 배치하세요.', recommendations: ['#8B4513', '#A0522D', '#CD853F'] },
  { name: '테라코타', baseColor: { r: 180, g: 100, b: 70 }, desc: '흙에서 온 따뜻한 주황빛', advice: '토분이나 벽돌 배경 앞에서 촬영해 보세요.', recommendations: ['#E2725B', '#CC5500', '#B0452E'] },
  { name: '다크 코코아', baseColor: { r: 50, g: 40, b: 35 }, desc: '쌉싸름한 코코아의 무게감', advice: '낮은 명도의 시크한 사진들을 모아보세요.', recommendations: ['#3D1C02', '#2A1A1A', '#1A0F0F'] },
  { name: '어텀 리브스', baseColor: { r: 150, g: 70, b: 40 }, desc: '단풍이 물든 가을 산책로', advice: '붉은색과 주황색의 조화를 즐겨보세요.', recommendations: ['#D2691E', '#A0522D', '#CD853F'] },

  // 41-55: Pink & Red (사랑스러운 무드)
  { name: '더스티 로즈', baseColor: { r: 180, g: 120, b: 130 }, desc: '성숙하고 우아한 말린 장미', advice: '차분한 느낌의 셀피 사진에 최적입니다.', recommendations: ['#BA7E7E', '#9E7E7E', '#D1A3A3'] },
  { name: '베이비 핑크', baseColor: { r: 245, g: 210, b: 220 }, desc: '포근하고 순수한 핑크', advice: '화이트 소품과 매치해 화사함을 높이세요.', recommendations: ['#FFD1DC', '#F4C2C2', '#FFB7C5'] },
  { name: '빈티지 체리', baseColor: { r: 160, g: 40, b: 50 }, desc: '강렬하면서도 깊은 레드', advice: '립 제품이나 강렬한 포인트 소품 사진에 좋습니다.', recommendations: ['#990000', '#800000', '#D32F2F'] },
  { name: '살구 셔벗', baseColor: { r: 255, g: 200, b: 180 }, desc: '상큼한 살구빛 감성', advice: '채광이 좋은 야외 사진을 추천합니다.', recommendations: ['#FFB07C', '#FF8C69', '#FF7F50'] },
  { name: '피치 블러썸', baseColor: { r: 255, g: 218, b: 185 }, desc: '복숭아 꽃잎 같은 발랄함', advice: '밝은 무드의 브이로그 썸네일에 적합합니다.', recommendations: ['#FFDAB9', '#FFE4B5', '#FFEFD5'] },

  // 56-70: Green & Natural (숲, 식물, 힐링)
  { name: '포레스트 딥', baseColor: { r: 30, g: 50, b: 30 }, desc: '깊은 숲속의 신비로움', advice: '어두운 초록색의 깊이감을 활용하세요.', recommendations: ['#1B2E1B', '#2E4731', '#4D5D53'] },
  { name: '세이지 올리브', baseColor: { r: 140, g: 150, b: 120 }, desc: '세련된 뮤트 그린', advice: '모던한 인테리어와 식물의 조화를 보여주세요.', recommendations: ['#8A9A5B', '#4B5320', '#6B8E23'] },
  { name: '민트 브리즈', baseColor: { r: 180, g: 220, b: 210 }, desc: '상쾌한 새벽 공기', advice: '시원하고 가벼운 보정법을 사용해 보세요.', recommendations: ['#AAF0D1', '#98FF98', '#E0FFF0'] },
  { name: '모스 그린', baseColor: { r: 100, g: 110, b: 70 }, desc: '이끼 낀 바위의 정적', advice: '클로즈업된 질감 위주의 사진이 좋습니다.', recommendations: ['#8A9A5B', '#4B5320', '#6B8E23'] },
  { name: '라임 라잇', baseColor: { r: 210, g: 230, b: 100 }, desc: '톡 쏘는 상큼함', advice: '에너지가 느껴지는 스포티한 사진에 추천합니다.', recommendations: ['#DFFF00', '#ADFF2F', '#7FFF00'] },

  // 71-85: Blue & Cool (바다, 하늘, 시원함)
  { name: '미드나잇 블루', baseColor: { r: 20, g: 30, b: 60 }, desc: '고요한 자정의 블루', advice: '도시의 야경이나 달빛 아래 사진을 활용하세요.', recommendations: ['#191970', '#000080', '#4169E1'] },
  { name: '아쿠아 스카이', baseColor: { r: 135, g: 206, b: 235 }, desc: '맑고 투명한 하늘빛', advice: '풍경 사진의 수평선을 맞춰 안정감을 주세요.', recommendations: ['#87CEEB', '#00BFFF', '#ADD8E6'] },
  { name: '터키쉬 블루', baseColor: { r: 0, g: 130, b: 150 }, desc: '오묘하고 이국적인 바다', advice: '여행지의 독특한 패턴과 함께 담아보세요.', recommendations: ['#00CED1', '#20B2AA', '#48D1CC'] },
  { name: '페일 데님', baseColor: { r: 160, g: 180, b: 200 }, desc: '부드럽게 바랜 청바지빛', advice: '캐주얼한 데일리룩 사진에 최적화되어 있습니다.', recommendations: ['#B0C4DE', '#87CEFA', '#6495ED'] },
  { name: '아이스 큐브', baseColor: { r: 230, g: 245, b: 255 }, desc: '얼음처럼 시린 블루 화이트', advice: '대비를 극도로 높여 차가운 느낌을 살리세요.', recommendations: ['#F0F8FF', '#E0FFFF', '#B0E0E6'] },

  // 86-100: Purple & Dark (몽환, 시크, 럭셔리)
  { name: '어반 퍼플', baseColor: { r: 80, g: 40, b: 90 }, desc: '도시의 화려한 보랏빛 밤', advice: '네온사인 조명을 적극 활용한 사진을 찍어보세요.', recommendations: ['#4B0082', '#8B008B', '#9400D3'] },
  { name: '라벤더 가든', baseColor: { r: 200, g: 180, b: 220 }, desc: '꽃향기 가득한 라벤더', advice: '소녀스럽고 몽환적인 무드를 연출하세요.', recommendations: ['#E6E6FA', '#D8BFD8', '#DDA0DD'] },
  { name: '모던 블랙', baseColor: { r: 20, g: 20, b: 20 }, desc: '압도적인 시크함, 블랙', advice: '그림자를 깊게 사용하여 피사체만 강조하세요.', recommendations: ['#000000', '#1A1A1A', '#333333'] },
  { name: '스틸 그레이', baseColor: { r: 110, g: 110, b: 120 }, desc: '단단하고 차가운 금속빛', advice: '건축물이나 대칭 구도의 사진이 잘 어울립니다.', recommendations: ['#708090', '#778899', '#2F4F4F'] },
  { name: '미드나잇 섀도우', baseColor: { r: 40, g: 45, b: 50 }, desc: '어둠 속에 숨겨진 감각', advice: '모노톤 피드 사이사이에 한 장씩 배치해 보세요.', recommendations: ['#2C3E50', '#34495E', '#1C2833'] },
  { name: '딥 플럼', baseColor: { r: 70, g: 30, b: 60 }, desc: '우아하고 고혹적인 자두빛', advice: '와인잔이나 벨벳 소재와 함께 촬영하면 럭셔리함이 살아납니다.', recommendations: ['#4E0733', '#67032F', '#3B091F'] },
  { name: '사이버 펑크', baseColor: { r: 130, g: 50, b: 180 }, desc: '미래지향적인 네온 퍼플', advice: '대비가 강한 보정과 함께 화려한 야경을 담아보세요.', recommendations: ['#A020F0', '#FF00FF', '#00FFFF'] },
  { name: '차콜 아카이브', baseColor: { r: 60, g: 60, b: 65 }, desc: '매트하고 묵직한 차콜 그레이', advice: '질감이 느껴지는 벽면이나 오브제를 중앙에 배치하세요.', recommendations: ['#36454F', '#54626F', '#2F3E46'] },
  { name: '슬레이트 나이트', baseColor: { r: 45, g: 55, b: 70 }, desc: '푸른 기가 도는 차가운 밤의 색', advice: '차가운 도시의 새벽 느낌을 강조할 때 좋습니다.', recommendations: ['#2F4F4F', '#1C2E4A', '#3B444B'] },
  { name: '고딕 딥 레드', baseColor: { r: 50, g: 10, b: 10 }, desc: '검붉은 장미 같은 미스터리함', advice: '낮은 채도와 강한 명암 대비로 영화 같은 분위기를 연출하세요.', recommendations: ['#310000', '#4A0404', '#1F0000'] },
  { name: '갤럭시 더스트', baseColor: { r: 90, g: 80, b: 120 }, desc: '우주의 먼지처럼 오묘한 보라색', advice: '노이즈 효과(Grain)를 살짝 추가하면 더 몽환적입니다.', recommendations: ['#4B4B7A', '#6A5ACD', '#483D8B'] },
  { name: '로열 벨벳', baseColor: { r: 100, g: 20, b: 140 }, desc: '왕실의 우아함을 담은 바이올렛', advice: '골드 톤의 소품과 함께 배치하여 화려함을 극대화하세요.', recommendations: ['#7F00FF', '#4B0082', '#9932CC'] },
  { name: '옵시디언 글로우', baseColor: { r: 30, g: 35, b: 40 }, desc: '흑요석처럼 매끈한 블랙', advice: '하이라이트 부분을 살려 광택감을 표현해 보세요.', recommendations: ['#0B0B0B', '#1C1C1C', '#262626'] },
  { name: '미스티 바이올렛', baseColor: { r: 150, g: 130, b: 170 }, desc: '안개 낀 보라색 정원', advice: '인물 사진의 배경을 흐리게(Out-focusing) 처리해 보세요.', recommendations: ['#9370DB', '#8A2BE2', '#D8BFD8'] },
  { name: '앱솔루트 보이드', baseColor: { r: 5, g: 5, b: 10 }, desc: '깊이를 알 수 없는 완전한 어둠', advice: '완전한 블랙 배경에 피사체 하나만 강하게 조명하세요.', recommendations: ['#010101', '#050505', '#0A0A0A'] }
];

export default function ColorDiagnosisPage() {
  const router = useRouter();
  const [images, setImages] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [adTimer, setAdTimer] = useState(10);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const extractDominantColor = (imgElement) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 80;
    canvas.height = 80;
    ctx.drawImage(imgElement, 0, 0, 80, 80);
    const imageData = ctx.getImageData(0, 0, 80, 80).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < imageData.length; i += 4) {
      r += imageData[i]; g += imageData[i+1]; b += imageData[i+2];
    }
    const count = imageData.length / 4;
    return { r: Math.round(r/count), g: Math.round(g/count), b: Math.round(b/count) };
  };

  const findClosestAesthetic = (color) => {
    let minDistance = Infinity;
    let closest = AESTHETIC_TYPES[0];
    AESTHETIC_TYPES.forEach(type => {
      const distance = Math.sqrt(
        Math.pow(color.r - type.baseColor.r, 2) +
        Math.pow(color.g - type.baseColor.g, 2) +
        Math.pow(color.b - type.baseColor.b, 2)
      );
      if (distance < minDistance) {
        minDistance = distance; closest = type;
      }
    });
    const matchRate = Math.max(82, Math.min(99, 100 - Math.round(minDistance / 4)));
    return { ...closest, score: matchRate, extractedColor: `rgb(${color.r},${color.g},${color.b})` };
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setImages(files.map(file => ({ url: URL.createObjectURL(file), file })));
  };

  const startAnalysis = async () => {
    if (images.length === 0) return;
    setAnalyzing(true);
    const img = new Image();
    img.src = images[0].url;
    img.onload = async () => {
      const dominantColor = extractDominantColor(img);
      const diagnosis = findClosestAesthetic(dominantColor);
      await new Promise(res => setTimeout(res, 2000));
      setResult(diagnosis);
      setAnalyzing(false);
      setShowAd(true);
    };
  };

  useEffect(() => {
    let timer;
    if (showAd && adTimer > 0) {
      timer = setInterval(() => setAdTimer(prev => prev - 1), 1000);
    } else if (showAd && adTimer === 0) {
      setShowAd(false);
    }
    return () => clearInterval(timer);
  }, [showAd, adTimer]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-jua p-4">
      <div className="max-w-2xl mx-auto">

        {/* Header: 부티크 스타일 고정 레이아웃 */}
        <header className="pt-10 mb-10 text-center relative">
          <button
            onClick={() => router.push('/')}
            className="absolute left-0 top-12 p-2 text-slate-400 hover:text-slate-900 transition-colors"
          >
            <ChevronRight className="rotate-180 w-6 h-6" />
          </button>
          <div className="inline-block p-1 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 mb-4 shadow-sm">
            <div className="bg-white p-3 rounded-full">
              <Palette className="text-slate-800 w-8 h-8" />
            </div>
          </div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">Aesthetic Scan</h1>
          <p className="text-slate-400 text-[10px] tracking-[0.3em] uppercase mt-1">Real-Pixel Analysis Engine</p>
        </header>

        {/* 메인 콘텐츠 영역 */}
        {(!result || showAd) ? (
           <div className="space-y-8 animate-in fade-in duration-500">
             {/* 업로드 박스 */}
             <div
               onClick={() => fileInputRef.current?.click()}
               className="border-2 border-dashed border-slate-100 rounded-[3rem] p-16 bg-white flex flex-col items-center shadow-sm cursor-pointer hover:border-pink-200 transition-all group"
             >
               <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageUpload} />
               {images.length > 0 ? (
                 <div className="relative">
                   <img src={images[0].url} className="w-40 h-56 rounded-[2rem] object-cover shadow-2xl rotate-2 transition-transform group-hover:rotate-0" alt="preview" />
                   <div className="absolute -bottom-2 -right-2 bg-pink-500 text-white p-2 rounded-full shadow-lg">
                     <Sparkles size={16} />
                   </div>
                 </div>
               ) : (
                 <div className="text-center">
                   <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-50 transition-colors">
                     <Smartphone className="text-slate-200 group-hover:text-pink-400" size={40} />
                   </div>
                   <p className="text-slate-400 font-black text-sm uppercase tracking-widest">피드 캡처 이미지를<br/>업로드 하세요</p>
                 </div>
               )}
             </div>

             {/* 시작 버튼 */}
             <button
               onClick={startAnalysis}
               disabled={analyzing || images.length === 0}
               className={`w-full py-6 rounded-[2rem] font-black text-xl text-white shadow-xl transition-all active:scale-95 ${
                 images.length === 0 ? 'bg-slate-200 cursor-not-allowed' : 'bg-slate-900 hover:bg-black'
               }`}
             >
               {analyzing ? <RefreshCw className="animate-spin mx-auto w-7 h-7" /> : "진단 시작하기"}
             </button>

             {/* 도움말 박스 */}
             <div className="bg-slate-50 p-6 rounded-[2rem] flex gap-4 items-start border border-slate-100/50">
               <Info className="text-indigo-400 shrink-0 mt-1" size={20} />
               <p className="text-slate-500 text-xs leading-relaxed font-medium">
                 <span className="text-slate-800 font-bold block mb-1 tracking-tight">How to use?</span>
                 본인의 인스타그램 프로필 화면을 캡처한 뒤 업로드해 보세요. AI가 전체적인 색감을 분석하여 가장 어울리는 스타일 가이드를 제안합니다.
               </p>
             </div>

             {/* 분석 대기 모달 (광고 포함) */}
                {showAd && (
                  <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex items-center justify-center p-6">
                    <div className="w-full max-w-sm flex flex-col items-center text-center">
                      <div className="relative w-24 h-24 mb-8">
                        <div className="absolute inset-0 border-4 border-slate-100 rounded-full" />
                        <div className="absolute inset-0 border-4 border-slate-900 rounded-full border-t-transparent animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center font-black text-2xl">{adTimer}</div>
                      </div>
                      <h3 className="text-xl font-black text-slate-900 mb-2 italic">ANALYZING PIXELS...</h3>
                      <p className="text-slate-400 text-xs mb-10 uppercase tracking-widest font-medium font-sans">결과 리포트를 생성하고 있습니다.</p>

                      {/* 🚨 300x250 광고 영역 */}
                      <div className="w-full flex justify-center items-center py-4 overflow-visible">
                        <div className="w-[300px] h-[250px] flex items-center justify-center overflow-visible">
                          <AdFit unit="DAN-SZOJBBnjob3QqBA6" width="300" height="250" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
           </div>
        ) : (
          /* 결과 리포트 레이아웃 */
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-20">
            <div className="bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-50 overflow-hidden">
              <div className="p-10">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <span className="bg-slate-900 text-white text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-[0.2em] italic">Pixel Report</span>
                    <h2 className="text-5xl font-black italic tracking-tighter mt-6 leading-none text-slate-900">{result.name}</h2>
                    <p className="text-slate-400 text-sm mt-3 font-medium">"{result.desc}"</p>
                  </div>
                  <div className="text-right">
                    <p className="text-6xl font-black text-pink-500 tracking-tighter leading-none">{result.score}%</p>
                    <p className="text-[10px] font-bold text-slate-300 uppercase mt-2 tracking-widest">Match rate</p>
                  </div>
                </div>

                {/* 추출된 색상 박스 */}
                <div className="mb-14">
                  <h4 className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em] mb-5 flex items-center gap-3">
                    Extracted Dominant Color <div className="h-px flex-1 bg-slate-50" />
                  </h4>
                  <div className="h-28 w-full rounded-[2rem] shadow-inner border border-slate-50 flex items-center justify-center group relative overflow-hidden" style={{ backgroundColor: result.extractedColor }}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                    <span className="relative text-white mix-blend-difference font-mono font-black text-sm uppercase tracking-widest">{result.extractedColor}</span>
                  </div>
                </div>

                {/* 어드바이스 카드 */}
                <div className="space-y-6">
                  <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 opacity-10">
                      <Lightbulb size={120} />
                    </div>
                    <h5 className="text-pink-400 font-bold text-xs uppercase mb-4 flex items-center gap-2 tracking-widest italic">
                      <Lightbulb size={18} /> Analysis Advice
                    </h5>
                    <p className="text-slate-300 leading-relaxed text-base font-medium">{result.advice}</p>
                  </div>

                  <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100">
                    <h5 className="text-slate-800 font-bold text-xs uppercase mb-8 flex items-center gap-2 tracking-widest italic">
                      <Heart size={18} className="text-pink-500" /> Recommended Colors
                    </h5>
                    <div className="flex gap-4">
                      {result.recommendations.map((color, i) => (
                        <div key={i} className="flex-1 text-center">
                          <div className="aspect-square rounded-[1.5rem] border-4 border-white shadow-md mb-3 transition-transform hover:scale-110" style={{ backgroundColor: color }} />
                          <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-tighter">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 하단 액션 버튼 */}
              <div className="p-8 bg-slate-50/50 flex gap-4 border-t border-slate-50">
                <button className="flex-1 bg-white py-5 rounded-3xl font-black text-slate-700 border border-slate-200 shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <Download size={20} /> 이미지 저장
                </button>
                <button className="flex-1 bg-slate-900 text-white py-5 rounded-3xl font-black shadow-2xl flex items-center justify-center gap-2 hover:bg-black active:scale-95 transition-all">
                  <Share2 size={20} /> 스토리 공유
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                setResult(null);
                setImages([]);
                setAdTimer(10);
              }}
              className="w-full mt-10 py-4 text-slate-300 font-bold hover:text-pink-500 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={16} /> 다른 피드로 다시 진단하기
            </button>
          </div>
        )}

        <footer className="mt-20 pb-12 text-center">
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.4em]">© INSTA BOUTIQUE Hub 2026</p>
        </footer>
      </div>
    </div>
  );
}