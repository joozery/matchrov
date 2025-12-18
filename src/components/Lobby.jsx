import { useState } from 'react';
import {
    IoGameController,
    IoAdd,
    IoPeople,
    IoSend,
    IoMic,
    IoVideocam,
    IoSettingsSharp,
    IoCopyOutline,
    IoCheckmarkCircle,
    IoClose
} from 'react-icons/io5';

function Lobby() {
    // State: 'idle', 'creating', 'party'
    const [viewState, setViewState] = useState('idle');
    const [partyName, setPartyName] = useState('');
    const [selectedGame, setSelectedGame] = useState('RoV');
    const [invitedFriends, setInvitedFriends] = useState([]);
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ระบบ', text: 'สร้างปาร์ตี้แล้ว! รอผู้เล่น...', type: 'system' }
    ]);
    const [messageInput, setMessageInput] = useState('');

    // Mock Friends Data (Matches)
    const mockMatches = [
        { id: 1, name: "Sarah", avatar: "/profile-2.jpg", rank: "Diamond", online: true },
        { id: 2, name: "Mike", avatar: "/profile-3.jpg", rank: "Platinum", online: true },
        { id: 3, name: "Luna", avatar: "/profile-4.jpg", rank: "Gold", online: false },
        { id: 4, name: "Alex", avatar: "/profile-5.jpg", rank: "Conqueror", online: true },
        { id: 5, name: "Emma", avatar: "/profile-6.jpg", rank: "Diamond", online: true },
    ];

    const handleInviteToggle = (friend) => {
        if (invitedFriends.find(f => f.id === friend.id)) {
            setInvitedFriends(invitedFriends.filter(f => f.id !== friend.id));
        } else {
            setInvitedFriends([...invitedFriends, friend]);
        }
    };

    const handleCreateParty = () => {
        if (!partyName.trim()) {
            alert('กรุณาใส่ชื่อปาร์ตี้!');
            return;
        }
        setViewState('party');
        // Add system message about invited friends
        const friendNames = invitedFriends.map(f => f.name).join(', ');
        if (invitedFriends.length > 0) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                sender: 'System',
                text: `เชิญแล้ว: ${friendNames}`,
                type: 'system'
            }]);
        }
    };

    const handleSendMessage = () => {
        if (messageInput.trim()) {
            setMessages([...messages, {
                id: Date.now(),
                sender: 'Me',
                text: messageInput,
                type: 'user'
            }]);
            setMessageInput('');

            // Simulate reply
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: Date.now() + 1,
                    sender: invitedFriends[0]?.name || 'Teammate',
                    text: "พร้อมแล้ว! ไปกันเลย!",
                    type: 'other'
                }]);
            }, 1000);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    return (
        <div className="flex-1 h-screen bg-gradient-to-br from-[#1e2139] to-[#1a1d2e] text-white overflow-hidden flex flex-col">

            {/* 1. IDLE STATE - Start Screen */}
            {viewState === 'idle' && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] animate-pulse"></div>
                        <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-accent-cyan/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
                    </div>

                    <div className="text-center z-10 max-w-2xl">
                        <div className="w-24 h-24 bg-gradient-to-br from-accent-cyan to-accent-purple rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-accent-purple/30 transform -rotate-12 hover:rotate-0 transition-all duration-500">
                            <IoGameController size={48} className="text-white" />
                        </div>

                        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                            พร้อมเล่นหรือยัง?
                        </h1>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            สร้างปาร์ตี้ เชิญเพื่อนที่แมทช์กัน และครองเกมไปด้วยกัน<br />
                            แชทเสียงและกลยุทธ์ทีมเริ่มต้นที่นี่
                        </p>

                        <button
                            onClick={() => setViewState('creating')}
                            className="group relative px-8 py-4 bg-white text-[#1a1d2e] rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
                        >
                            <IoAdd size={24} className="group-hover:rotate-180 transition-transform duration-500" />
                            Create Party
                        </button>
                    </div>
                </div>
            )}

            {/* 2. CREATING STATE - Setup & Invite */}
            {viewState === 'creating' && (
                <div className="flex-1 p-8 flex items-center justify-center">
                    <div className="w-full max-w-4xl bg-[#252938]/80 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setViewState('idle')}
                                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                                >
                                    <IoClose size={24} />
                                </button>
                                <h2 className="text-2xl font-bold">ตั้งค่าปาร์ตี้</h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Left Column: Party Details */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-2">ชื่อปาร์ตี้</label>
                                    <input
                                        type="text"
                                        value={partyName}
                                        onChange={(e) => setPartyName(e.target.value)}
                                        placeholder="เช่น ปีนแรงค์ขึ้นมาสเตอร์"
                                        className="w-full bg-[#1a1d2e] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-cyan/50 focus:outline-none transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-2">เลือกเกม</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['RoV', 'LoL', 'Valorant'].map(game => (
                                            <button
                                                key={game}
                                                onClick={() => setSelectedGame(game)}
                                                className={`py-3 rounded-xl font-bold transition-all border ${selectedGame === game
                                                    ? 'bg-accent-cyan/20 border-accent-cyan text-accent-cyan'
                                                    : 'bg-[#1a1d2e] border-white/5 text-gray-400 hover:bg-white/5'
                                                    }`}
                                            >
                                                {game}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <div className="p-4 bg-gradient-to-r from-accent-purple/10 to-accent-cyan/10 rounded-xl border border-white/5">
                                        <h4 className="font-bold text-white mb-1">เพื่อนที่เลือก</h4>
                                        <p className="text-sm text-gray-400">
                                            คุณเชิญ <span className="text-accent-cyan font-bold">{invitedFriends.length}</span> คน
                                        </p>
                                        <div className="flex -space-x-2 overflow-hidden mt-3 py-1">
                                            {invitedFriends.length > 0 ? invitedFriends.map(friend => (
                                                <img
                                                    key={friend.id}
                                                    className="inline-block h-8 w-8 rounded-full ring-2 ring-[#252938]"
                                                    src={friend.avatar}
                                                    alt={friend.name}
                                                />
                                            )) : (
                                                <span className="text-sm text-gray-500 italic">ยังไม่ได้เลือกเพื่อน</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Invite Friends */}
                            <div className="bg-[#1a1d2e] rounded-2xl p-4 border border-white/5 flex flex-col h-[400px]">
                                <h3 className="text-sm font-bold text-gray-400 mb-4 px-2">เชิญเพื่อนที่แมทช์</h3>
                                <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                                    {mockMatches.map(friend => {
                                        const isSelected = invitedFriends.find(f => f.id === friend.id);
                                        return (
                                            <div
                                                key={friend.id}
                                                onClick={() => handleInviteToggle(friend)}
                                                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${isSelected
                                                    ? 'bg-accent-cyan/10 border-accent-cyan/30'
                                                    : 'bg-white/5 border-transparent hover:bg-white/8'
                                                    }`}
                                            >
                                                <div className="relative">
                                                    <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full" />
                                                    {friend.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#1a1d2e]"></div>}
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-bold text-white">{friend.name}</h4>
                                                    <span className="text-xs text-accent-gold">{friend.rank}</span>
                                                </div>
                                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
                                                    ? 'bg-accent-cyan border-accent-cyan text-[#1a1d2e]'
                                                    : 'border-gray-600 text-transparent'
                                                    }`}>
                                                    <IoCheckmarkCircle size={16} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end gap-4">
                            <button
                                onClick={() => setViewState('idle')}
                                className="px-6 py-3 rounded-xl font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                            >
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleCreateParty}
                                disabled={!partyName.trim()}
                                className="px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white shadow-lg hover:shadow-accent-cyan/20 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Create Party
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. PARTY STATE - Lobby Room */}
            {viewState === 'party' && (
                <div className="flex-1 flex overflow-hidden">
                    {/* Main Party Area */}
                    <div className="flex-1 flex flex-col p-6 overflow-y-auto">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-3xl font-bold text-white">{partyName}</h1>
                                    <span className="px-3 py-1 bg-accent-cyan/20 text-accent-cyan text-xs font-bold rounded-full border border-accent-cyan/30">
                                        {selectedGame}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400 text-sm">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    ล็อบบี้เปิด • รหัสปาร์ตี้: #8823
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-bold flex items-center gap-2 transition-all">
                                    <IoSettingsSharp /> ตั้งค่า
                                </button>
                                <button
                                    onClick={() => setViewState('idle')}
                                    className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-bold transition-all"
                                >
                                    ออกจากปาร์ตี้
                                </button>
                            </div>
                        </div>

                        {/* Players Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                            {/* Me */}
                            <div className="bg-[#252938] p-4 rounded-2xl border border-accent-purple/30 shadow-lg shadow-accent-purple/10 relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-purple"></div>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent-purple">
                                        <img src="/avatar.png" alt="Me" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg">คุณ</h3>
                                        <p className="text-accent-cyan text-sm font-medium flex items-center gap-1">
                                            <IoGameController /> หัวหน้าปาร์ตี้
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <button className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                                        <IoMic /> เปิดเสียง
                                    </button>
                                    <button className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                                        <IoVideocam /> กล้อง
                                    </button>
                                </div>
                            </div>

                            {/* Invited Friends */}
                            {invitedFriends.map(friend => (
                                <div key={friend.id} className="bg-[#252938] p-4 rounded-2xl border border-white/5 relative overflow-hidden">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 grayscale opacity-70">
                                            <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-300 text-lg">{friend.name}</h3>
                                            <p className="text-gray-500 text-sm font-medium">เชิญแล้ว...</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-2 opacity-50 pointer-events-none">
                                        <button className="flex-1 py-1.5 bg-white/5 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                                            <IoMic /> ปิดเสียง
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {/* Empty Slot */}
                            <div className="bg-[#252938]/50 border-2 border-dashed border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-gray-500 hover:border-white/20 hover:bg-[#252938] hover:text-gray-300 transition-all cursor-pointer min-h-[140px]"
                                onClick={() => setViewState('creating')}
                            >
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2">
                                    <IoAdd size={24} />
                                </div>
                                <span className="text-sm font-bold">เชิญผู้เล่น</span>
                            </div>
                        </div>

                        {/* Start Game Button */}
                        <div className="mt-auto flex justify-end">
                            <button className="px-12 py-4 bg-gradient-to-r from-[#ff4d4d] to-[#f9cb28] rounded-2xl font-extrabold text-white text-xl shadow-xl hover:shadow-orange-500/20 hover:scale-105 transition-all flex items-center gap-3">
                                <IoGameController size={28} />
                                เริ่มเกม
                            </button>
                        </div>
                    </div>

                    {/* Right: Party Chat */}
                    <div className="w-80 bg-[#151823] border-l border-white/5 flex flex-col">
                        <div className="p-4 border-b border-white/5 flex items-center justify-between">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <IoPeople className="text-accent-cyan" /> แชทปาร์ตี้
                            </h3>
                            <span className="text-xs text-gray-500">ออนไลน์: {1 + invitedFriends.length}</span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                                    {msg.type === 'system' ? (
                                        <div className="w-full text-center my-2">
                                            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 font-medium">
                                                {msg.text}
                                            </span>
                                        </div>
                                    ) : (
                                        <>
                                            <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${msg.type === 'user'
                                                ? 'bg-accent-cyan/20 text-accent-cyan rounded-tr-sm'
                                                : 'bg-white/10 text-gray-300 rounded-tl-sm'
                                                }`}>
                                                {msg.text}
                                            </div>
                                            <span className="text-[10px] text-gray-600 mt-1 px-1">
                                                {msg.sender === 'Me' ? 'คุณ' : msg.sender} • ตอนนี้
                                            </span>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="p-4 border-t border-white/5">
                            <div className="flex items-center gap-2 bg-[#1a1d2e] p-1.5 rounded-xl border border-white/5 focus-within:border-accent-cyan/50 transition-all">
                                <input
                                    type="text"
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="พิมพ์ข้อความ..."
                                    className="flex-1 bg-transparent px-2 text-sm text-white focus:outline-none placeholder-gray-500"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="w-8 h-8 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-lg flex items-center justify-center text-white hover:shadow-lg transition-all"
                                >
                                    <IoSend size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Lobby;
