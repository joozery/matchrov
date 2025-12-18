import { useState } from 'react';
import { IoSend, IoEllipsisVertical, IoArrowBack } from 'react-icons/io5';

function ChatRoom({ selectedChat, onBack }) {
    const [messageInput, setMessageInput] = useState('');
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'them',
            text: 'สวัสดี! เป็นยังไงบ้าง?',
            time: '10:30 AM'
        },
        {
            id: 2,
            sender: 'me',
            text: 'สวัสดี! สบายดี ขอบคุณ! อยากเล่นแมทช์ไหม?',
            time: '10:32 AM'
        },
        {
            id: 3,
            sender: 'them',
            text: 'โอเค! ขอเล่นเกมนี้ให้เสร็จก่อน',
            time: '10:33 AM'
        },
        {
            id: 4,
            sender: 'me',
            text: 'ไม่เป็นไร ค่อยๆ เล่นเลย 👍',
            time: '10:34 AM'
        }
    ]);

    const handleSendMessage = () => {
        if (messageInput.trim()) {
            const newMessage = {
                id: messages.length + 1,
                sender: 'me',
                text: messageInput,
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages([...messages, newMessage]);
            setMessageInput('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (!selectedChat) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#1e2139] to-[#1a1d2e]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">เลือกแชท</h2>
                    <p className="text-gray-400">เลือกการสนทนาเพื่อเริ่มส่งข้อความ</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-screen bg-gradient-to-br from-[#1e2139] to-[#1a1d2e]">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#2a2f45] to-[#1e2139] border-b border-white/10 shadow-lg">
                <button
                    onClick={onBack}
                    className="lg:hidden w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                    <IoArrowBack size={20} />
                </button>

                <div className="relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent-cyan shadow-lg">
                        <img src={selectedChat.avatar} alt={selectedChat.name} className="w-full h-full object-cover" />
                    </div>
                    {selectedChat.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-primary"></div>
                    )}
                </div>

                <div className="flex-1">
                    <h2 className="text-lg font-bold text-white">{selectedChat.name}</h2>
                    <p className="text-sm text-gray-400">{selectedChat.online ? 'ออนไลน์' : 'ออฟไลน์'}</p>
                </div>

                <button className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                    <IoEllipsisVertical size={20} />
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Welcome Message */}
                <div className="flex justify-center mb-8">
                    <div className="text-center max-w-md">
                        <p className="text-sm text-gray-400 mb-2">
                            นี่คือจุดเริ่มต้นของการสนทนาของคุณกับ <span className="font-bold text-white">{selectedChat.name}</span>
                        </p>
                        <p className="text-xs text-gray-500">ส่งข้อความเพื่อเริ่มต้น!</p>
                    </div>
                </div>

                {/* Messages */}
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-md px-4 py-3 rounded-2xl ${message.sender === 'me'
                                ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-white rounded-br-sm'
                                : 'bg-white/10 text-white rounded-bl-sm'
                                }`}
                        >
                            <p className="text-sm leading-relaxed">{message.text}</p>
                            <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-white/70' : 'text-gray-400'}`}>
                                {message.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Message Input */}
            <div className="p-4 bg-gradient-to-r from-[#2a2f45] to-[#1e2139] border-t border-white/10">
                <div className="flex items-center gap-3">
                    <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-accent-cyan transition-all">
                        <span className="text-xl">+</span>
                    </button>

                    <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-accent-cyan transition-all">
                        <span className="text-xl">😊</span>
                    </button>

                    <input
                        type="text"
                        placeholder="พิมพ์ข้อความ..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent-cyan/50 focus:bg-white/8 transition-all"
                    />

                    <button
                        onClick={handleSendMessage}
                        disabled={!messageInput.trim()}
                        className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        <IoSend size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChatRoom;
