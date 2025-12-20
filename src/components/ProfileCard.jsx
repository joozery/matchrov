import { useState, useMemo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import {
    IoClose,
    IoHeart,
    IoStar,
    IoCheckmarkCircle,
    IoLocationSharp,
    IoGameController,
    IoTrophy,
    IoShield,
    IoRefresh,
    IoFlame,
    IoFilter,
    IoOptions,
    IoChatbubbles
} from 'react-icons/io5';
import { mockProfiles as initialMockProfiles } from '../data/mockProfiles';
import { calculateMatchScore } from '../utils/matchmaking';

function ProfileCard({ userProfile, onNavigate }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [exitX, setExitX] = useState(0);
    const [showMatchPopup, setShowMatchPopup] = useState(false);
    const [matchedProfile, setMatchedProfile] = useState(null);

    // 1. Convert User Profile to Matchmaking Format
    const currentUser = useMemo(() => {
        if (!userProfile) return null;

        return {
            name: userProfile.name,
            factors: {
                I: userProfile.intent || 0.5,
                V: 0.7, // Default Vibe (Could be derived from bio/tags)
                A: 0.8, // Default Availability (Could be derived from timeSet length)
                R: 0.9, // Assuming active since they are using the app
                C: userProfile.mic || 0.5,
                E: 0.7, // Emotional Stability (Default)
                K: 0.7  // Kindness (Default)
            },
            constraints: {
                mainRole: userProfile.role || 'CARRY',
                flex: userProfile.flex || 0.5,
                rankTier: 5, // Mapping string rank to number would happen here
                timeSet: userProfile.timeSet || []
            }
        };
    }, [userProfile]);

    // 2. Enhance Mock Profiles with Factor Data
    const enhancedProfiles = useMemo(() => {
        return initialMockProfiles.map(p => ({
            ...p,
            // Randomly assign factors for demo purposes
            factors: {
                I: Math.random(),
                V: Math.random(),
                A: Math.random(),
                R: 0.5 + Math.random() * 0.5, // Active players
                C: Math.random(),
                E: Math.random(),
                K: Math.random()
            },
            constraints: {
                mainRole: ['OFF', 'MID', 'ADC', 'SUPP', 'JUNGLE'][Math.floor(Math.random() * 5)],
                flex: Math.random(),
                rankTier: 5 + Math.floor(Math.random() * 4), // Diamond to Conqueror
                timeSet: Math.random() > 0.3 ? ['evening', 'night'] : ['morning'] // 70% chance overlap
            }
        }));
    }, []);

    const profile = enhancedProfiles[currentIndex] || enhancedProfiles[0];

    // 3. Calculate Match Score using Formula v2.2
    const matchScore = useMemo(() => {
        if (!currentUser || !profile) return 0;
        return calculateMatchScore(currentUser, profile);
    }, [currentUser, profile]);

    const x = useMotionValue(0);
    const rotate = useTransform(x, [-300, 300], [-20, 20]);
    const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

    const handleDragEnd = (event, info) => {
        const swipeThreshold = 80;
        const swipeVelocity = Math.abs(info.velocity.x);

        if (Math.abs(info.offset.x) > swipeThreshold || swipeVelocity > 500) {
            const direction = info.offset.x > 0 ? 400 : -400;
            setExitX(direction);

            // Move to next profile immediately
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
                setExitX(0);
            }, 200);
        } else {
            // Reset position if not swiped far enough
            x.set(0);
        }
    };

    const handleSkip = () => {
        setExitX(-400);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
            setExitX(0);
        }, 200);
    };

    const handleLike = () => {
        // Simulate match detection (40% chance of mutual like)
        const isMatch = Math.random() < 0.4;

        if (isMatch) {
            // It's a match!
            setMatchedProfile(profile);
            setShowMatchPopup(true);
        } else {
            // No match, continue swiping
            setExitX(400);
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
                setExitX(0);
            }, 200);
        }
    };

    const handleSuper = () => {
        setExitX(400);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
            setExitX(0);
        }, 200);
    };

    const handleRefresh = () => {
        setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
    };

    // Dynamic color for match score
    const getScoreColor = (score) => {
        if (score >= 90) return 'text-accent-gold';
        if (score >= 75) return 'text-green-400';
        if (score >= 50) return 'text-yellow-400';
        return 'text-red-400';
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6 animate-fade-in relative z-0">

            {/* App Header */}
            <div className="absolute top-0 left-0 w-full px-8 py-6 flex items-center justify-between z-30 pointer-events-none">
                <div className="pointer-events-auto">
                    <img src="/logo.jpg" alt="GamiCon" className="h-10 w-auto object-contain mb-1 rounded-lg" />
                    <p className="text-xs text-gray-400 font-medium tracking-wide">หาเพื่อนเล่นเกมที่รู้ใจ</p>
                </div>

                <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-gray-300 hover:text-accent-cyan transition-all pointer-events-auto shadow-lg">
                    <IoFilter size={20} />
                </button>
            </div>

            {/* Match Analysis Badge (New Feature) - Moved down slightly */}
            <div className="absolute top-24 right-4 z-20 bg-black/40 backdrop-blur-md rounded-xl p-3 border border-white/10 flex flex-col items-end animate-slide-in-right scale-90 origin-top-right">
                <div className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Compatibility Score</div>
                <div className={`text-4xl font-black ${getScoreColor(matchScore)} flex items-center gap-1`}>
                    <IoFlame size={32} />
                    {matchScore}%
                </div>
                <div className="text-[10px] text-gray-400 mt-1">Formula v2.2</div>
            </div>

            {/* Card Stack Container */}
            <div className="relative w-full max-w-md h-[600px]">

                {/* Swipeable Card */}
                <motion.div
                    key={profile.id}
                    className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
                    style={{ x, rotate, opacity }}
                    drag="x"
                    dragElastic={0.7}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                    whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                    animate={exitX !== 0 ? {
                        x: exitX,
                        opacity: 0,
                        transition: { duration: 0.2, ease: "easeOut" }
                    } : {
                        x: 0,
                        scale: 1,
                        opacity: 1,
                        transition: {
                            type: "spring",
                            stiffness: 500,
                            damping: 40
                        }
                    }}
                    initial={{ scale: 1, opacity: 1 }}
                >
                    <div className="w-full h-full bg-gradient-to-br from-[#2a2f45]/95 to-[#1e2139]/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden relative">

                        {/* Special Effect for High Match */}
                        {matchScore >= 90 && (
                            <div className="absolute inset-0 z-0 pointer-events-none border-4 border-accent-gold/50 rounded-3xl animate-pulse">
                                <div className="absolute top-0 right-0 p-2">
                                    <IoStar className="text-accent-gold animate-spin-slow" size={24} />
                                </div>
                            </div>
                        )}

                        {/* Header Overlay */}
                        <div className="absolute top-0 left-0 right-0 z-10 p-5 bg-gradient-to-b from-black/60 to-transparent">
                            <div className="flex items-start justify-between">
                                {/* Avatar & Info */}
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className={`w-16 h-16 rounded-2xl overflow-hidden border-2 shadow-lg ${matchScore > 80 ? 'border-accent-gold shadow-accent-gold/40' : 'border-accent-cyan shadow-accent-cyan/40'}`}>
                                            <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="absolute -bottom-1.5 -right-1.5 bg-gradient-to-r from-accent-purple to-accent-cyan text-white px-2 py-0.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg border-2 border-primary">
                                            <IoShield size={10} />
                                            {profile.level}
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                            {profile.name}, {profile.age}
                                            {profile.verified && (
                                                <IoCheckmarkCircle size={18} className="text-accent-cyan drop-shadow-lg" />
                                            )}
                                        </h2>
                                        <div className="flex items-center gap-2 text-xs mt-1">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-accent-gold/20 border border-accent-gold/40 rounded-full font-bold text-accent-gold">
                                                <IoTrophy size={10} />
                                                {profile.rank}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-gray-300 font-medium">
                                                <IoLocationSharp size={10} />
                                                {profile.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Win Rate */}
                                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 border-2 border-accent-cyan flex items-center justify-center shadow-lg">
                                    <div className="flex flex-col items-center">
                                        <span className="text-lg font-bold text-accent-cyan leading-none">{profile.winRate}</span>
                                        <span className="text-[9px] text-gray-300 font-semibold uppercase">ชนะ</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Image */}
                        <div className="w-full h-full">
                            <img
                                src={profile.image}
                                alt={`${profile.name}'s profile`}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Bottom Info Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/70 to-transparent">

                            {/* Role Badge & Match Factors */}
                            <div className="flex justify-between items-end mb-4">
                                <div className="flex flex-col gap-1">
                                    <div className="text-[10px] text-gray-400 font-bold uppercase">Role</div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-purple/90 backdrop-blur-sm border border-accent-purple/50 rounded-lg text-sm font-bold text-white shadow-lg">
                                        <IoGameController size={14} />
                                        {profile.constraints?.mainRole || profile.role}
                                    </div>
                                </div>

                                {matchScore > 80 && (
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="text-[10px] text-accent-gold font-bold uppercase animate-pulse">Perfect Match</div>
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 rounded-full bg-accent-gold"></div>
                                            <div className="w-2 h-2 rounded-full bg-accent-gold"></div>
                                            <div className="w-2 h-2 rounded-full bg-accent-gold"></div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                                    <div className="text-2xl font-bold text-accent-cyan leading-none mb-1">{profile.stats.matches}</div>
                                    <div className="text-xs text-gray-300 font-semibold uppercase tracking-wide">แมทช์</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                                    <div className="text-2xl font-bold text-accent-cyan leading-none mb-1">{profile.stats.wins}</div>
                                    <div className="text-xs text-gray-300 font-semibold uppercase tracking-wide">ชนะ</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                                    <div className="text-2xl font-bold text-accent-cyan leading-none mb-1">{profile.stats.mvp}</div>
                                    <div className="text-xs text-gray-300 font-semibold uppercase tracking-wide">MVP</div>
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="mb-4">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">สไตล์การเล่น</h3>
                                <div className="flex flex-wrap gap-2">
                                    {profile.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1.5 bg-accent-purple/30 backdrop-blur-sm border border-accent-purple/50 rounded-full text-sm font-semibold text-purple-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Swipe Indicators */}
                        <motion.div
                            className="absolute top-1/2 left-8 -translate-y-1/2 text-6xl font-black text-red-500 border-4 border-red-500 rounded-2xl px-6 py-3 rotate-[-20deg] opacity-0"
                            style={{ opacity: useTransform(x, [-100, 0], [1, 0]) }}
                        >
                            ข้าม
                        </motion.div>
                        <motion.div
                            className="absolute top-1/2 right-8 -translate-y-1/2 text-6xl font-black text-green-500 border-4 border-green-500 rounded-2xl px-6 py-3 rotate-[20deg] opacity-0"
                            style={{ opacity: useTransform(x, [0, 100], [0, 1]) }}
                        >
                            ถูกใจ
                        </motion.div>
                    </div>
                </motion.div>

                {/* Background Card (for stack effect) */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#2a2f45]/50 to-[#1e2139]/50 rounded-3xl border border-white/5 -z-10 scale-95 blur-sm"></div>
            </div>

            {/* Profile Counter */}
            <div className="text-sm text-gray-400 font-semibold">
                {currentIndex + 1} / {enhancedProfiles.length}
            </div>


            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-4">
                {/* Rewind */}
                <button
                    onClick={handleRefresh}
                    className="w-14 h-14 rounded-full bg-[#2a2f45] border-2 border-white/10 text-gray-400 flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:border-white/30 active:scale-95"
                >
                    <IoRefresh size={24} />
                </button>

                {/* Dislike (X) */}
                <button
                    onClick={handleSkip}
                    className="w-20 h-20 rounded-full bg-[#2a2f45] border-2 border-red-500/50 text-red-500 flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:border-red-500 hover:shadow-red-500/30 active:scale-95"
                >
                    <IoClose size={36} />
                </button>

                {/* Super Like (Star) */}
                <button
                    onClick={handleSuper}
                    className="w-16 h-16 rounded-full bg-[#2a2f45] border-2 border-blue-400/50 text-blue-400 flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:border-blue-400 hover:shadow-blue-400/30 active:scale-95"
                >
                    <IoStar size={32} />
                </button>

                {/* Like (Heart) */}
                <button
                    onClick={handleLike}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border-3 border-green-500 text-green-500 flex items-center justify-center shadow-xl shadow-green-500/40 transition-all hover:scale-110 hover:shadow-2xl hover:shadow-green-500/60 active:scale-95"
                >
                    <IoHeart size={36} />
                </button>

                {/* Boost */}
                <button
                    onClick={() => console.log('Boost clicked')}
                    className="w-14 h-14 rounded-full bg-[#2a2f45] border-2 border-blue-400/50 text-blue-400 flex items-center justify-center shadow-lg transition-all hover:scale-110 hover:border-blue-400 hover:shadow-blue-400/30 active:scale-95"
                >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                </button>
            </div>

            {/* IT'S A MATCH Popup */}
            {showMatchPopup && matchedProfile && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setShowMatchPopup(false);
                            setExitX(400);
                            setTimeout(() => {
                                setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
                                setExitX(0);
                            }, 200);
                        }
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.8, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="bg-gradient-to-br from-[#252938] to-[#1a1d2e] rounded-3xl border-2 border-accent-cyan/30 p-8 max-w-md w-full shadow-2xl"
                    >
                        {/* Pixel Art Title */}
                        <div className="text-center mb-6">
                            <h2 className="text-5xl font-black mb-2 bg-gradient-to-r from-accent-gold via-accent-cyan to-accent-purple bg-clip-text text-transparent animate-pulse"
                                style={{ fontFamily: "'Press Start 2P', monospace, system-ui" }}
                            >
                                IT'S A
                            </h2>
                            <h2 className="text-6xl font-black bg-gradient-to-r from-accent-gold via-accent-cyan to-accent-purple bg-clip-text text-transparent"
                                style={{ fontFamily: "'Press Start 2P', monospace, system-ui" }}
                            >
                                MATCH!
                            </h2>
                        </div>

                        {/* Subtitle */}
                        <p className="text-center text-gray-300 mb-8">
                            You and <span className="font-bold text-accent-cyan">{matchedProfile.name}</span> have liked each other.
                        </p>

                        {/* Profile Pictures */}
                        <div className="flex items-center justify-center gap-4 mb-8">
                            <motion.div
                                initial={{ x: -100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="relative"
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-accent-purple shadow-lg shadow-accent-purple/50">
                                    <img
                                        src={userProfile?.avatar || "/avatar.png"}
                                        alt="You"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent-purple rounded-full flex items-center justify-center border-2 border-primary">
                                    <IoHeart className="text-white" size={16} />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.4, type: "spring" }}
                                className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-gold to-accent-cyan flex items-center justify-center"
                            >
                                <IoHeart className="text-white" size={24} />
                            </motion.div>

                            <motion.div
                                initial={{ x: 100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="relative"
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-accent-cyan shadow-lg shadow-accent-cyan/50">
                                    <img
                                        src={matchedProfile.image}
                                        alt={matchedProfile.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-accent-cyan rounded-full flex items-center justify-center border-2 border-primary">
                                    <IoHeart className="text-white" size={16} />
                                </div>
                            </motion.div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={() => {
                                    setShowMatchPopup(false);
                                    if (onNavigate) {
                                        onNavigate('messages', matchedProfile);
                                    }
                                }}
                                className="w-full py-4 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-2xl font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
                            >
                                <IoChatbubbles size={20} />
                                Send a Message
                            </button>
                            <button
                                onClick={() => {
                                    setShowMatchPopup(false);
                                    setExitX(400);
                                    setTimeout(() => {
                                        setCurrentIndex((prev) => (prev + 1) % enhancedProfiles.length);
                                        setExitX(0);
                                    }, 200);
                                }}
                                className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl font-bold text-gray-300 hover:text-white transition-all"
                            >
                                Keep Swiping
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )
            }
        </div >
    );
}

export default ProfileCard;
