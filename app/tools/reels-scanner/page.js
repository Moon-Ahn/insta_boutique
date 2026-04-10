"use client";

import React, { useState, useEffect } from 'react';
import {
  Zap, Instagram, Link, User, Check,
  ChevronRight, RefreshCw, Download, Share2,
  Info, Sparkles, Lightbulb, ArrowUpCircle
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdFit from "@/components/AdFit";

export default function ReelsScannerPage() {
  const router = useRouter();
  const [step, setStep] = useState('setup');
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [checks, setChecks] = useState({ hook: false, audio: false });
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [score, setScore] = useState(0);
  const [rank, setRank] = useState('');
  const [advice, setAdvice] = useState('');

  const extractReelsId = (url) => {
    if (!url) return null;
    const regex = /\/(?:reels|reel|p)\/([A-Za-z0-9_-]+)/;
    const match = url.match(regex);
    const id = match ? match[1] : null;
    return (id && id.length >= 9) ? id : null;
  };

  const getViralAdvice = (score, checks) => {
    if (score >= 90) {
      return "현재 완벽한 상태입니다! 댓글 반응에 빠르게 대답하며 공유를 유도하세요. 지금 바로 업로드하기 가장 좋은 타이밍입니다.";
    } else if (score >= 75) {
      return `점수가 높네요! ${!checks.audio ? '지금 사용한 오디오보다 조금 더 트렌디한 추천 음악으로 교체하면' : '영상 중간에 시청자가 멈칫할 만한 자막을 추가하면'} 90점 돌파가 가능합니다.`;
    } else if (score >= 55) {
      return "잠재력이 보입니다. 하지만 초반 후킹이 약할 수 있어요. 첫 1.5초에 가장 자극적이거나 궁금증을 유발하는 장면을 배치해 보세요.";
    } else {
      return "알고리즘 노출을 위해 대대적인 수정이 필요합니다. 고화질 촬영은 필수이며, 인기 릴스들의 초반 3초 편집 방식을 벤치마킹해 보세요.";
    }
  };

  const startAnalysis = () => {
    if (!url.includes('instagram.com')) {
      alert('올바른 릴스 링크를 입력해주세요!');
      return;
    }
    const reelsId = extractReelsId(url);
    if (!reelsId) {
      alert('유효하지 않은 릴스 ID입니다.');
      return;
    }

    setStep('loading');
    setLogs([]); // 로그 초기화

    const simulationLogs = [
      `> 게이트웨이 연결 중...`,
      `> 릴스 ID 감지: ${reelsId}`,
      `> 메타데이터 스캔 중...`,
      `> 초반 2초 후킹 분석...`,
      `> 오디오 트렌드 대조...`,
      `> 바이럴 확률 시뮬레이션...`,
      `> 분석 리포트 산출 완료`
    ];

    let i = 0;
    // 🚨 10초(10,000ms)를 로그 개수(7개)로 나누어 약 1430ms로 설정
    const interval = setInterval(() => {
      if (i < simulationLogs.length) {
        setLogs(prev => [...prev, simulationLogs[i]]);
        setProgress(((i + 1) / simulationLogs.length) * 100);
        i++;
      } else {
        clearInterval(interval);

        // 최종 점수 계산 로직
        let finalScore = 48;
        if (checks.hook) finalScore += 18;
        if (checks.audio) finalScore += 15;
        let idSum = 0;
        for(let j=0; j<reelsId.length; j++) idSum += reelsId.charCodeAt(j);
        finalScore += (idSum % 18);
        finalScore = Math.min(finalScore, 99);

        setScore(finalScore);

        let finalRank = "심폐소생술 필요";
        if (finalScore >= 90) finalRank = "알고리즘의 간택";
        else if (finalScore >= 75) finalRank = "떡상 대기 유망주";
        else if (finalScore >= 55) finalRank = "잠재력 충분함";
        setRank(finalRank);

        setAdvice(getViralAdvice(finalScore, checks));
        setStep('result');
      }
    }, 1430);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-jua p-4">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        <header className="pt-10 mb-10 text-center relative">
          <button onClick={() => router.push('/')} className="absolute left-0 top-12 p-2 text-slate-400">
            <ChevronRight className="rotate-180 w-6 h-6" />
          </button>
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-2xl mb-4 shadow-xl">
            <Zap className="text-white w-8 h-8 fill-current" />
          </div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">Reels Scanner</h1>
          <p className="text-slate-400 text-[10px] tracking-[0.3em] uppercase mt-1">AI Viral Probability</p>
        </header>

        {step === 'setup' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-slate-50 p-8 rounded-[2.5rem] space-y-6 border border-slate-100">
              <div className="space-y-4">
                <input type="text" placeholder="릴스 링크 붙여넣기" value={url} onChange={(e)=>setUrl(e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-5 text-sm outline-none shadow-sm" />
                <input type="text" placeholder="@your_id" value={username} onChange={(e)=>setUsername(e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-5 text-sm outline-none shadow-sm" />
              </div>
              <div className="space-y-3">
                {[{id:'hook', label:'초반 2초 후킹'}, {id:'audio', label:'인기 급상승 음악'}].map(item => (
                  <button key={item.id} onClick={()=>setChecks(p=>({...p,[item.id]:!p[item.id]}))} className="w-full flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 transition-all">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${checks[item.id] ? 'bg-pink-500' : 'bg-slate-100'}`}>
                      {checks[item.id] && <Check className="text-white w-4 h-4" />}
                    </div>
                    <span className="text-sm font-bold text-slate-600">{item.label}</span>
                  </button>
                ))}
              </div>
              <button onClick={startAnalysis} className="w-full py-6 rounded-[2rem] font-black text-xl text-white bg-slate-900 shadow-xl active:scale-95 transition-all">분석 시작하기</button>
            </div>
            {/* 하단 띠 배너 광고 */}
            <div className="flex justify-center"><AdFit unit="DAN-nFTYhy0aNJA2tDnA" width="320" height="50" /></div>
          </div>
        )}

        {step === 'loading' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in">
            <div className="w-full max-w-xs h-2 bg-slate-100 rounded-full overflow-hidden mb-10">
              <div className="h-full bg-slate-900 transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <h2 className="text-2xl font-black mb-6 italic uppercase tracking-tighter text-slate-900">Scanning Pixels...</h2>

            {/* 🚨 300x250 고수익 광고 영역 (짤림 방지 컨테이너 적용) */}
            <div className="w-full flex justify-center items-center py-4 overflow-visible mb-6">
              <div className="w-[300px] h-[250px] flex items-center justify-center overflow-visible bg-slate-50 rounded-3xl border border-slate-100 shadow-inner">
                <AdFit unit="DAN-SZOJBBnjob3QqBA6" width="300" height="250" />
              </div>
            </div>

            <div className="w-full max-w-xs bg-slate-900 rounded-3xl p-6 text-left h-32 overflow-y-auto shadow-2xl">
              {logs.map((log, i) => (
                <div key={i} className="text-pink-500 font-mono text-[10px] mb-2 uppercase tracking-tighter italic animate-pulse">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-50 overflow-hidden mb-6">
              <div className="p-10 text-center">
                <span className="bg-slate-900 text-white text-[10px] px-4 py-1.5 rounded-full font-black uppercase italic mb-8 inline-block">Analysis Report</span>
                <p className="text-pink-500 font-black text-xs tracking-widest mb-2 uppercase">@{username || 'anonymous'}</p>
                <h3 className="text-3xl font-black tracking-tighter italic mb-10 text-slate-900">{rank}</h3>

                <div className="relative w-48 h-48 mx-auto mb-10">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="96" cy="96" r="88" stroke="#f1f5f9" strokeWidth="14" fill="transparent" />
                    <circle cx="96" cy="96" r="88" stroke="#ec4899" strokeWidth="14" fill="transparent" strokeDasharray="553" strokeDashoffset={553 - (score / 100) * 553} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-black text-slate-900 tracking-tighter">{score}%</span>
                    <span className="text-[10px] font-bold text-slate-300 uppercase mt-2 tracking-widest">Viral Score</span>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-[2rem] p-8 text-left relative overflow-hidden mb-6 shadow-xl">
                  <div className="absolute -right-4 -top-4 opacity-10">
                    <Lightbulb size={100} color="white" />
                  </div>
                  <h5 className="text-pink-400 font-bold text-xs uppercase mb-3 flex items-center gap-2 italic tracking-widest">
                    <ArrowUpCircle size={16} /> Algorithm Tip
                  </h5>
                  <p className="text-slate-300 leading-relaxed text-sm font-medium relative z-10">
                    {advice}
                  </p>
                </div>
              </div>

              <div className="p-8 bg-slate-50/50 flex flex-col gap-3 border-t border-slate-50">
                <button className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <Download size={20} /> 결과 저장하기
                </button>
                <button onClick={() => setStep('setup')} className="w-full py-4 text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors">
                  다른 링크 분석하기
                </button>
              </div>
            </div>
            <div className="flex justify-center"><AdFit unit="DAN-nFTYhy0aNJA2tDnA" width="320" height="50" /></div>
          </div>
        )}
      </div>
    </div>
  );
}