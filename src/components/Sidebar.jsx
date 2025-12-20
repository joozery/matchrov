import { useState, useEffect } from 'react';
import {
  IoDiamond,
  IoHeart,
  IoStar,
  IoFlash,
  IoNotifications,
  IoSettings,
  IoGameController,
  IoArrowUndo,
  IoAdd,
  IoChevronBack,
  IoChevronForward
} from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

function Sidebar({
  onCollapseChange,
  onViewChange,
  activeView = 'match',
  onChatSelect,
  currentDiamonds = 0,
  inventory = { rewinds: 0, likes: 0, superLikes: 0 },
  isMobile = false,
  isOpen = false,
  onClose,
  userProfile = { name: 'Guest', rank: 'Bronze' }
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const navigate = useNavigate();

  // Sync collision state with parent
  useEffect(() => {
    if (onCollapseChange) {
      onCollapseChange(isCollapsed);
    }
  }, [isCollapsed, onCollapseChange]);

  // Chat data
  const chats = [
    { id: 1, name: "Sarah", avatar: "/profile-2.jpg", message: "Hey! Want to play?", time: "2m", unread: 2, online: true },
    { id: 2, name: "Mike", avatar: "/profile-3.jpg", message: "GG! Great match", time: "15m", unread: 0, online: true },
    { id: 3, name: "Luna", avatar: "/profile-4.jpg", message: "Thanks for tips!", time: "1h", unread: 1, online: false },
    { id: 4, name: "Alex", avatar: "/profile-5.jpg", message: "See you next game", time: "3h", unread: 0, online: false },
    { id: 5, name: "Emma", avatar: "/profile-6.jpg", message: "Let's team up!", time: "5h", unread: 0, online: true }
  ];

  const handleNavClick = (view) => {
    console.log('Navigating to:', view);
    // Use navigate for routing
    navigate(`/${view}`);
    if (isMobile && onClose) onClose();
  }

  const handleChatClick = (chat) => {
    setSelectedChatId(chat.id);
    if (onChatSelect) {
      onChatSelect(chat);
    }
    if (isMobile && onClose) {
      onClose();
    }
  };

  const getTranslateClass = () => {
    if (!isMobile) return 'translate-x-0';
    return isOpen ? 'translate-x-0' : '-translate-x-full';
  };

  // Width Styling: Match the reference image's spacious look
  const sidebarWidth = isMobile ? '85%' : (isCollapsed ? '80px' : '540px');

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`h-screen bg-[#0f1117] fixed left-0 top-0 shadow-2xl transition-all duration-300 ease-in-out z-50 border-r border-white/5 flex flex-col ${getTranslateClass()}`}
        style={{ width: sidebarWidth, maxWidth: '540px' }}
      >

        {/* Toggle Button - Desktop Only */}
        {!isMobile && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-10 w-6 h-6 bg-[#3b82f6] border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all z-50 shadow-lg"
          >
            {isCollapsed ? <IoChevronForward size={14} /> : <IoChevronBack size={14} />}
          </button>
        )}


        {/* LOGO HEADER */}
        <div className="h-20 flex items-center px-6 border-b border-white/5 relative bg-[#13151f]/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 w-full">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-xl flex items-center justify-center shadow-lg shadow-accent-purple/20 shrink-0 animate-pulse-slow">
              <IoGameController className="text-white text-xl" />
            </div>
            {(!isCollapsed || isMobile) && (
              <div className="flex flex-col animate-fade-in group cursor-pointer" onClick={() => handleNavClick('match')}>
                <span className="font-black text-xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">
                  GamiCon
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent-cyan font-bold">
                  Find Your Duo
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 1. HEADER PROFILE */}
        <div className="flex items-center justify-between p-6 pb-2">
          {(!isCollapsed || isMobile) ? (
            <div className="flex items-center gap-4 animate-fade-in">
              <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-br from-accent-purple to-accent-cyan relative group">
                <img src="/profile-1.jpg" alt="User" className="w-full h-full rounded-full border-2 border-[#0f1117] object-cover" />
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-[#0f1117] rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{userProfile.name}</h3>
                <span className="px-3 py-0.5 bg-[#5b4eff]/20 text-[#5b4eff] text-xs rounded-full font-bold border border-[#5b4eff]/20 tracking-wide">
                  {userProfile.rank || 'Member'}
                </span>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 mx-auto rounded-full bg-accent-purple flex items-center justify-center">
              <span className="font-bold text-white text-lg">{userProfile.name?.charAt(0)}</span>
            </div>
          )}

          {(!isCollapsed || isMobile) && (
            <div className="flex gap-2 animate-fade-in">
              <button className="w-10 h-10 rounded-full bg-[#1f2333] hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors relative">
                <IoNotifications size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button onClick={() => handleNavClick('settings')} className="w-10 h-10 rounded-full bg-[#1f2333] hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <IoSettings size={20} />
              </button>
            </div>
          )}
        </div>

        {/* 2. RESOURCE BAR */}
        {(!isCollapsed || isMobile) && (
          <div className="grid grid-cols-5 gap-3 px-6 py-4 animate-fade-in">
            {/* Diamonds (Takes 3/5) */}
            <div
              onClick={() => {
                console.log('Diamond card clicked!');
                handleNavClick('topup');
              }}
              className="col-span-3 bg-accent-cyan rounded-2xl p-3 px-4 flex items-center justify-between cursor-pointer hover:brightness-110 transition-all shadow-lg shadow-accent-cyan/20 group relative overflow-hidden"
            >
              <div className="text-[#0f1117] relative z-10 pointer-events-none">
                <div className="flex items-center gap-2 font-black text-2xl">
                  <IoDiamond className="text-[#0f1117]" />
                  {currentDiamonds.toLocaleString()}
                </div>
                <span className="text-[10px] font-black tracking-widest opacity-60">BALANCE</span>
              </div>
              <div className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center text-[#0f1117] group-hover:scale-110 transition-transform relative z-10 pointer-events-none">
                <IoAdd size={20} />
              </div>
              {/* Shine FX */}
              <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-shine pointer-events-none"></div>
            </div>

            {/* Inventory (Takes 2/5) */}
            <div className="col-span-2 bg-[#1f2333] rounded-2xl p-3 flex items-center justify-around border border-white/5">
              <div className="flex flex-col items-center gap-1 group cursor-pointer" title="Rewinds">
                <IoArrowUndo className="text-gray-400 group-hover:text-white transition-colors" size={18} />
                <span className="text-white font-bold text-xs">{inventory.rewinds}</span>
              </div>
              <div className="flex flex-col items-center gap-1 group cursor-pointer" title="Super Likes">
                <IoHeart className="text-gray-400 group-hover:text-accent-red transition-colors" size={18} />
                <span className="text-white font-bold text-xs">{inventory.likes}</span>
              </div>
              <div className="flex flex-col items-center gap-1 group cursor-pointer" title="Boosts">
                <IoStar className="text-gray-400 group-hover:text-accent-gold transition-colors" size={18} />
                <span className="text-white font-bold text-xs">{inventory.superLikes}</span>
              </div>
            </div>
          </div>
        )}

        {/* 3. TABS */}
        {(!isCollapsed || isMobile) && (
          <div className="px-6 mb-4 animate-fade-in">
            <div className="bg-[#1f2333] p-1.5 rounded-xl grid grid-cols-3 border border-white/5 relative">
              {[
                { id: 'match', label: 'จับคู่' },
                { id: 'messages', label: 'ข้อความ', badge: 5 },
                { id: 'lobby', label: 'ล็อบบี้' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id)}
                  className={`py-2.5 text-xs font-bold rounded-lg transition-all relative z-10 ${activeView === tab.id
                    ? 'bg-[#2d3248] text-white shadow-lg border border-white/5'
                    : 'text-gray-500 hover:text-gray-300'
                    }`}
                >
                  {tab.label}
                  {tab.badge && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-pink rounded-full border border-[#1f2333]"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 4. SCROLL CONTENT */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 space-y-4 pb-6">

          {/* MESSAGES VIEW - Chat List */}
          {activeView === 'messages' && (!isCollapsed || isMobile) && (
            <div className="space-y-2 animate-fade-in">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">แชท</h3>
                <button className="w-10 h-10 rounded-full bg-accent-cyan hover:bg-accent-cyan/80 flex items-center justify-center text-white transition-colors">
                  <IoAdd size={20} />
                </button>
              </div>

              {chats.map(chat => (
                <div
                  key={chat.id}
                  onClick={() => handleChatClick(chat)}
                  className={`p-3 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group flex items-center gap-3 ${selectedChatId === chat.id ? 'bg-white/5' : ''
                    }`}
                >
                  <div className="relative shrink-0">
                    <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                    {chat.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f1117]"></div>
                    )}
                    {chat.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent-pink rounded-full flex items-center justify-center text-[10px] font-bold text-white">
                        {chat.unread}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-white text-sm">{chat.name}</h4>
                      <span className="text-[10px] text-gray-500">{chat.time}</span>
                    </div>
                    <p className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors">
                      {chat.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* DEFAULT VIEW - Dashboard Cards */}
          {activeView !== 'messages' && (!isCollapsed || isMobile) && (
            <>
              {/* Daily Task Card */}
              <div className="bg-[#1f2333] rounded-2xl p-4 border border-white/5 relative overflow-hidden group hover:border-accent-cyan/30 transition-colors animate-fade-in cursor-pointer" onClick={() => handleNavClick('quiz')}>
                <div className="flex justify-between items-start mb-3 relative z-10">
                  <div className="flex gap-3">
                    <IoFlash className="text-accent-cyan" size={24} />
                    <div>
                      <h4 className="font-bold text-white text-sm">สปินรายวัน</h4>
                      <p className="text-[10px] text-gray-400">ป้ายยาวันละนิดจิตแจ่มใส</p>
                    </div>
                  </div>
                  <span className="bg-gradient-to-r from-accent-cyan to-blue-500 text-[10px] font-bold px-2 py-1 rounded-lg text-white shadow-lg">ฟรี</span>
                </div>

                <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-2 relative z-10">
                  <span>ความคืบหน้า</span>
                  <span>0/5</span>
                </div>
                {/* Progress Bar */}
                <div className="h-2 w-full bg-black/40 rounded-full mb-4 relative z-10 overflow-hidden">
                  <div className="h-full w-[0%] bg-accent-cyan rounded-full transition-all duration-500 group-hover:w-[20%]"></div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNavClick('shop');
                  }}
                  className="w-full py-3 rounded-xl bg-[#2d3248] border border-white/5 group-hover:bg-[#353b54] text-xs font-bold text-accent-cyan flex items-center justify-center gap-2 transition-all relative z-10"
                >
                  <IoArrowUndo className="rotate-180" /> อัพเกรดเป็นพรีเมียม
                </button>

                {/* Bg Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-cyan/5 rounded-full blur-3xl group-hover:bg-accent-cyan/10 transition-colors"></div>
              </div>

              {/* Minigame Button */}
              <button
                onClick={() => handleNavClick('minigame')}
                className="w-full bg-[#1b3a29] hover:bg-[#234933] border border-[#2e6844] text-[#4ade80] py-4 rounded-2xl font-black tracking-[0.1em] flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-lg shadow-green-900/20 group animate-fade-in"
              >
                <IoGameController size={24} className="group-hover:rotate-12 transition-transform" /> PLAY MINIGAME
              </button>

              {/* Reveal Likes Card */}
              <div
                onClick={() => handleNavClick('revealLikes')}
                className="bg-gradient-to-r from-[#2a1f3d] to-[#3d2b1f] border border-white/5 rounded-2xl p-1 relative overflow-hidden cursor-pointer hover:border-accent-purple/40 transition-all animate-fade-in"
              >
                <div className="bg-black/20 backdrop-blur-sm p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center relative overflow-hidden">
                      <img src="/profile-2.jpg" className="w-full h-full object-cover opacity-50 blur-[2px]" alt="Mystery" />
                    </div>
                    <div>
                      <h4 className="text-accent-gold font-black text-sm">5+ ไลค์</h4>
                      <p className="text-[10px] text-gray-400">ดูว่าใครถูกใจคุณ!</p>
                    </div>
                  </div>
                  <button className="bg-accent-gold text-black font-bold px-3 py-1.5 rounded-lg text-xs hover:scale-105 transition-transform flex items-center gap-1">
                    <IoFlash size={12} /> เปิดเผย
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* 5. FOOTER STATS */}
        {(!isCollapsed || isMobile) && (
          <div className="p-6 mt-auto border-t border-white/5 animate-fade-in">
            <p className="text-[10px] font-bold text-gray-500 mb-3 uppercase tracking-wider">สถิติด่วน</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1f2333] p-3 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <p className="text-[10px] text-gray-400 mb-1">ดูโปรไฟล์</p>
                <p className="text-xl font-bold text-accent-cyan">234</p>
              </div>
              <div className="bg-[#1f2333] p-3 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <p className="text-[10px] text-gray-400 mb-1">จับคู่</p>
                <p className="text-xl font-bold text-accent-purple">12</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default Sidebar;
