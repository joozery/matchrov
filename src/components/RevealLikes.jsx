import { useState } from 'react';
import {
    IoArrowBack,
    IoHeart,
    IoClose,
    IoCheckmark,
    IoStar,
    IoGameController,
    IoLocationSharp,
    IoTrophy,
    IoLockClosed,
    IoDiamond
} from 'react-icons/io5';

function RevealLikes({ onBack, onUpgrade }) {
    const [isPremium, setIsPremium] = useState(false);

    // Mock data - คนที่ถูกใจคุณ
    const likes = [
        {
            id: 1,
            name: 'Emma',
            age: 23,
            image: '/avatar.png',
            location: 'Bangkok',
            game: 'Valorant',
            rank: 'Platinum III',
            role: 'Duelist',
            bio: 'Looking for a duo partner! 🎮',
            isNew: true
        },
        {
            id: 2,
            name: 'Sophia',
            age: 25,
            image: '/avatar.png',
            location: 'Chiang Mai',
            game: 'League of Legends',
            rank: 'Diamond I',
            role: 'Support',
            bio: 'Chill gamer, love to play ranked',
            isNew: true
        },
        {
            id: 3,
            name: 'Olivia',
            age: 22,
            image: '/avatar.png',
            location: 'Phuket',
            game: 'RoV',
            rank: 'Master',
            role: 'Jungle',
            bio: 'Competitive player seeking teammates',
            isNew: false
        },
        {
            id: 4,
            name: 'Ava',
            age: 24,
            image: '/avatar.png',
            location: 'Bangkok',
            game: 'Valorant',
            rank: 'Diamond II',
            role: 'Controller',
            bio: 'Let\'s climb together! 🚀',
            isNew: false
        },
        {
            id: 5,
            name: 'Mia',
            age: 26,
            image: '/avatar.png',
            location: 'Pattaya',
            game: 'League of Legends',
            rank: 'Platinum I',
            role: 'ADC',
            bio: 'Casual gamer, just for fun',
            isNew: false
        }
    ];

    const handleLike = (userId) => {
        console.log('Liked user:', userId);
        alert('✅ คุณถูกใจกลับแล้ว! เป็น Match แล้ว! 🎉');
    };

    const handleSkip = (userId) => {
        console.log('Skipped user:', userId);
    };

    const handleUpgrade = () => {
        if (onUpgrade) {
            onUpgrade();
        } else {
            alert('🎁 อัพเกรดเป็น Premium เพื่อดูคนที่ถูกใจคุณทั้งหมด!');
        }
    };

    return (
        <div className="flex-1 h-screen bg-gradient-to-br from-[#1e2139] to-[#1a1d2e] text-white overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#252938]/95 backdrop-blur-xl border-b border-white/10 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onBack}
                            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                        >
                            <IoArrowBack size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold">คนที่ถูกใจคุณ</h1>
                            <p className="text-xs text-gray-400">{likes.length} คนกำลังรอคุณอยู่</p>
                        </div>
                    </div>
                    {!isPremium && (
                        <button
                            onClick={handleUpgrade}
                            className="px-4 py-2 bg-gradient-to-r from-accent-gold to-yellow-500 rounded-xl font-bold text-sm text-primary hover:scale-105 transition-all flex items-center gap-2"
                        >
                            <IoDiamond size={16} />
                            อัพเกรด
                        </button>
                    )}
                </div>
            </div>

            <div className="p-6 max-w-6xl mx-auto">
                {/* Premium Banner */}
                {!isPremium && (
                    <div className="mb-6 bg-gradient-to-r from-accent-gold/20 to-yellow-500/20 border border-accent-gold/30 rounded-2xl p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-gold to-yellow-500 flex items-center justify-center flex-shrink-0">
                                <IoLockClosed size={24} className="text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-accent-gold mb-1">ปลดล็อกเพื่อดูทั้งหมด!</h3>
                                <p className="text-sm text-gray-300 mb-3">
                                    อัพเกรดเป็น Premium เพื่อดูคนที่ถูกใจคุณทั้งหมดและเพิ่มโอกาสในการจับคู่
                                </p>
                                <button
                                    onClick={handleUpgrade}
                                    className="px-6 py-2.5 bg-gradient-to-r from-accent-gold to-yellow-500 rounded-xl font-bold text-sm text-primary hover:scale-105 transition-all"
                                >
                                    ดูแพ็คเกจ Premium
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Likes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {likes.map((like, index) => (
                        <LikeCard
                            key={like.id}
                            like={like}
                            isBlurred={!isPremium && index >= 2}
                            onLike={handleLike}
                            onSkip={handleSkip}
                        />
                    ))}
                </div>

                {/* Empty State */}
                {likes.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-24 h-24 rounded-full bg-accent-pink/20 flex items-center justify-center mx-auto mb-4">
                            <IoHeart size={48} className="text-accent-pink" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">ยังไม่มีคนถูกใจคุณ</h3>
                        <p className="text-gray-400">เริ่มปัดการ์ดเพื่อค้นหาคู่หูของคุณ!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Like Card Component
function LikeCard({ like, isBlurred, onLike, onSkip }) {
    return (
        <div className="relative group">
            {/* Blur Overlay for Non-Premium */}
            {isBlurred && (
                <div className="absolute inset-0 backdrop-blur-xl bg-black/40 rounded-2xl z-10 flex items-center justify-center">
                    <div className="text-center">
                        <IoLockClosed size={32} className="text-accent-gold mx-auto mb-2" />
                        <p className="text-sm font-bold text-accent-gold">Premium Only</p>
                    </div>
                </div>
            )}

            <div className={`bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden transition-all hover:border-accent-pink/30 hover:shadow-xl hover:shadow-accent-pink/20 ${isBlurred ? 'pointer-events-none' : ''}`}>
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                    <img
                        src={like.image}
                        alt={like.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />

                    {/* New Badge */}
                    {like.isNew && (
                        <div className="absolute top-3 right-3 px-3 py-1 bg-accent-pink rounded-full text-xs font-bold flex items-center gap-1">
                            <IoStar size={12} />
                            ใหม่
                        </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">
                                    {like.name}, {like.age}
                                </h3>
                                <div className="flex items-center gap-2 text-xs text-gray-300">
                                    <IoLocationSharp size={12} />
                                    {like.location}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-3">
                    {/* Game Info */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
                            <IoGameController className="text-accent-cyan" size={16} />
                        </div>
                        <div className="flex-1">
                            <div className="text-sm font-semibold">{like.game}</div>
                            <div className="text-xs text-gray-400">{like.role}</div>
                        </div>
                        <div className="px-2 py-1 bg-accent-gold/20 border border-accent-gold/30 rounded-lg">
                            <div className="flex items-center gap-1">
                                <IoTrophy className="text-accent-gold" size={12} />
                                <span className="text-xs font-bold text-accent-gold">{like.rank}</span>
                            </div>
                        </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-gray-400 line-clamp-2">{like.bio}</p>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                        <button
                            onClick={() => onSkip(like.id)}
                            className="flex-1 py-2.5 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group"
                        >
                            <IoClose size={20} className="text-gray-400 group-hover:text-red-500 transition-colors" />
                            <span className="text-gray-400 group-hover:text-red-500 transition-colors">ข้าม</span>
                        </button>
                        <button
                            onClick={() => onLike(like.id)}
                            className="flex-1 py-2.5 bg-gradient-to-r from-accent-pink to-red-500 hover:from-accent-pink/80 hover:to-red-500/80 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-pink/30 hover:scale-105"
                        >
                            <IoHeart size={20} />
                            ถูกใจกลับ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RevealLikes;
