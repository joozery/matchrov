import { useState } from 'react';
import {
    IoSearch,
    IoAdd,
    IoCheckmarkCircle,
    IoEllipsisVertical,
    IoSend
} from 'react-icons/io5';

function Messages() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedChat, setSelectedChat] = useState(null);
    const [messageInput, setMessageInput] = useState('');
    const [chats, setChats] = useState([
        {
            id: 1,
            name: "Sarah",
            avatar: "/profile-2.jpg",
            lastMessage: "Hey! Want to play together?",
            time: "2m ago",
            unread: 2,
            online: true,
            verified: true
        },
        {
            id: 2,
            name: "Mike",
            avatar: "/profile-3.jpg",
            lastMessage: "GG! That was a great match",
            time: "15m ago",
            unread: 0,
            online: true,
            verified: true
        },
        {
            id: 3,
            name: "Luna",
            avatar: "/profile-4.jpg",
            lastMessage: "Thanks for the tips!",
            time: "1h ago",
            unread: 1,
            online: false,
            verified: false
        },
        {
            id: 4,
            name: "Alex",
            avatar: "/profile-5.jpg",
            lastMessage: "See you in the next game",
            time: "3h ago",
            unread: 0,
            online: false,
            verified: true
        },
        {
            id: 5,
            name: "Emma",
            avatar: "/profile-6.jpg",
            lastMessage: "Let's team up tomorrow!",
            time: "5h ago",
            unread: 0,
            online: true,
            verified: true
        }
    ]);

    const handleAddChat = () => {
        const newChat = {
            id: chats.length + 1,
            name: `User ${chats.length + 1}`,
            avatar: "/profile-main.jpg",
            lastMessage: "Start a conversation...",
            time: "Just now",
            unread: 0,
            online: true,
            verified: false
        };
        setChats([newChat, ...chats]);
    };

    const handleSendMessage = () => {
        if (messageInput.trim()) {
            console.log('Sending message:', messageInput);
            setMessageInput('');
        }
    };

    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex-1 flex flex-col h-full bg-gradient-to-br from-[#1e2139] to-[#1a1d2e]">
            {/* Header */}
            <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">Messages</h2>
                    <button
                        onClick={handleAddChat}
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all"
                    >
                        <IoAdd size={24} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search messages..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent-cyan/50 focus:bg-white/8 transition-all"
                    />
                </div>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
                {filteredChats.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <p className="text-lg font-semibold">No messages found</p>
                        <p className="text-sm">Try a different search</p>
                    </div>
                ) : (
                    <div className="p-2">
                        {filteredChats.map((chat) => (
                            <div
                                key={chat.id}
                                onClick={() => setSelectedChat(chat)}
                                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all mb-2 ${selectedChat?.id === chat.id
                                        ? 'bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 border border-accent-cyan/30'
                                        : 'bg-white/3 hover:bg-white/5 border border-transparent'
                                    }`}
                            >
                                {/* Avatar */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-accent-purple">
                                        <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                                    </div>
                                    {chat.online && (
                                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-primary"></div>
                                    )}
                                    {chat.unread > 0 && (
                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent-pink rounded-full flex items-center justify-center text-white text-xs font-bold">
                                            {chat.unread}
                                        </div>
                                    )}
                                </div>

                                {/* Chat Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <h3 className="text-base font-bold text-white truncate">{chat.name}</h3>
                                        {chat.verified && (
                                            <IoCheckmarkCircle size={14} className="text-accent-cyan flex-shrink-0" />
                                        )}
                                    </div>
                                    <p className={`text-sm truncate ${chat.unread > 0 ? 'text-white font-semibold' : 'text-gray-400'}`}>
                                        {chat.lastMessage}
                                    </p>
                                </div>

                                {/* Time & Menu */}
                                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                    <span className="text-xs text-gray-400">{chat.time}</span>
                                    <button className="text-gray-400 hover:text-white transition-colors">
                                        <IoEllipsisVertical size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Chat View (when chat is selected) */}
            {selectedChat && (
                <div className="border-t border-white/10 bg-[#1a1d2e]/50 backdrop-blur-sm">
                    <div className="p-3 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-accent-cyan">
                                <img src={selectedChat.avatar} alt={selectedChat.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white">{selectedChat.name}</h4>
                                <p className="text-xs text-gray-400">{selectedChat.online ? 'Online' : 'Offline'}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSelectedChat(null)}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Message Input */}
                    <div className="p-3 flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-accent-cyan/50 focus:bg-white/8 transition-all"
                        />
                        <button
                            onClick={handleSendMessage}
                            className="w-10 h-10 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={!messageInput.trim()}
                        >
                            <IoSend size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Messages;
