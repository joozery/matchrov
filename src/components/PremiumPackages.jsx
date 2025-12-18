import { useState } from 'react';
import {
    IoArrowBack,
    IoDiamond,
    IoCheckmark,
    IoClose,
    IoInfinite,
    IoHeart,
    IoEye,
    IoFlash,
    IoStar,
    IoShield,
    IoTrophy,
    IoRocket
} from 'react-icons/io5';

function PremiumPackages({ onBack, onPurchase }) {
    const [selectedPlan, setSelectedPlan] = useState('monthly');

    const plans = [
        {
            id: 'weekly',
            name: 'รายสัปดาห์',
            duration: '7 วัน',
            price: 99,
            pricePerDay: 14,
            badge: null,
            color: 'from-blue-500 to-cyan-500'
        },
        {
            id: 'monthly',
            name: 'รายเดือน',
            duration: '30 วัน',
            price: 299,
            pricePerDay: 10,
            badge: 'ยอดนิยม',
            color: 'from-accent-purple to-accent-cyan',
            savings: 'ประหยัด 25%'
        },
        {
            id: 'yearly',
            name: 'รายปี',
            duration: '365 วัน',
            price: 1999,
            pricePerDay: 5.5,
            badge: 'คุ้มที่สุด',
            color: 'from-accent-gold to-yellow-500',
            savings: 'ประหยัด 60%'
        }
    ];

    const features = [
        {
            icon: <IoInfinite size={24} />,
            title: 'ไลค์ไม่จำกัด',
            description: 'ปัดการ์ดได้ไม่จำกัดต่อวัน',
            premium: true
        },
        {
            icon: <IoEye size={24} />,
            title: 'ดูคนที่ถูกใจคุณ',
            description: 'ดูว่าใครถูกใจคุณก่อนที่คุณจะปัด',
            premium: true
        },
        {
            icon: <IoFlash size={24} />,
            title: 'Super Like 5 ครั้ง/วัน',
            description: 'โดดเด่นกว่าคนอื่นด้วย Super Like',
            premium: true
        },
        {
            icon: <IoRocket size={24} />,
            title: 'Boost รายเดือน',
            description: 'เพิ่มโอกาสการจับคู่ถึง 10 เท่า',
            premium: true
        },
        {
            icon: <IoHeart size={24} />,
            title: 'Rewind ไม่จำกัด',
            description: 'ย้อนกลับการปัดที่ผิดพลาด',
            premium: true
        },
        {
            icon: <IoShield size={24} />,
            title: 'โหมดไม่ระบุตัวตน',
            description: 'ซ่อนโปรไฟล์จากคนที่คุณไม่ได้ถูกใจ',
            premium: true
        },
        {
            icon: <IoStar size={24} />,
            title: 'ป้าย Premium',
            description: 'แสดงสถานะ Premium ในโปรไฟล์',
            premium: true
        },
        {
            icon: <IoTrophy size={24} />,
            title: 'ลำดับความสำคัญ',
            description: 'โปรไฟล์ของคุณจะแสดงก่อนคนอื่น',
            premium: true
        }
    ];

    const handlePurchase = () => {
        const plan = plans.find(p => p.id === selectedPlan);
        console.log('Purchasing plan:', plan);

        if (onPurchase) {
            onPurchase(plan);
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
                    <div>
                        <h1 className="text-xl font-bold">แพ็คเกจ Premium</h1>
                        <p className="text-xs text-gray-400">เลือกแพ็คเกจที่เหมาะกับคุณ</p>
                    </div>
                </div>
            </div>

            <div className="p-6 max-w-6xl mx-auto pb-32">
                {/* Hero Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-accent-gold to-yellow-500 rounded-3xl mb-4 shadow-2xl shadow-accent-gold/30 animate-pulse">
                        <IoDiamond size={40} className="text-primary" />
                    </div>
                    <h2 className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-accent-gold to-yellow-500 bg-clip-text text-transparent">
                        ปลดล็อกประสบการณ์เต็มรูปแบบ
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        เพิ่มโอกาสในการจับคู่และค้นหาคู่หูเล่นเกมในฝันของคุณ
                    </p>
                </div>

                {/* Pricing Plans */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                    {plans.map((plan) => (
                        <div
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan.id)}
                            className={`relative cursor-pointer transition-all duration-300 ${selectedPlan === plan.id
                                ? 'scale-105 z-10'
                                : 'scale-100 hover:scale-102'
                                }`}
                        >
                            {/* Popular Badge */}
                            {plan.badge && (
                                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r ${plan.color} rounded-full text-xs font-bold text-white shadow-lg z-20`}>
                                    {plan.badge}
                                </div>
                            )}

                            <div
                                className={`relative overflow-hidden rounded-2xl border-2 transition-all ${selectedPlan === plan.id
                                    ? `border-transparent bg-gradient-to-br ${plan.color} p-[2px]`
                                    : 'border-white/10 bg-[#252938]/80'
                                    }`}
                            >
                                <div className="bg-[#252938] rounded-2xl p-6 h-full">
                                    {/* Plan Name */}
                                    <div className="text-center mb-4">
                                        <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                                        <p className="text-sm text-gray-400">{plan.duration}</p>
                                    </div>

                                    {/* Price */}
                                    <div className="text-center mb-4">
                                        <div className="flex items-baseline justify-center gap-1">
                                            <span className="text-4xl font-extrabold bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
                                                ฿{plan.price}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">
                                            ~฿{plan.pricePerDay}/วัน
                                        </p>
                                        {plan.savings && (
                                            <div className="inline-block mt-2 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs font-bold text-green-400">
                                                {plan.savings}
                                            </div>
                                        )}
                                    </div>

                                    {/* Selection Indicator */}
                                    <div className="flex justify-center">
                                        <div
                                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedPlan === plan.id
                                                ? 'border-accent-cyan bg-accent-cyan'
                                                : 'border-gray-600'
                                                }`}
                                        >
                                            {selectedPlan === plan.id && (
                                                <IoCheckmark size={16} className="text-white" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Features Grid */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-6 text-center">ฟีเจอร์ทั้งหมด</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 p-4 bg-[#252938]/80 backdrop-blur-xl rounded-xl border border-white/10 hover:border-accent-cyan/30 transition-all"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center text-accent-cyan flex-shrink-0">
                                    {feature.icon}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold mb-1">{feature.title}</h4>
                                    <p className="text-sm text-gray-400">{feature.description}</p>
                                </div>
                                <IoCheckmark size={20} className="text-green-500 flex-shrink-0" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparison Table */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 mb-8">
                    <h3 className="text-xl font-bold mb-4 text-center">เปรียบเทียบแพ็คเกจ</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="text-left py-3 px-4 font-semibold">ฟีเจอร์</th>
                                    <th className="text-center py-3 px-4 font-semibold">ฟรี</th>
                                    <th className="text-center py-3 px-4 font-semibold text-accent-gold">Premium</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-white/10">
                                    <td className="py-3 px-4">ไลค์ต่อวัน</td>
                                    <td className="text-center py-3 px-4 text-gray-400">10</td>
                                    <td className="text-center py-3 px-4 text-accent-gold font-bold">ไม่จำกัด</td>
                                </tr>
                                <tr className="border-b border-white/10">
                                    <td className="py-3 px-4">Super Like</td>
                                    <td className="text-center py-3 px-4 text-gray-400">1/วัน</td>
                                    <td className="text-center py-3 px-4 text-accent-gold font-bold">5/วัน</td>
                                </tr>
                                <tr className="border-b border-white/10">
                                    <td className="py-3 px-4">ดูคนที่ถูกใจคุณ</td>
                                    <td className="text-center py-3 px-4"><IoClose className="text-red-500 mx-auto" size={20} /></td>
                                    <td className="text-center py-3 px-4"><IoCheckmark className="text-green-500 mx-auto" size={20} /></td>
                                </tr>
                                <tr className="border-b border-white/10">
                                    <td className="py-3 px-4">Boost</td>
                                    <td className="text-center py-3 px-4"><IoClose className="text-red-500 mx-auto" size={20} /></td>
                                    <td className="text-center py-3 px-4 text-accent-gold font-bold">1/เดือน</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4">Rewind</td>
                                    <td className="text-center py-3 px-4"><IoClose className="text-red-500 mx-auto" size={20} /></td>
                                    <td className="text-center py-3 px-4"><IoCheckmark className="text-green-500 mx-auto" size={20} /></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Testimonials */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-6 text-center">ผู้ใช้งานพูดถึงเรา</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            {
                                name: 'Alex',
                                text: 'Premium ช่วยให้ผมหาคู่หูเล่นเกมได้เร็วมาก! คุ้มค่าทุกบาท',
                                rating: 5
                            },
                            {
                                name: 'Sarah',
                                text: 'ฟีเจอร์ดูคนที่ถูกใจเราสุดยอดมาก ประหยัดเวลาได้เยอะ',
                                rating: 5
                            },
                            {
                                name: 'Mike',
                                text: 'Boost ช่วยเพิ่มโอกาสการจับคู่ได้จริงๆ แนะนำเลย!',
                                rating: 5
                            }
                        ].map((testimonial, index) => (
                            <div
                                key={index}
                                className="p-4 bg-[#252938]/80 backdrop-blur-xl rounded-xl border border-white/10"
                            >
                                <div className="flex gap-1 mb-2">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <IoStar key={i} className="text-accent-gold" size={16} />
                                    ))}
                                </div>
                                <p className="text-sm text-gray-300 mb-3">"{testimonial.text}"</p>
                                <p className="text-xs font-bold text-accent-cyan">- {testimonial.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fixed Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#252938]/95 backdrop-blur-xl border-t border-white/10 p-4 z-20">
                <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-gray-400">แพ็คเกจที่เลือก</p>
                        <p className="font-bold text-lg">
                            {plans.find(p => p.id === selectedPlan)?.name} - ฿{plans.find(p => p.id === selectedPlan)?.price}
                        </p>
                    </div>
                    <button
                        onClick={handlePurchase}
                        className="px-8 py-3 bg-gradient-to-r from-accent-gold to-yellow-500 rounded-xl font-bold text-primary hover:scale-105 transition-all shadow-lg hover:shadow-accent-gold/30 flex items-center gap-2"
                    >
                        <IoDiamond size={20} />
                        อัพเกรดเลย
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PremiumPackages;
