"use client";

import React from 'react';
import { Palette, Zap, Users, Smile, Share2, ChevronRight, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdFit from "@/components/AdFit"; // 기존 AdFit 컴포넌트 활용

export default function InstaCodeHub() {
  const router = useRouter();

  const tools = [
    {
      id: 1,
      title: "인스타 색감 진단기",
      desc: "내 피드의 메인 컬러와 무드를 AI로 분석합니다.",
      icon: <Palette className="w-6 h-6 text-pink-500" />,
      tag: "Popular",
      path: "/tools/color-diagnosis"
    },
    {
      id: 2,
      title: "인스타 릴스 스캐너",
      desc: "트렌드 알고리즘을 실시간 스캔합니다.",
      icon: <Zap className="w-6 h-6 text-purple-600" />,
      tag: "Trend",
      path: "/tools/reels-scanner"
    },
    {
      id: 3,
      title: "인스타 팔로워 분석기",
      desc: "언팔로워와 유령 계정을 정밀하게 추적합니다.",
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      tag: "New",
      path: "/tools/follower-scanner"
    },
    {
      id: 4,
      title: "인스타 스토리 스티커",
      desc: "조회수를 높여주는 감성 커스텀 스티커 모음",
      icon: <Smile className="w-6 h-6 text-orange-500" />,
      tag: "New",
      path: "/tools/story-sticker"
    }
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-jua">
      <div className="w-full max-w-md bg-white min-h-[850px] flex flex-col relative border border-slate-50 shadow-sm">

        {/* Header 영역 */}
        <header className="pt-16 pb-10 px-6 text-center">
          <div className="inline-block p-1 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 mb-6 shadow-xl">
            <div className="bg-white p-4 rounded-full">
              <Sparkles className="w-10 h-10 text-slate-800" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 italic uppercase">
            INSTA CODE
          </h1>
          <p className="text-slate-400 font-bold text-[10px] tracking-[0.4em] uppercase">
            The Secret Cheat-Key for Your Feed
          </p>
        </header>

        {/* 🚨 상단 광고 영역 (DAN-4iIT5OZMtePqJaY7) */}
        <div className="px-6 mb-8 flex justify-center border-y border-slate-50 py-4">
          <AdFit unit="DAN-4iIT5OZMtePqJaY7" width="320" height="50" />
        </div>

        {/* 메인 도구 리스트 */}
        <div className="flex-1 px-6 space-y-5">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => tool.path !== "#" && router.push(tool.path)}
              className="w-full bg-white border border-slate-100 p-6 rounded-[2rem] flex items-center gap-5 hover:border-pink-200 transition-all active:scale-95 group shadow-sm"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-pink-50 transition-colors">
                {tool.icon}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-black text-xl text-slate-800 tracking-tight">{tool.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-400 uppercase tracking-tighter group-hover:bg-pink-50 group-hover:text-pink-500">
                    {tool.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{tool.desc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-pink-500 transition-colors" />
            </button>
          ))}
        </div>

        {/* 푸터 및 하단 광고 영역 */}
        <div className="p-6 mt-12 space-y-8">
          {/* 🚨 하단 광고 영역 (DAN-axhhPmNrEs472QSq) */}
          <div className="flex justify-center border-t border-slate-50 pt-6">
            <AdFit unit="DAN-axhhPmNrEs472QSq" width="320" height="50" />
          </div>

          <div className="flex flex-col items-center gap-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("허브 주소가 복사되었습니다!");
              }}
              className="flex items-center gap-2 text-slate-300 text-sm font-bold hover:text-slate-500 transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share INSTA CODE Hub
            </button>
            <p className="text-[10px] text-slate-200 font-bold uppercase tracking-[0.4em]">© INSTA CODE Lab 2026</p>
          </div>
        </div>

      </div>
    </div>
  );
}