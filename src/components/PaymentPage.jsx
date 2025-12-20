import { useState } from 'react';
import {
    IoArrowBack,
    IoDiamond,
    IoCheckmark,
    IoCard,
    IoWallet,
    IoQrCode,
    IoShield,
    IoClose
} from 'react-icons/io5';

function PaymentPage({ onBack, onPaymentSuccess, packageData }) {
    const [selectedMethod, setSelectedMethod] = useState('creditCard');
    const [paymentStep, setPaymentStep] = useState('method'); // 'method', 'details', 'processing', 'success'
    const [formData, setFormData] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        phoneNumber: '',
        email: ''
    });

    const paymentMethods = [
        {
            id: 'creditCard',
            name: 'บัตรเครดิต/เดบิต',
            icon: <IoCard size={24} />,
            description: 'Visa, Mastercard, JCB',
            available: true
        },
        {
            id: 'promptpay',
            name: 'พร้อมเพย์',
            icon: <IoQrCode size={24} />,
            description: 'สแกน QR Code',
            available: true
        },
        {
            id: 'truewallet',
            name: 'TrueMoney Wallet',
            icon: <IoWallet size={24} />,
            description: 'ชำระผ่าน TrueMoney',
            available: true
        },
        {
            id: 'banking',
            name: 'โอนผ่านธนาคาร',
            icon: <IoWallet size={24} />,
            description: 'โอนเงินผ่านธนาคาร',
            available: true
        }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        // Format card number
        if (name === 'cardNumber') {
            formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
            if (formattedValue.length > 19) return;
        }

        // Format expiry date
        if (name === 'expiryDate') {
            formattedValue = value.replace(/\D/g, '');
            if (formattedValue.length >= 2) {
                formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
            }
            if (formattedValue.length > 5) return;
        }

        // Format CVV
        if (name === 'cvv') {
            formattedValue = value.replace(/\D/g, '').slice(0, 3);
        }

        setFormData(prev => ({ ...prev, [name]: formattedValue }));
    };

    const handleProceedToPayment = () => {
        if (!selectedMethod) {
            alert('กรุณาเลือกวิธีการชำระเงิน');
            return;
        }
        setPaymentStep('details');
    };

    const handleSubmitPayment = (e) => {
        e.preventDefault();

        // Validate based on payment method
        if (selectedMethod === 'creditCard') {
            if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
                alert('กรุณากรอกข้อมูลให้ครบถ้วน');
                return;
            }
        }

        // Simulate payment processing
        setPaymentStep('processing');

        setTimeout(() => {
            setPaymentStep('success');
            setTimeout(() => {
                if (onPaymentSuccess) {
                    onPaymentSuccess(packageData);
                }
            }, 2000);
        }, 2000);
    };

    const renderPaymentMethod = () => {
        return (
            <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">เลือกวิธีการชำระเงิน</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                        <button
                            key={method.id}
                            onClick={() => setSelectedMethod(method.id)}
                            disabled={!method.available}
                            className={`p-4 rounded-xl border-2 transition-all text-left ${selectedMethod === method.id
                                ? 'border-accent-cyan bg-accent-cyan/10'
                                : 'border-white/10 bg-[#1a1d2e] hover:border-white/20'
                                } ${!method.available && 'opacity-50 cursor-not-allowed'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedMethod === method.id ? 'bg-accent-cyan/20 text-accent-cyan' : 'bg-white/5 text-gray-400'
                                    }`}>
                                    {method.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="font-bold text-sm">{method.name}</div>
                                    <div className="text-xs text-gray-400">{method.description}</div>
                                </div>
                                {selectedMethod === method.id && (
                                    <IoCheckmark className="text-accent-cyan" size={20} />
                                )}
                            </div>
                        </button>
                    ))}
                </div>

                <button
                    onClick={handleProceedToPayment}
                    className="w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all mt-6"
                >
                    ดำเนินการต่อ
                </button>
            </div>
        );
    };

    const renderPaymentDetails = () => {
        if (selectedMethod === 'creditCard') {
            return (
                <form onSubmit={handleSubmitPayment} className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">ข้อมูลบัตร</h3>

                    <div>
                        <label className="block text-sm font-semibold mb-2">หมายเลขบัตร</label>
                        <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-3 bg-[#1a1d2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2">ชื่อบนบัตร</label>
                        <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            placeholder="JOHN DOE"
                            className="w-full px-4 py-3 bg-[#1a1d2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 transition-all uppercase"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">วันหมดอายุ</label>
                            <input
                                type="text"
                                name="expiryDate"
                                value={formData.expiryDate}
                                onChange={handleInputChange}
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 bg-[#1a1d2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">CVV</label>
                            <input
                                type="text"
                                name="cvv"
                                value={formData.cvv}
                                onChange={handleInputChange}
                                placeholder="123"
                                className="w-full px-4 py-3 bg-[#1a1d2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 p-3 bg-accent-cyan/10 border border-accent-cyan/20 rounded-xl text-sm">
                        <IoShield className="text-accent-cyan" size={20} />
                        <span className="text-gray-300">การชำระเงินของคุณปลอดภัยและเข้ารหัส</span>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all"
                    >
                        ชำระเงิน ฿{packageData?.price || 0}
                    </button>
                </form>
            );
        }

        if (selectedMethod === 'promptpay') {
            return (
                <div className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">สแกน QR Code เพื่อชำระเงิน</h3>

                    <div className="bg-white p-6 rounded-2xl">
                        <div className="w-64 h-64 mx-auto bg-gray-200 rounded-xl flex items-center justify-center">
                            <div className="text-center text-gray-600">
                                <IoQrCode size={80} className="mx-auto mb-2" />
                                <p className="text-sm">QR Code จะแสดงที่นี่</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-sm text-gray-400 mb-2">จำนวนเงิน</p>
                        <p className="text-3xl font-bold text-accent-cyan">฿{packageData?.price || 0}</p>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                        <p className="text-sm text-yellow-200">
                            ⏰ กรุณาชำระเงินภายใน 15 นาที
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setPaymentStep('processing');
                            setTimeout(() => setPaymentStep('success'), 2000);
                        }}
                        className="w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all"
                    >
                        ฉันชำระเงินแล้ว
                    </button>
                </div>
            );
        }

        if (selectedMethod === 'truewallet') {
            return (
                <form onSubmit={handleSubmitPayment} className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">TrueMoney Wallet</h3>

                    <div>
                        <label className="block text-sm font-semibold mb-2">หมายเลขโทรศัพท์</label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="0812345678"
                            className="w-full px-4 py-3 bg-[#1a1d2e] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-cyan/50 transition-all"
                            required
                        />
                    </div>

                    <div className="text-center p-4 bg-[#1a1d2e] rounded-xl">
                        <p className="text-sm text-gray-400 mb-2">จำนวนเงิน</p>
                        <p className="text-3xl font-bold text-accent-cyan">฿{packageData?.price || 0}</p>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all"
                    >
                        ชำระเงิน
                    </button>
                </form>
            );
        }

        if (selectedMethod === 'banking') {
            return (
                <div className="space-y-4">
                    <h3 className="text-xl font-bold mb-4">โอนเงินผ่านบัญชีธนาคาร</h3>

                    <div className="bg-[#1a1d2e] p-4 rounded-xl border border-white/10 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#00cc00] rounded-lg flex items-center justify-center text-white font-bold text-xs">
                                KBANK
                            </div>
                            <div>
                                <p className="font-bold">ธนาคารกสิกรไทย</p>
                                <p className="text-sm text-gray-400">บจก. เกมมิคอน (ประเทศไทย)</p>
                            </div>
                        </div>

                        <div className="bg-white/5 p-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-colors"
                            onClick={() => navigator.clipboard.writeText('012-3-45678-9')}
                        >
                            <div>
                                <p className="text-xs text-gray-400">เลขที่บัญชี</p>
                                <p className="text-xl font-mono font-bold tracking-wider text-accent-cyan">012-3-45678-9</p>
                            </div>
                            <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300 group-hover:bg-accent-cyan group-hover:text-black transition-colors">Copy</span>
                        </div>
                    </div>

                    <div className="text-center p-4 bg-[#1a1d2e] rounded-xl border border-white/5">
                        <p className="text-sm text-gray-400 mb-2">ยอดโอนที่ต้องชำระ</p>
                        <p className="text-3xl font-bold text-accent-cyan">฿{packageData?.price || 0}</p>
                        <p className="text-xs text-red-400 mt-2">*กรุณาโอนยอดให้ตรงจุดทศนิยมเพื่อให้ระบบตรวจสอบได้รวดเร็ว</p>
                    </div>

                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex gap-3 items-start">
                        <IoShield className="text-yellow-500 mt-0.5 shrink-0" />
                        <p className="text-xs text-yellow-200">
                            หลังจากโอนเงินเรียบร้อยแล้ว กรุณากดปุ่ม "แจ้งโอนเงิน" ด้านล่าง ระบบจะใช้เวลาตรวจสอบประมาณ 1-3 นาที
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setPaymentStep('processing');
                            setTimeout(() => setPaymentStep('success'), 3000);
                        }}
                        className="w-full py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all"
                    >
                        แจ้งโอนเงิน
                    </button>
                </div>
            );
        }

        return null;
    };

    const renderProcessing = () => {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple mx-auto mb-6 flex items-center justify-center animate-pulse">
                    <IoDiamond size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">กำลังดำเนินการ...</h3>
                <p className="text-gray-400">กรุณารอสักครู่</p>
            </div>
        );
    };

    const renderSuccess = () => {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-green-500/20 border-4 border-green-500 mx-auto mb-6 flex items-center justify-center">
                    <IoCheckmark size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2">ชำระเงินสำเร็จ!</h3>
                <p className="text-gray-400 mb-6">ขอบคุณที่ใช้บริการ</p>

                <div className="bg-[#252938]/80 rounded-2xl p-6 max-w-md mx-auto mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-gray-400">แพ็คเกจ</span>
                        <span className="font-bold">
                            {packageData?.diamonds
                                ? `${packageData.diamonds.toLocaleString()} เพชร`
                                : packageData?.name
                            }
                        </span>
                    </div>
                    {packageData?.bonus > 0 && (
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-400">โบนัส</span>
                            <span className="font-bold text-accent-gold">+{packageData.bonus} เพชร</span>
                        </div>
                    )}
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-gray-400">รายละเอียด</span>
                        <span className="font-bold">
                            {packageData?.diamonds ? 'เติมเงินสำเร็จ' : packageData?.duration}
                        </span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-gray-400">ยอดชำระ</span>
                        <span className="text-2xl font-bold text-accent-cyan">฿{packageData?.price}</span>
                    </div>
                </div>

                <button
                    onClick={() => onBack && onBack()}
                    className="px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl font-bold text-white hover:scale-105 transition-all"
                >
                    เสร็จสิ้น
                </button>
            </div>
        );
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
                            <h1 className="text-xl font-bold">ชำระเงิน</h1>
                            <p className="text-xs text-gray-400">
                                {paymentStep === 'method' && 'เลือกวิธีการชำระเงิน'}
                                {paymentStep === 'details' && 'กรอกข้อมูลการชำระเงิน'}
                                {paymentStep === 'processing' && 'กำลังดำเนินการ'}
                                {paymentStep === 'success' && 'สำเร็จ'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 max-w-2xl mx-auto pb-20">
                {/* Package Summary */}
                {paymentStep !== 'success' && (
                    <div className="bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10 border border-accent-cyan/20 rounded-2xl p-6 mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">แพ็คเกจที่เลือก</p>
                                <h3 className="text-xl font-bold">
                                    {packageData?.diamonds
                                        ? `${packageData.diamonds.toLocaleString()} เพชร ${packageData.bonus ? `(+${packageData.bonus})` : ''}`
                                        : (packageData?.name || 'Premium Package')
                                    }
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {packageData?.diamonds ? 'เติมเพชร' : (packageData?.duration || '30 วัน')}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-400 mb-1">ยอดชำระ</p>
                                <p className="text-3xl font-bold text-accent-cyan">฿{packageData?.price || 0}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Payment Steps */}
                <div className="bg-[#252938]/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                    {paymentStep === 'method' && renderPaymentMethod()}
                    {paymentStep === 'details' && renderPaymentDetails()}
                    {paymentStep === 'processing' && renderProcessing()}
                    {paymentStep === 'success' && renderSuccess()}
                </div>

                {/* Back Button */}
                {paymentStep === 'details' && (
                    <button
                        onClick={() => setPaymentStep('method')}
                        className="w-full mt-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-all"
                    >
                        กลับ
                    </button>
                )}
            </div>
        </div>
    );
}

export default PaymentPage;
