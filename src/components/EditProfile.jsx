import { useState } from 'react';
import {
    IoArrowBack,
    IoCamera,
    IoPerson,
    IoMail,
    IoCalendar,
    IoLocationSharp,
    IoGameController,
    IoTrophy,
    IoAdd,
    IoClose,
    IoCheckmark
} from 'react-icons/io5';

function EditProfile({ initialProfile, onBack, onSave, onTakeQuiz }) {
    const [profile, setProfile] = useState(initialProfile || {
        name: 'TestUser01',
        bio: 'Passionate gamer looking for a duo partner! 🎮',
        age: 25,
        location: 'Bangkok, Thailand',
        favoriteGames: ['RoV', 'Valorant', 'League of Legends'],
        rank: 'Diamond II',
        role: 'Support Main',
        playstyle: ['Team Player', 'Strategic', 'Communicative']
    });

    const [newGame, setNewGame] = useState('');
    const [newTag, setNewTag] = useState('');

    const handleChange = (field, value) => {
        setProfile(prev => ({ ...prev, [field]: value }));
    };

    const handleAddGame = () => {
        if (newGame.trim() && profile.favoriteGames.length < 5) {
            setProfile(prev => ({
                ...prev,
                favoriteGames: [...prev.favoriteGames, newGame.trim()]
            }));
            setNewGame('');
        }
    };

    const handleRemoveGame = (index) => {
        setProfile(prev => ({
            ...prev,
            favoriteGames: prev.favoriteGames.filter((_, i) => i !== index)
        }));
    };

    const handleAddTag = () => {
        if (newTag.trim() && profile.playstyle.length < 5) {
            setProfile(prev => ({
                ...prev,
                playstyle: [...prev.playstyle, newTag.trim()]
            }));
            setNewTag('');
        }
    };

    const handleRemoveTag = (index) => {
        setProfile(prev => ({
            ...prev,
            playstyle: prev.playstyle.filter((_, i) => i !== index)
        }));
    };

    const handleSave = () => {
        console.log('Saving profile:', profile);
        if (onSave) onSave(profile);
        alert('บันทึกโปรไฟล์สำเร็จ! ✅');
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
                        <h1 className="text-xl font-bold">แก้ไขโปรไฟล์</h1>
                    </div>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-sm hover:scale-105 transition-all flex items-center gap-2"
                    >
                        <IoCheckmark size={18} />
                        บันทึก
                    </button>
                </div>
            </div>

            <div className="p-6 space-y-6 max-w-2xl mx-auto pb-20">
                {/* Profile Photo */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                    <h2 className="text-lg font-bold mb-4">รูปโปรไฟล์</h2>
                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-accent-cyan">
                                <img src="/avatar.png" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <button className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <IoCamera size={24} className="text-white" />
                            </button>
                        </div>
                        <div className="flex-1">
                            <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2">
                                <IoCamera size={18} />
                                เปลี่ยนรูปโปรไฟล์
                            </button>
                            <p className="text-xs text-gray-400 mt-2">รองรับ JPG, PNG ขนาดไม่เกิน 5MB</p>
                        </div>
                    </div>
                </div>

                {/* Basic Info */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 space-y-4">
                    <h2 className="text-lg font-bold mb-4">ข้อมูลพื้นฐาน</h2>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">ชื่อผู้ใช้</label>
                        <div className="relative">
                            <IoPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                value={profile.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">อายุ</label>
                        <div className="relative">
                            <IoCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="number"
                                value={profile.age}
                                onChange={(e) => handleChange('age', parseInt(e.target.value))}
                                className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">ที่อยู่</label>
                        <div className="relative">
                            <IoLocationSharp className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                value={profile.location}
                                onChange={(e) => handleChange('location', e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">เกี่ยวกับฉัน</label>
                        <textarea
                            value={profile.bio}
                            onChange={(e) => handleChange('bio', e.target.value)}
                            rows={3}
                            maxLength={150}
                            className="w-full px-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all resize-none"
                            placeholder="บอกเล่าเกี่ยวกับตัวคุณ..."
                        />
                        <div className="text-xs text-gray-400 mt-1 text-right">{profile.bio.length}/150</div>
                    </div>
                </div>

                {/* Gaming Info */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 space-y-4">
                    <h2 className="text-lg font-bold mb-4">ข้อมูลเกม</h2>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">แรงค์ปัจจุบัน</label>
                        <div className="relative">
                            <IoTrophy className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select
                                value={profile.rank}
                                onChange={(e) => handleChange('rank', e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all appearance-none"
                            >
                                <option value="Bronze">Bronze</option>
                                <option value="Silver">Silver</option>
                                <option value="Gold">Gold</option>
                                <option value="Platinum">Platinum</option>
                                <option value="Diamond">Diamond</option>
                                <option value="Commander">Commander</option>
                                <option value="Conqueror">Conqueror</option>
                                <option value="Glorious Ruler">Glorious Ruler</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">โรลหลัก (Main Role)</label>
                        <div className="relative">
                            <IoGameController className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select
                                value={profile.role}
                                onChange={(e) => handleChange('role', e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all appearance-none"
                            >
                                <option value="CARRY">Carry (ADC)</option>
                                <option value="MID">Mid Lane</option>
                                <option value="OFF">Off Lane (Dark Slayer)</option>
                                <option value="JUNGLE">Jungle</option>
                                <option value="SUPP">Support / Roam</option>
                            </select>
                        </div>
                    </div>

                    {/* Gamer DNA - Matchmaking Factors */}
                    <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-md font-bold text-accent-gold">🧬 GamiCOn DNA (สำหรับจับคู่)</h3>
                            <button
                                onClick={onTakeQuiz}
                                className="px-3 py-1.5 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-lg text-xs font-bold flex items-center gap-1 hover:scale-105 transition-all shadow-lg"
                            >
                                <IoGameController />
                                วิเคราะห์นิสัย (Quiz)
                            </button>
                        </div>

                        {/* Intent */}
                        <div className="mb-4">
                            <label className="block text-sm font-semibold text-gray-300 mb-2">เป้าหมายการเล่น (Intent)</label>
                            <div className="flex gap-2">
                                {['เล่นขำๆ', 'เน้นสนุก', 'อยากชนะ', 'ไต่แรงค์จริงจัง'].map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleChange('intent', idx / 3)} // Normalize 0-1
                                        className={`flex-1 py-2 text-xs rounded-lg border transition-all ${(profile.intent !== undefined ? profile.intent : 0.5) === idx / 3
                                            ? 'bg-accent-cyan/20 border-accent-cyan text-accent-cyan'
                                            : 'bg-[#1a1d2e] border-white/10 text-gray-400 hover:bg-white/5'
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Availability */}
                        <div className="mb-4">
                            <label className="block text-sm font-semibold text-gray-300 mb-2">เวลาที่สะดวก (เลือกได้หลายข้อ)</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['morning', 'afternoon', 'evening', 'night'].map((time) => (
                                    <button
                                        key={time}
                                        onClick={() => {
                                            const currentTimes = profile.timeSet || [];
                                            const newTimes = currentTimes.includes(time)
                                                ? currentTimes.filter(t => t !== time)
                                                : [...currentTimes, time];
                                            handleChange('timeSet', newTimes);
                                        }}
                                        className={`py-2 px-3 text-xs rounded-lg border transition-all flex items-center justify-between ${(profile.timeSet || []).includes(time)
                                            ? 'bg-accent-purple/20 border-accent-purple text-accent-purple'
                                            : 'bg-[#1a1d2e] border-white/10 text-gray-400 hover:bg-white/5'
                                            }`}
                                    >
                                        <span>
                                            {time === 'morning' && '☀️ เช้า (06-12)'}
                                            {time === 'afternoon' && '🌤️ บ่าย (12-18)'}
                                            {time === 'evening' && '🌆 เย็น (18-24)'}
                                            {time === 'night' && '🌙 ดึก (00-06)'}
                                        </span>
                                        {(profile.timeSet || []).includes(time) && <IoCheckmark size={14} />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Flexibility Slider */}
                        <div className="mb-4">
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                ความยืดหยุ่นในตำแหน่ง (Flex Role)
                                <span className="float-right text-accent-cyan">{Math.round((profile.flex || 0.5) * 100)}%</span>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={(profile.flex || 0.5) * 100}
                                onChange={(e) => handleChange('flex', parseInt(e.target.value) / 100)}
                                className="w-full h-2 bg-[#1a1d2e] rounded-lg appearance-none cursor-pointer accent-accent-cyan"
                            />
                            <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                                <span>เล่นตำแหน่งเดียว</span>
                                <span>เล่นได้ทุกตำแหน่ง</span>
                            </div>
                        </div>

                        {/* Communication */}
                        <div className="mb-2">
                            <label className="block text-sm font-semibold text-gray-300 mb-2">ไมโครโฟน / สื่อสาร</label>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleChange('mic', 1.0)}
                                    className={`flex-1 py-2 text-xs rounded-lg border transition-all ${profile.mic === 1.0
                                        ? 'bg-green-500/20 border-green-500 text-green-400'
                                        : 'bg-[#1a1d2e] border-white/10 text-gray-400'
                                        }`}
                                >
                                    🎙️ เปิดไมค์ตลอด
                                </button>
                                <button
                                    onClick={() => handleChange('mic', 0.5)}
                                    className={`flex-1 py-2 text-xs rounded-lg border transition-all ${profile.mic === 0.5
                                        ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
                                        : 'bg-[#1a1d2e] border-white/10 text-gray-400'
                                        }`}
                                >
                                    💬 พิมพ์เอา
                                </button>
                                <button
                                    onClick={() => handleChange('mic', 0.0)}
                                    className={`flex-1 py-2 text-xs rounded-lg border transition-all ${profile.mic === 0.0
                                        ? 'bg-red-500/20 border-red-500 text-red-400'
                                        : 'bg-[#1a1d2e] border-white/10 text-gray-400'
                                        }`}
                                >
                                    🔇 ไม่สื่อสาร
                                </button>
                            </div>
                        </div>

                    </div>


                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">เกมโปรด (สูงสุด 5 เกม)</label>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {profile.favoriteGames.map((game, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-cyan/20 border border-accent-cyan/30 rounded-full text-sm font-semibold text-accent-cyan"
                                >
                                    {game}
                                    <button
                                        onClick={() => handleRemoveGame(index)}
                                        className="hover:bg-accent-cyan/30 rounded-full p-0.5 transition-all"
                                    >
                                        <IoClose size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        {profile.favoriteGames.length < 5 && (
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={newGame}
                                    onChange={(e) => setNewGame(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddGame()}
                                    placeholder="เพิ่มเกม..."
                                    className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all"
                                />
                                <button
                                    onClick={handleAddGame}
                                    className="px-4 py-2 bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/30 rounded-xl transition-all"
                                >
                                    <IoAdd size={20} className="text-accent-cyan" />
                                </button>
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">สไตล์การเล่น (สูงสุด 5 แท็ก)</label>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {profile.playstyle.map((tag, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-purple/20 border border-accent-purple/30 rounded-full text-sm font-semibold text-purple-200"
                                >
                                    {tag}
                                    <button
                                        onClick={() => handleRemoveTag(index)}
                                        className="hover:bg-accent-purple/30 rounded-full p-0.5 transition-all"
                                    >
                                        <IoClose size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        {profile.playstyle.length < 5 && (
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                                    placeholder="เพิ่มแท็ก..."
                                    className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-accent-cyan/50 transition-all"
                                />
                                <button
                                    onClick={handleAddTag}
                                    className="px-4 py-2 bg-accent-purple/20 hover:bg-accent-purple/30 border border-accent-purple/30 rounded-xl transition-all"
                                >
                                    <IoAdd size={20} className="text-accent-purple" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditProfile;
