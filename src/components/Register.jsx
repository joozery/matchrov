import { useState } from 'react';
import { IoMail, IoLockClosed, IoEye, IoEyeOff, IoPerson, IoCalendar, IoLogoGoogle, IoLogoFacebook, IoGameController } from 'react-icons/io5';

function Register({ onSwitchToLogin, onRegisterSuccess }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        birthdate: '',
        agreeTerms: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('รหัสผ่านไม่ตรงกัน!');
            return;
        }

        if (!formData.agreeTerms) {
            alert('กรุณายอมรับข้อกำหนดและเงื่อนไข');
            return;
        }

        console.log('Register:', formData);
        if (onRegisterSuccess) {
            onRegisterSuccess();
        }
    };

    const handleSocialRegister = (provider) => {
        console.log(`Register with ${provider}`);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Gaming Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(/gaming_login_background_1766090784006.png)',
                    filter: 'blur(2px) brightness(0.3)',
                }}
            ></div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d2e]/90 via-[#252938]/80 to-[#1a1d2e]/90"></div>

            {/* Animated Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-accent-purple rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 10}s`,
                            opacity: Math.random() * 0.6 + 0.2,
                        }}
                    ></div>
                ))}
            </div>

            {/* Floating Gaming Icons */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <IoGameController
                    className="absolute text-accent-cyan/10 animate-float-slow"
                    size={100}
                    style={{ top: '15%', right: '8%', animationDelay: '1s' }}
                />
                <IoGameController
                    className="absolute text-accent-purple/10 animate-float-slow"
                    size={90}
                    style={{ bottom: '20%', left: '12%', animationDelay: '3s' }}
                />
            </div>

            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-accent-purple/3 to-transparent animate-scanline"></div>

            {/* Register Card */}
            <div className="w-full max-w-md relative z-10">
                {/* Logo/Brand */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-cyan to-accent-purple rounded-2xl mb-3 shadow-2xl shadow-accent-purple/50 transform -rotate-12 hover:rotate-0 transition-all duration-500 hover:scale-110">
                        <IoGameController size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-white mb-1 drop-shadow-lg">เริ่มต้นการผจญภัย!</h1>
                    <p className="text-sm text-gray-300 drop-shadow">สร้างบัญชีเพื่อค้นหาคู่หูเล่นเกม</p>
                </div>

                {/* Register Form */}
                <div className="bg-[#252938]/90 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 shadow-2xl shadow-black/50 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                        {/* Name Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-300 mb-1.5">ชื่อผู้ใช้</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-cyan transition-colors">
                                    <IoPerson size={18} />
                                </div>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="ชื่อของคุณ"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e]/80 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 focus:bg-[#1e2139] focus:shadow-lg focus:shadow-accent-cyan/10 transition-all"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-300 mb-1.5">อีเมล</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-cyan transition-colors">
                                    <IoMail size={18} />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e]/80 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 focus:bg-[#1e2139] focus:shadow-lg focus:shadow-accent-cyan/10 transition-all"
                                />
                            </div>
                        </div>

                        {/* Birthdate Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-300 mb-1.5">วันเกิด</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-cyan transition-colors">
                                    <IoCalendar size={18} />
                                </div>
                                <input
                                    type="date"
                                    name="birthdate"
                                    value={formData.birthdate}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-[#1a1d2e]/80 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 focus:bg-[#1e2139] focus:shadow-lg focus:shadow-accent-cyan/10 transition-all"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-300 mb-1.5">รหัสผ่าน</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-cyan transition-colors">
                                    <IoLockClosed size={18} />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    minLength={8}
                                    className="w-full pl-10 pr-10 py-2.5 bg-[#1a1d2e]/80 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 focus:bg-[#1e2139] focus:shadow-lg focus:shadow-accent-cyan/10 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent-cyan transition-colors"
                                >
                                    {showPassword ? <IoEyeOff size={18} /> : <IoEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-300 mb-1.5">ยืนยันรหัสผ่าน</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-cyan transition-colors">
                                    <IoLockClosed size={18} />
                                </div>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                    className="w-full pl-10 pr-10 py-2.5 bg-[#1a1d2e]/80 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 focus:bg-[#1e2139] focus:shadow-lg focus:shadow-accent-cyan/10 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent-cyan transition-colors"
                                >
                                    {showConfirmPassword ? <IoEyeOff size={18} /> : <IoEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Terms Agreement */}
                        <div className="pt-1">
                            <label className="flex items-start gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    name="agreeTerms"
                                    checked={formData.agreeTerms}
                                    onChange={handleChange}
                                    required
                                    className="w-3.5 h-3.5 mt-0.5 rounded border-gray-600 bg-[#1a1d2e] text-accent-cyan focus:ring-accent-cyan focus:ring-offset-0"
                                />
                                <span className="text-xs text-gray-400 group-hover:text-white transition-colors leading-tight">
                                    ฉันยอมรับ{' '}
                                    <button type="button" className="text-accent-cyan hover:text-accent-purple transition-colors">
                                        ข้อกำหนด
                                    </button>
                                    {' '}และ{' '}
                                    <button type="button" className="text-accent-cyan hover:text-accent-purple transition-colors">
                                        นโยบาย
                                    </button>
                                </span>
                            </label>
                        </div>

                        {/* Register Button */}
                        <button
                            type="submit"
                            className="w-full py-2.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-sm text-white shadow-lg shadow-accent-cyan/30 hover:shadow-accent-cyan/50 hover:scale-[1.02] transition-all relative overflow-hidden group"
                        >
                            <span className="relative z-10">สร้างบัญชี</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="px-3 bg-[#252938] text-gray-400">หรือสมัครด้วย</span>
                        </div>
                    </div>

                    {/* Social Register */}
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => handleSocialRegister('Google')}
                            className="flex items-center justify-center gap-1.5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-medium transition-all hover:scale-[1.02] hover:border-white/20"
                        >
                            <IoLogoGoogle size={18} className="text-red-500" />
                            Google
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSocialRegister('Facebook')}
                            className="flex items-center justify-center gap-1.5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-medium transition-all hover:scale-[1.02] hover:border-white/20"
                        >
                            <IoLogoFacebook size={18} className="text-blue-500" />
                            Facebook
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="mt-4 text-center">
                        <p className="text-sm text-gray-400">
                            มีบัญชีอยู่แล้ว?{' '}
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="text-accent-cyan hover:text-accent-purple font-bold transition-colors"
                            >
                                เข้าสู่ระบบ
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
