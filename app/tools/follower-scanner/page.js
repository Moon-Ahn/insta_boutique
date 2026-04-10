"use client";

import React, { useState, useMemo, useEffect } from 'react';
import {
  Users, UserMinus, UserCheck, Ghost, Search,
  TrendingDown, RefreshCw, ChevronRight,
  Upload, Info, CheckCircle2, Timer, Palette
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import AdFit from "@/components/AdFit";

// --- 데이터 샘플 (기존 유지) ---
const INITIAL_USERS = [
  { id: 1, username: 'korea_traveler', name: '김여행', followers: 1200, following: 800, isFollowingBack: true, interactionScore: 85, profilePic: '✈️', lastActive: '1시간 전' },
  { id: 2, username: 'foodie_seoul', name: '맛점저', followers: 5400, following: 2100, isFollowingBack: false, interactionScore: 12, profilePic: '🍕', lastActive: '3일 전' },
  { id: 3, username: 'fitness_jace', name: '제이스', followers: 320, following: 150, isFollowingBack: true, interactionScore: 98, profilePic: '💪', lastActive: '방금 전' },
  { id: 4, username: 'ghost_user_99', name: 'Unknown', followers: 5, following: 1002, isFollowingBack: true, interactionScore: 0, profilePic: '👤', lastActive: '6개월 전' },
  { id: 5, username: 'coding_night', name: '밤샘코딩', followers: 850, following: 900, isFollowingBack: false, interactionScore: 45, profilePic: '💻', lastActive: '12시간 전' },
  { id: 6, username: 'daily_look_p', name: '데일리룩', followers: 15000, following: 300, isFollowingBack: false, interactionScore: 5, profilePic: '👗', lastActive: '1주 전' },
  { id: 7, username: 'minimal_life', name: '미니멀', followers: 210, following: 210, isFollowingBack: true, interactionScore: 70, profilePic: '🌿', lastActive: '2일 전' },
  { id: 8, username: 'marketing_king', name: '마케팅왕', followers: 4500, following: 5000, isFollowingBack: false, interactionScore: 2, profilePic: '📊', lastActive: '1개월 전' },
];

export default function FollowerAnalyzerPage() {
  const router = useRouter();
  const [step, setStep] = useState('upload');
  const [activeTab, setActiveTab] = useState('unfollowers');
  const [searchTerm, setSearchTerm] = useState('');
  const [progress, setProgress] = useState(0);
  const [adSeconds, setAdSeconds] = useState(10);

  const stats = useMemo(() => {
    const unfollowers = INITIAL_USERS.filter(u => !u.isFollowingBack);
    const fans = INITIAL_USERS.filter(u => u.isFollowingBack && u.following > 1000);
    const ghosts = INITIAL_USERS.filter(u => u.interactionScore < 10);
    return {
      total: INITIAL_USERS.length,
      unfollowers: unfollowers.length,
      fans: fans.length,
      ghosts: ghosts.length
    };
  }, []);

  const filteredUsers = useMemo(() => {
    let list = [...INITIAL_USERS];
    if (activeTab === 'unfollowers') list = list.filter(u => !u.isFollowingBack);
    if (activeTab === 'ghosts') list = list.filter(u => u.interactionScore < 15);
    if (activeTab === 'fans') list = list.filter(u => u.isFollowingBack);

    return list.filter(u =>
      u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [activeTab, searchTerm]);

  const handleFileUpload = (e) => {
    setStep('analyzing');
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => setStep('ad'), 500);
      }
    }, 50);
  };

  useEffect(() => {
    if (step === 'ad' && adSeconds > 0) {
      const timer = setTimeout(() => setAdSeconds(adSeconds - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [step, adSeconds]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-jua p-4 md:p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <header className="mb-12 flex flex-col items-center text-center relative pt-4">
          <button onClick={() => router.push('/')} className="absolute left-0 top-4 p-2 text-slate-400 hover:text-slate-900 transition-colors">
            <ChevronRight className="rotate-180 w-6 h-6" />
          </button>
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-2xl mb-4 shadow-xl">
            <Users className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none">Follower Analyzer</h1>
          <p className="text-slate-400 text-xs tracking-widest uppercase mt-2 font-bold">인스타 팔로워 분석기</p>
        </header>

        {step === 'upload' && (
          <div className="max-w-xl mx-auto animate-in fade-in duration-500">
            <div
              onClick={() => document.getElementById('file-input').click()}
              className="border-2 border-dashed border-slate-100 rounded-[3rem] p-12 text-center hover:border-pink-200 hover:bg-slate-50 transition-all cursor-pointer group mb-10 shadow-sm"
            >
              <input type="file" id="file-input" className="hidden" onChange={handleFileUpload} accept=".json" />
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Upload className="text-pink-500 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-2 italic uppercase">Analyze Start</h3>
              <p className="text-slate-400 text-sm mb-8">데이터 파일(.json)을 업로드하여 분석을 시작하세요.</p>
              <button className="bg-slate-900 text-white px-10 py-4 rounded-[1.5rem] font-black text-lg active:scale-95 transition-all shadow-xl uppercase">
                Select File
              </button>
            </div>

            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100/50">
              <div className="flex items-center gap-2 text-indigo-500 font-black mb-6 uppercase tracking-widest text-xs italic">
                <Info size={16} /> Data Download Guide
              </div>
              <div className="space-y-4">
                <div className="flex gap-4 group">
                  <div className="w-7 h-7 bg-white text-slate-300 group-hover:bg-slate-900 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 text-xs font-black transition-all border border-slate-100">1</div>
                  <p className="text-sm text-slate-400 font-medium">설정 &gt; 계정 센터 &gt; 내 정보 및 권한 &gt; <span className="text-slate-900 font-bold">내 정보 내보내기</span></p>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-7 h-7 bg-white text-slate-300 group-hover:bg-slate-900 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 text-xs font-black transition-all border border-slate-100">2</div>
                  <p className="text-sm text-slate-400 font-medium"><span className="text-slate-900 font-bold">'팔로워 및 팔로잉'</span> 항목 선택 후 다음 단계로 이동</p>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-7 h-7 bg-white text-slate-300 group-hover:bg-slate-900 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 text-xs font-black transition-all border border-slate-100">3</div>
                  <p className="text-sm text-slate-400 font-medium">형식을 <span className="text-pink-500 font-black underline underline-offset-4">JSON</span>으로 선택 후 파일 생성 요청</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'analyzing' && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in text-center">
            <RefreshCw className="w-16 h-16 text-pink-500 animate-spin mb-8" />
            <h2 className="text-3xl font-black mb-2 italic uppercase tracking-tighter text-slate-900">Calculating...</h2>
            <p className="text-slate-400 mb-10 text-sm">계정 매칭 및 활동 지수를 분석하고 있습니다.</p>
            <div className="w-64 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-slate-900 transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="mt-4 text-sm font-black text-slate-900">{progress}%</p>
          </div>
        )}

        {step === 'ad' && (
          <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex items-center justify-center p-6">
            <div className="max-w-sm w-full bg-white border border-slate-50 rounded-[3rem] overflow-hidden shadow-2xl relative">
              <div className="p-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 relative">
                   <Timer className="text-pink-500 w-8 h-8" />
                   <div className="absolute inset-0 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <h3 className="text-2xl font-black mb-2 italic uppercase">Almost Done</h3>
                <p className="text-slate-400 mb-8 text-sm">분석 결과가 {adSeconds}초 후에 공개됩니다.</p>

                {/* 🚨 300x250 광고 영역 */}
                <div className="w-full flex justify-center items-center py-4 overflow-visible">
                  <div className="w-[300px] h-[250px] flex items-center justify-center overflow-visible">
                    <AdFit unit="DAN-SZOJBBnjob3QqBA6" width="300" height="250" />
                  </div>
                </div>

                {adSeconds === 0 && (
                  <button onClick={() => setStep('dashboard')} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg animate-bounce">
                    결과 보기
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 'dashboard' && (
          <main className="animate-in slide-in-from-bottom-6 duration-700 pb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className={`p-6 rounded-[2rem] border ${activeTab === 'all' ? 'bg-slate-900 text-white shadow-xl scale-105' : 'bg-white border-slate-50'}`}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">총 팔로워</span>
                  <Users size={20} className={activeTab === 'all' ? 'text-pink-500' : 'text-slate-200'} />
                </div>
                <div className="text-4xl font-black italic tracking-tighter leading-none">1,248</div>
              </div>
              <StatCard title="나를 언팔함" value={stats.unfollowers} icon={<UserMinus size={20} />} onClick={() => setActiveTab('unfollowers')} active={activeTab === 'unfollowers'} isWarning />
              <StatCard title="유령 계정" value={stats.ghosts} icon={<Ghost size={20} />} onClick={() => setActiveTab('ghosts')} active={activeTab === 'ghosts'} isWarning />
              <StatCard title="소통 찐팬" value={stats.fans} icon={<UserCheck size={20} />} onClick={() => setActiveTab('fans')} active={activeTab === 'fans'} />
            </div>

            <div className="bg-white border border-slate-50 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/30">
                <div className="flex bg-white p-1.5 rounded-2xl w-full md:w-auto border border-slate-50 shadow-sm">
                  <TabButton active={activeTab === 'unfollowers'} onClick={() => setActiveTab('unfollowers')} label="언팔로워" />
                  <TabButton active={activeTab === 'ghosts'} onClick={() => setActiveTab('ghosts')} label="유령 계정" />
                  <TabButton active={activeTab === 'fans'} onClick={() => setActiveTab('fans')} label="찐팬" />
                </div>
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input
                    type="text"
                    placeholder="사용자 검색..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-50 rounded-2xl py-3 pl-12 pr-4 text-sm focus:border-pink-200 outline-none"
                  />
                </div>
              </div>

              <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-50">
                {filteredUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl border border-slate-100 group-hover:rotate-6 transition-transform">
                        {user.profilePic}
                      </div>
                      <div>
                        <h3 className="font-black text-base text-slate-800 tracking-tight">@{user.username}</h3>
                        <p className="text-xs text-slate-400 font-bold">{user.name} • {user.followers.toLocaleString()} Followers</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-pink-500 font-black text-xs italic mb-1">{user.interactionScore}%</div>
                      <p className="text-[10px] text-slate-300 font-black uppercase tracking-tighter">{user.lastActive}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setStep('upload')} className="w-full mt-10 py-4 text-slate-300 font-bold hover:text-slate-900 transition-colors uppercase tracking-widest text-xs">Reset Analysis</button>
          </main>
        )}
      </div>
    </div>
  );
}

// 하위 컴포넌트들
const StatCard = ({ title, value, icon, onClick, active, isWarning }) => (
  <div onClick={onClick} className={`p-6 rounded-[2rem] cursor-pointer transition-all border ${active ? 'bg-slate-900 text-white shadow-xl scale-105' : 'bg-white border-slate-50 text-slate-900 hover:border-pink-100 shadow-sm'}`}>
    <div className="flex justify-between items-center mb-4">
      <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'text-slate-400' : 'text-slate-300'}`}>{title}</span>
      <div className={`${active ? 'text-pink-500' : isWarning ? 'text-rose-500' : 'text-slate-200'}`}>{icon}</div>
    </div>
    <div className="text-4xl font-black italic tracking-tighter leading-none">{value}</div>
  </div>
);

const TabButton = ({ active, onClick, label }) => (
  <button onClick={onClick} className={`px-6 py-2 rounded-xl text-xs font-black transition-all flex-1 md:flex-none ${active ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}>
    {label}
  </button>
);