import { useState } from 'react';
import {
    IoArrowBack,
    IoNotifications,
    IoShield,
    IoEye,
    IoHeart,
    IoLanguage,
    IoMoon,
    IoVolumeHigh,
    IoLogOut,
    IoChevronForward,
    IoCheckmark
} from 'react-icons/io5';

function Settings({ onBack, onLogout }) {
    const [settings, setSettings] = useState({
        notifications: {
            matches: true,
            messages: true,
            likes: false,
            promotions: false
        },
        privacy: {
            showOnline: true,
            showDistance: true,
            showAge: true
        },
        preferences: {
            darkMode: true,
            sound: true,
            language: 'th'
        }
    });

    const handleToggle = (category, key) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: !prev[category][key]
            }
        }));
    };

    const handleLogout = () => {
        if (window.confirm('คุณต้องการออกจากระบบหรือไม่?')) {
            if (onLogout) onLogout();
        }
    };

    return (
        <div className="flex-1 h-screen bg-gradient-to-br from-[#1e2139] to-[#1a1d2e] text-white overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#252938]/95 backdrop-blur-xl border-b border-white/10 p-4">
                <div className="flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                    >
                        <IoArrowBack size={20} />
                    </button>
                    <h1 className="text-xl font-bold">การตั้งค่า</h1>
                </div>
            </div>

            <div className="p-6 space-y-6 max-w-2xl mx-auto">
                {/* Notifications Section */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-5">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-cyan/20 flex items-center justify-center">
                            <IoNotifications className="text-accent-cyan" size={20} />
                        </div>
                        <h2 className="text-lg font-bold">การแจ้งเตือน</h2>
                    </div>

                    <div className="space-y-3">
                        <ToggleItem
                            label="การจับคู่ใหม่"
                            description="แจ้งเตือนเมื่อมีคนถูกใจคุณกลับ"
                            checked={settings.notifications.matches}
                            onChange={() => handleToggle('notifications', 'matches')}
                        />
                        <ToggleItem
                            label="ข้อความ"
                            description="แจ้งเตือนข้อความใหม่"
                            checked={settings.notifications.messages}
                            onChange={() => handleToggle('notifications', 'messages')}
                        />
                        <ToggleItem
                            label="ไลค์"
                            description="แจ้งเตือนเมื่อมีคนถูกใจคุณ"
                            checked={settings.notifications.likes}
                            onChange={() => handleToggle('notifications', 'likes')}
                        />
                        <ToggleItem
                            label="โปรโมชั่น"
                            description="รับข้อเสนอพิเศษและโปรโมชั่น"
                            checked={settings.notifications.promotions}
                            onChange={() => handleToggle('notifications', 'promotions')}
                        />
                    </div>
                </div>

                {/* Privacy Section */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-5">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-purple/20 flex items-center justify-center">
                            <IoShield className="text-accent-purple" size={20} />
                        </div>
                        <h2 className="text-lg font-bold">ความเป็นส่วนตัว</h2>
                    </div>

                    <div className="space-y-3">
                        <ToggleItem
                            label="แสดงสถานะออนไลน์"
                            description="ให้ผู้อื่นเห็นว่าคุณออนไลน์อยู่"
                            checked={settings.privacy.showOnline}
                            onChange={() => handleToggle('privacy', 'showOnline')}
                        />
                        <ToggleItem
                            label="แสดงระยะทาง"
                            description="แสดงระยะห่างระหว่างคุณกับผู้อื่น"
                            checked={settings.privacy.showDistance}
                            onChange={() => handleToggle('privacy', 'showDistance')}
                        />
                        <ToggleItem
                            label="แสดงอายุ"
                            description="แสดงอายุของคุณในโปรไฟล์"
                            checked={settings.privacy.showAge}
                            onChange={() => handleToggle('privacy', 'showAge')}
                        />
                    </div>
                </div>

                {/* Preferences Section */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-5">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-gold/20 flex items-center justify-center">
                            <IoEye className="text-accent-gold" size={20} />
                        </div>
                        <h2 className="text-lg font-bold">การตั้งค่าทั่วไป</h2>
                    </div>

                    <div className="space-y-3">
                        <ToggleItem
                            label="โหมดมืด"
                            description="ใช้ธีมสีเข้ม"
                            checked={settings.preferences.darkMode}
                            onChange={() => handleToggle('preferences', 'darkMode')}
                            icon={<IoMoon size={18} />}
                        />
                        <ToggleItem
                            label="เสียง"
                            description="เปิดเสียงแจ้งเตือนและเอฟเฟกต์"
                            checked={settings.preferences.sound}
                            onChange={() => handleToggle('preferences', 'sound')}
                            icon={<IoVolumeHigh size={18} />}
                        />

                        <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                            <div className="flex items-center gap-3">
                                <IoLanguage className="text-gray-400" size={18} />
                                <div>
                                    <div className="text-sm font-semibold">ภาษา</div>
                                    <div className="text-xs text-gray-400">เลือกภาษาที่ใช้งาน</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-accent-cyan">ไทย</span>
                                <IoChevronForward className="text-gray-400" size={16} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account Actions */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-5 space-y-3">
                    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-3">
                            <IoHeart className="text-accent-pink" size={20} />
                            <span className="text-sm font-semibold">จัดการการสมัครสมาชิก</span>
                        </div>
                        <IoChevronForward className="text-gray-400" size={16} />
                    </button>

                    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-3">
                            <IoShield className="text-accent-cyan" size={20} />
                            <span className="text-sm font-semibold">ความปลอดภัยและการรายงาน</span>
                        </div>
                        <IoChevronForward className="text-gray-400" size={16} />
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all font-semibold"
                    >
                        <IoLogOut size={20} />
                        ออกจากระบบ
                    </button>
                </div>

                {/* App Info */}
                <div className="text-center text-sm text-gray-500 pb-6">
                    <p>เวอร์ชัน 1.0.0</p>
                    <p className="mt-1">© 2024 Gaming Dating App</p>
                </div>
            </div>
        </div>
    );
}

// Toggle Item Component
function ToggleItem({ label, description, checked, onChange, icon }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3 flex-1">
                {icon && <div className="text-gray-400">{icon}</div>}
                <div>
                    <div className="text-sm font-semibold">{label}</div>
                    <div className="text-xs text-gray-400">{description}</div>
                </div>
            </div>
            <button
                onClick={onChange}
                className={`relative w-12 h-6 rounded-full transition-all ${checked ? 'bg-accent-cyan' : 'bg-gray-600'
                    }`}
            >
                <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all flex items-center justify-center ${checked ? 'translate-x-6' : 'translate-x-0'
                        }`}
                >
                    {checked && <IoCheckmark size={12} className="text-accent-cyan" />}
                </div>
            </button>
        </div>
    );
}

export default Settings;
