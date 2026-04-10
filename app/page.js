"use client";

import React from 'react';
import { Palette, Zap, Scan, Users, Smile, Share2, ChevronRight, Sparkles } from 'lucide-react';
import AdFit from "@/components/AdFit";
import { useRouter } from 'next/navigation'; // 네비게이션 추가

// ... 기존 import 생략
export default function InstaBoutiqueHub() {
  const router = useRouter();

  const tools = [
    {
      id: 1,
      title: "인스타그램 색감 진단기",
      desc: "내 피드의 메인 컬러와 무드를 AI로 분석합니다.",
      icon: <Palette className="w-6 h-6 text-pink-500" />,
      tag: "Popular",
      path: "/tools/color-diagnosis"
    },
    {
      id: 2,
      title: "인스타 릴스 스캐너",
      desc: "트렌드 알고리즘을 실시간 스캔합니다.",
      icon: <Scan className="w-6 h-6 text-purple-600" />,
      tag: "Trend",
      path: "/tools/reels-scanner" // 경로 연결!
    },
    {
      id: 3,
      title: "인스타 팔로워 분석기", // 명칭 변경
      desc: "언팔로워와 유령 계정을 정밀하게 추적합니다.",
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      tag: "Update",
      path: "/tools/follower-scanner"
    },
    {
      id: 4,
      title: "인스타 스토리 스티커",
      desc: "조회수를 높여주는 감성적인 커스텀 스티커 소스",
      icon: <Smile className="w-6 h-6 text-orange-500" />,
      tag: "Update",
      path: "/tools/story-sticker" // 경로 연결
    }
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-jua">
      <div className="w-full max-w-md bg-white min-h-[800px] flex flex-col relative border border-slate-50 shadow-sm">

        {/* Header 영역 생략 (기존과 동일) */}
        <div className="pt-20 pb-12 px-6 text-center">
          <div className="inline-block p-1 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 mb-6">
            <div className="bg-white p-4 rounded-full"><Sparkles className="w-10 h-10 text-slate-800" /></div>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 italic uppercase">INSTA BOUTIQUE</h1>
          <p className="text-slate-400 font-medium text-xs tracking-[0.2em] uppercase">Premium Tools for Creators</p>
        </div>

        {/* 메인 도구 리스트 */}
        <div className="flex-1 px-6 space-y-5">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => tool.path !== "#" && router.push(tool.path)} // 클릭 시 이동 로직
              className="w-full bg-white border border-slate-100 p-6 rounded-[2rem] flex items-center gap-5 hover:border-pink-200 transition-all active:scale-95 group shadow-sm"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-pink-50 transition-colors">
                {tool.icon}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-black text-xl text-slate-800">{tool.title}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-400 uppercase tracking-tighter">{tool.tag}</span>
                </div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{tool.desc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-pink-500" />
            </button>
          ))}
        </div>

        {/* Footer (생략) */}
      </div>
    </div>
  );
}