import { useState } from 'react';
import {
  IoDiamond,
  IoFlame,
  IoHeart,
  IoStar,
  IoFlash,
  IoSparkles,
  IoNotifications,
  IoSettings,
  IoTrendingUp,
  IoCheckmarkCircle,
  IoChevronBack,
  IoChevronForward,
  IoMenu,
  IoGameController
} from 'react-icons/io5';

function Sidebar({ onCollapseChange, onViewChange, activeView = 'match', onChatSelect }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [stats, setStats] = useState({
    diamonds: 0,
    streak: 0,
    likes: 0,
    stars: 0
  });
  const [dailySwipes, setDailySwipes] = useState(0);
  const maxSwipes = 5;

  const chats = [
    { id: 1, name: "Sarah", avatar: "/profile-2.jpg", message: "Hey! Want to play?", time: "2m", unread: 2, online: true },
    { id: 2, name: "Mike", avatar: "/profile-3.jpg", message: "GG! Great match", time: "15m", unread: 0, online: true },
    { id: 3, name: "Luna", avatar: "/profile-4.jpg", message: "Thanks for tips!", time: "1h", unread: 1, online: false },
    { id: 4, name: "Alex", avatar: "/profile-5.jpg", message: "See you next game", time: "3h", unread: 0, online: false },
    { id: 5, name: "Emma", avatar: "/profile-6.jpg", message: "Let's team up!", time: "5h", unread: 0, online: true }
  ];

  const handleChatClick = (chat) => {
    setSelectedChatId(chat.id);
    if (onChatSelect) {
      onChatSelect(chat);
    }
  };

  const handleToggleCollapse = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    if (onCollapseChange) {
      onCollapseChange(newState);
    }
  };

  const handleAddDiamonds = () => {
    setStats(prev => ({ ...prev, diamonds: prev.diamonds + 10 }));
  };

  const handleRevealLikes = () => {
    if (onViewChange) {
      onViewChange('revealLikes');
    }
  };

  const handleTabChange = (tab) => {
    if (onViewChange) {
      onViewChange(tab);
    }
    console.log(`Switched to ${tab} tab`);
  };

  const handleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const handleSettings = () => {
    if (onViewChange) {
      onViewChange('settings');
    }
  };

  const handleEditProfile = () => {
    if (onViewChange) {
      onViewChange('editProfile');
    }
  };

  return (
    <>
      {/* Sidebar Container */}
      <div
        className={`h-screen bg-gradient-to-b from-[#0f1117] via-[#13151f] to-[#0f1117] fixed left-0 top-0 shadow-2xl transition-all duration-300 ease-in-out z-40 border-r border-white/5 flex flex-col ${isCollapsed ? 'w-20' : 'w-70'
          }`}
        style={{ width: isCollapsed ? '80px' : '340px' }}
      >
        {/* Toggle Button - Outside Scroll Area */}
        <button
          onClick={handleToggleCollapse}
          className="absolute -right-5 top-9 w-10 h-10 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all border-4 border-[#1a1d2e] z-[100]"
        >
          {isCollapsed ? <IoChevronForward size={18} /> : <IoChevronBack size={18} />}
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-5 flex flex-col gap-5 custom-scrollbar">

          {/* Collapsed View - Icons Only */}
          {isCollapsed ? (
            <div className="flex flex-col items-center gap-4 w-full pt-4">
              {/* Avatar */}
              <div className="relative group mb-2">
                <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-accent-purple shadow-lg shadow-accent-purple/30 cursor-pointer hover:border-accent-cyan transition-all">
                  <img src="/avatar.png" alt="User Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0f1117] animate-pulse"></div>
              </div>

              {/* Divider */}
              <div className="w-8 h-px bg-white/10"></div>

              {/* Stats Icons - Centered */}
              <div className="flex flex-col gap-3 w-full items-center">
                <div className="relative w-11 h-11 bg-gradient-to-br from-accent-cyan/15 to-accent-cyan/5 border border-accent-cyan/25 rounded-xl flex items-center justify-center text-accent-cyan hover:scale-110 transition-all cursor-pointer group">
                  <IoDiamond size={18} />
                </div>
                <div className="relative w-11 h-11 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-[#ff6b4a] hover:scale-110 transition-all cursor-pointer">
                  <IoFlame size={18} />
                </div>
                <div className="relative w-11 h-11 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-accent-pink hover:scale-110 transition-all cursor-pointer">
                  <IoHeart size={18} />
                </div>
                <div className="relative w-11 h-11 bg-white/3 border border-white/5 rounded-xl flex items-center justify-center text-accent-gold hover:scale-110 transition-all cursor-pointer">
                  <IoStar size={18} />
                </div>
              </div>

              {/* Divider */}
              <div className="w-8 h-px bg-white/10"></div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 w-full items-center">
                <button
                  onClick={handleNotifications}
                  className="relative w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-cyan transition-all"
                >
                  <IoNotifications size={20} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white border-2 border-[#0f1117]">
                    3
                  </span>
                </button>

                <button
                  onClick={handleSettings}
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-cyan transition-all hover:rotate-90"
                >
                  <IoSettings size={20} />
                </button>
              </div>
            </div>
          ) : (
            /* Expanded View - Full Content */
            <>
              {/* User Profile Section */}
              <div className="relative group cursor-pointer" onClick={handleEditProfile}>
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-white/5 to-white/3 rounded-2xl border border-white/10 transition-all duration-300 hover:from-white/8 hover:to-white/5 hover:border-accent-cyan/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent-cyan/20">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent-purple shadow-lg shadow-accent-purple/30 flex-shrink-0 transition-all duration-300 group-hover:border-accent-cyan group-hover:shadow-accent-cyan/40">
                      <img src="/avatar.png" alt="User Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-primary animate-pulse"></div>
                    <div className="absolute -top-1 -right-1 bg-gradient-to-r from-accent-gold to-yellow-500 text-primary text-xs font-bold px-2 py-0.5 rounded-full shadow-lg">
                      28
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white tracking-tight">TestUser01</h3>
                      <IoCheckmarkCircle size={16} className="text-accent-cyan" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium mb-2">ผู้ใช้ทดสอบ</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple w-3/4 rounded-full"></div>
                      </div>
                      <span className="text-xs text-accent-cyan font-bold">75%</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleNotifications}
                      className="relative w-10 h-10 rounded-xl bg-white/5 text-gray-400 flex items-center justify-center border border-white/5 transition-all hover:bg-white/10 hover:text-accent-cyan hover:border-accent-cyan/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-cyan/20"
                    >
                      <IoNotifications size={20} />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white border-2 border-primary">
                        3
                      </span>
                    </button>
                    <button
                      onClick={handleSettings}
                      className="w-10 h-10 rounded-xl bg-white/5 text-gray-400 flex items-center justify-center border border-white/5 transition-all hover:bg-white/10 hover:text-accent-cyan hover:border-accent-cyan/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-cyan/20 hover:rotate-90"
                    >
                      <IoSettings size={20} />
                    </button>
                  </div>
                </div>

                {showNotifications && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#2a2f45] rounded-xl border border-white/10 shadow-2xl p-3 z-50 animate-fade-in">
                    <div className="text-xs font-bold text-gray-400 mb-2">การแจ้งเตือน</div>
                    <div className="space-y-2">
                      <div className="p-2 bg-accent-cyan/10 rounded-lg border border-accent-cyan/20">
                        <p className="text-xs text-white font-semibold">จับคู่สำเร็จ! 🎉</p>
                        <p className="text-[10px] text-gray-400">Sarah ถูกใจคุณกลับ</p>
                      </div>
                      <div className="p-2 bg-white/5 rounded-lg">
                        <p className="text-xs text-white font-semibold">โบนัสรายวันพร้อม</p>
                        <p className="text-[10px] text-gray-400">รับรางวัลของคุณ</p>
                      </div>
                      <div className="p-2 bg-white/5 rounded-lg">
                        <p className="text-xs text-white font-semibold">เลเวลอัพ! 🎊</p>
                        <p className="text-[10px] text-gray-400">คุณถึงเลเวล 28 แล้ว</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-4 gap-2">
                <div className="relative bg-gradient-to-br from-accent-cyan/15 to-accent-cyan/5 border border-accent-cyan/25 rounded-xl p-2.5 flex flex-col items-center gap-1 transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-accent-cyan/20 overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative flex items-center justify-center text-accent-cyan drop-shadow-lg">
                    <IoDiamond size={18} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="relative text-lg font-bold text-white leading-none">{stats.diamonds}</div>
                  <button
                    onClick={handleAddDiamonds}
                    className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-accent-cyan to-[#3ab8b8] text-primary text-xs font-bold flex items-center justify-center shadow-lg shadow-accent-cyan/40 transition-all hover:scale-110 hover:rotate-90 z-10"
                  >
                    +
                  </button>
                </div>

                <div className="bg-white/3 border border-white/5 rounded-xl p-2.5 flex flex-col items-center gap-1 transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:border-white/10 group">
                  <div className="flex items-center justify-center text-[#ff6b4a] drop-shadow-lg">
                    <IoFlame size={18} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-lg font-bold text-white leading-none">{stats.streak}</div>
                </div>

                <div className="bg-white/3 border border-white/5 rounded-xl p-2.5 flex flex-col items-center gap-1 transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:border-white/10 group">
                  <div className="flex items-center justify-center text-accent-pink drop-shadow-lg">
                    <IoHeart size={18} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-lg font-bold text-white leading-none">{stats.likes}</div>
                </div>

                <div className="bg-white/3 border border-white/5 rounded-xl p-2.5 flex flex-col items-center gap-1 transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:border-white/10 group">
                  <div className="flex items-center justify-center text-accent-gold drop-shadow-lg">
                    <IoStar size={18} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-lg font-bold text-white leading-none">{stats.stars}</div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="grid grid-cols-3 gap-1.5 bg-black/20 p-1.5 rounded-xl border border-white/5">
                <button
                  onClick={() => handleTabChange('match')}
                  className={`py-2 px-2 text-xs font-bold tracking-wide rounded-lg transition-all ${activeView === 'match'
                    ? 'bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 text-white shadow-lg shadow-accent-cyan/20 border border-accent-cyan/30'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  จับคู่
                </button>
                <button
                  onClick={() => handleTabChange('messages')}
                  className={`relative py-2 px-2 text-xs font-bold tracking-wide rounded-lg transition-all ${activeView === 'messages'
                    ? 'bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 text-white shadow-lg shadow-accent-cyan/20 border border-accent-cyan/30'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  ข้อความ
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-pink rounded-full text-[10px] font-bold flex items-center justify-center text-white">
                    5
                  </span>
                </button>
                <button
                  onClick={() => handleTabChange('lobby')}
                  className={`py-2 px-2 text-xs font-bold tracking-wide rounded-lg transition-all ${activeView === 'lobby'
                    ? 'bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 text-white shadow-lg shadow-accent-cyan/20 border border-accent-cyan/30'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  ล็อบบี้
                </button>
              </div>

              {/* Messages Chat List - Show when Messages tab is active */}
              {activeView === 'messages' ? (
                <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                  {/* Chat List Header */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">แชท</h3>
                    <button
                      onClick={() => {
                        alert('เพิ่มแชทใหม่!');
                      }}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all"
                    >
                      <IoSparkles size={16} />
                    </button>
                  </div>

                  {/* Chat List */}
                  <div className="flex-1 overflow-y-auto space-y-2">
                    {chats.map((chat) => (
                      <div
                        key={chat.id}
                        onClick={() => handleChatClick(chat)}
                        className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all group ${selectedChatId === chat.id
                          ? 'bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 border border-accent-cyan/30'
                          : 'bg-white/3 hover:bg-white/5 border border-transparent hover:border-accent-cyan/20'
                          }`}
                      >
                        {/* Avatar */}
                        <div className="relative flex-shrink-0">
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-accent-purple group-hover:border-accent-cyan transition-all">
                            <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                          </div>
                          {chat.online && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-primary"></div>
                          )}
                          {chat.unread > 0 && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-pink rounded-full flex items-center justify-center text-white text-[9px] font-bold">
                              {chat.unread}
                            </div>
                          )}
                        </div>

                        {/* Chat Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <h4 className="text-sm font-bold text-white truncate">{chat.name}</h4>
                            <span className="text-[10px] text-gray-400 flex-shrink-0">{chat.time}</span>
                          </div>
                          <p className={`text-xs truncate ${chat.unread > 0 ? 'text-white font-semibold' : 'text-gray-400'}`}>
                            {chat.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {/* Daily Swipes Section - Show when NOT in messages */}
                  <div className="relative bg-gradient-to-br from-white/5 to-white/2 border border-white/8 rounded-xl p-4 overflow-hidden transition-all hover:border-white/12 hover:-translate-y-0.5 hover:shadow-lg group">
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple opacity-50"></div>

                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center justify-center text-accent-cyan drop-shadow-lg">
                        <IoFlash size={22} className="group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-white mb-0.5 tracking-tight">สไวป์รายวัน</h4>
                        <p className="text-xs text-gray-400 font-medium">ป้ายปัจจุบันของคุณ</p>
                      </div>
                      <span className="bg-gradient-to-r from-accent-cyan to-accent-purple text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-accent-cyan/30 tracking-wide transition-all hover:scale-105">
                        ฟรี
                      </span>
                    </div>

                    <div className="mb-2">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-400 font-semibold">ความคืบหน้า</span>
                        <span className="text-xs text-white font-bold">{dailySwipes}/{maxSwipes}</span>
                      </div>
                      <div className="h-2 bg-black/20 rounded-full overflow-hidden border border-white/5">
                        <div
                          className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full transition-all duration-500"
                          style={{ width: `${(dailySwipes / maxSwipes) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <button className="w-full py-2 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 hover:from-accent-purple/30 hover:to-accent-cyan/30 border border-accent-purple/30 rounded-lg text-xs font-bold text-white transition-all hover:shadow-lg hover:shadow-accent-purple/20 flex items-center justify-center gap-2">
                      <IoTrendingUp size={14} />
                      อัพเกรดเป็นพรีเมียม
                    </button>
                  </div>

                  {/* Mini Game (Time Killer) */}
                  <button
                    onClick={() => onViewChange('minigame')}
                    className="w-full py-3 bg-gradient-to-r from-[#4ade80]/20 to-[#22c55e]/20 border border-[#4ade80]/30 rounded-xl relative overflow-hidden group transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-[#4ade80]/20"
                  >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pixel-weave.png')] opacity-30"></div>
                    <div className="relative flex items-center justify-center gap-2 text-[#4ade80] group-hover:text-white transition-colors">
                      <IoGameController size={20} className="animate-bounce" />
                      <span className="font-bold tracking-wider" style={{ fontFamily: "monospace" }}>PLAY MINIGAME</span>
                    </div>
                  </button>

                  {/* Likes Section - Show when NOT in messages */}
                  <div className="relative bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 border border-accent-purple/40 rounded-xl p-4 flex items-center gap-3 overflow-hidden shadow-lg shadow-accent-purple/20 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-purple/30 hover:border-accent-purple/60 group">
                    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.15)_0%,transparent_70%)] animate-pulse pointer-events-none"></div>

                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-accent-purple/30 to-accent-pink/30 flex items-center justify-center flex-shrink-0 border-2 border-accent-gold/30 shadow-lg shadow-accent-purple/30 group-hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-white blur-sm opacity-70">?</div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <IoHeart className="absolute text-accent-pink opacity-50 animate-ping" size={12} />
                      </div>
                    </div>

                    <div className="flex-1 relative z-10">
                      <h3 className="text-lg font-extrabold bg-gradient-to-r from-accent-gold to-accent-pink bg-clip-text text-transparent mb-0.5 tracking-tight drop-shadow-lg">
                        5+ ไลค์
                      </h3>
                      <p className="text-sm text-white/90 font-semibold">ดูว่าใครถูกใจคุณ!</p>
                    </div>

                    <button
                      onClick={handleRevealLikes}
                      className="relative z-10 bg-gradient-to-r from-accent-gold to-[#ffed4e] hover:from-[#ffed4e] hover:to-accent-gold text-primary px-4 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-accent-gold/40 transition-all hover:shadow-xl hover:shadow-accent-gold/50 hover:-translate-y-0.5 hover:scale-105 tracking-wide"
                    >
                      <IoSparkles size={16} className="animate-pulse" />
                      เปิดเผย
                    </button>
                  </div>

                  {/* Quick Stats - Show when NOT in messages */}
                  <div className="bg-gradient-to-r from-white/5 to-white/3 rounded-xl p-3 border border-white/5">
                    <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">สถิติด่วน</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-black/20 rounded-lg p-2">
                        <div className="text-xs text-gray-400 mb-0.5">ดูโปรไฟล์</div>
                        <div className="text-lg font-bold text-accent-cyan">234</div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2">
                        <div className="text-xs text-gray-400 mb-0.5">จับคู่</div>
                        <div className="text-lg font-bold text-accent-purple">12</div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Sidebar;
