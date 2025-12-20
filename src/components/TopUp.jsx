import { useState } from 'react';
import {
    IoArrowBack,
    IoDiamond,
    IoCheckmarkCircle,
    IoFlash,
    IoSparkles,
    IoArrowUndo,
    IoHeart,
    IoStar,
    IoWallet
} from 'react-icons/io5';

function TopUp({ onBack, onPurchase, currentDiamonds = 0 }) {
    const [selectedPackage, setSelectedPackage] = useState(null);

    // Function to handle package selection
    const handleSelectPackage = (id, diamonds, bonus, price) => {
        setSelectedPackage({ id, diamonds, bonus, price, name: `${diamonds} Diamonds` });
    };

    // Function to confirm selection
    const confirmSelection = () => {
        if (selectedPackage && onPurchase) {
            onPurchase(selectedPackage);
        }
    };

    return (
        <div className="flex-1 h-screen bg-gradient-to-br from-[#1e2139] to-[#1a1d2e] text-white overflow-y-auto custom-scrollbar">
            {/* Header with Back Button */}
            <div className="sticky top-0 z-50 bg-[#252938]/95 backdrop-blur-xl border-b border-white/10 p-4">
                <div className="max-w-4xl mx-auto flex items-center gap-3">
                    <button
                        onClick={onBack}
                        className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/5"
                    >
                        <IoArrowBack size={20} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Top Up Store</h1>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto pb-24 pt-6">
                {/* Store Header Info */}
                <header className="text-center mb-10 px-4">
                    <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 shadow-[0_0_15px_rgba(70,195,222,0.3)]">
                        <IoDiamond className="text-4xl text-accent-cyan animate-pulse" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
                        ร้านค้า <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">เพชร</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-lg mx-auto leading-relaxed">
                        เติมเพชรเพื่อปลดล็อกประสบการณ์สูงสุด บูสต์โปรไฟล์ และเพิ่มโอกาสการแมตช์!
                    </p>
                </header>

                {/* Balance Display */}
                <div className="bg-[#1e2336] rounded-2xl p-6 mx-4 mb-8 border border-white/10 shadow-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                            <IoWallet className="text-3xl text-accent-gold" />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">ยอดคงเหลือของคุณ</p>
                            <div className="flex items-center gap-2">
                                <IoDiamond className="text-accent-cyan" size={24} />
                                <span className="text-3xl font-black text-white">{currentDiamonds.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white transition-all hidden md:block">
                        History
                    </button>
                </div>

                {/* Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 mb-12">
                    {/* Package 1 */}
                    <div
                        className={`relative group bg-[#1e2336] hover:bg-[#252938] border-2 ${selectedPackage?.id === 1 ? 'border-accent-cyan bg-[#252a40]' : 'border-transparent hover:border-white/10'} rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-cyan/10`}
                        onClick={() => handleSelectPackage(1, 100, 10, 99)}
                    >
                        <div className="absolute top-4 left-4 bg-accent-cyan/10 text-accent-cyan text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Popular
                        </div>

                        <div className="flex flex-col items-center text-center mt-6">
                            <div className="w-24 h-24 bg-accent-cyan/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <IoDiamond className="text-5xl text-accent-cyan drop-shadow-[0_0_10px_rgba(70,195,222,0.5)]" />
                            </div>

                            <h3 className="text-3xl font-black text-white mb-2">100 GamiCoin</h3>
                            <p className="text-accent-green font-bold text-sm mb-6">+10 โบนัส!</p>

                            <div className="w-full h-px bg-white/5 mb-6"></div>

                            <div className="text-2xl font-bold text-white group-hover:text-accent-cyan transition-colors">
                                ฿59.00
                            </div>
                        </div>

                        {selectedPackage?.id === 1 && (
                            <div className="absolute top-4 right-4 text-accent-cyan animate-scale-in">
                                <IoCheckmarkCircle size={28} />
                            </div>
                        )}
                    </div>

                    {/* Package 2 */}
                    <div
                        className={`relative group bg-gradient-to-b from-[#2a2f45] to-[#1e2336] border-2 ${selectedPackage?.id === 2 ? 'border-accent-gold' : 'border-accent-gold/50'} rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-gold/20`}
                        onClick={() => handleSelectPackage(2, 550, 100, 499)}
                    >
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-accent-gold to-yellow-500 text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg z-10 uppercase tracking-wide flex items-center gap-1">
                            <IoSparkles /> Best Value
                        </div>

                        <div className="flex flex-col items-center text-center mt-6">
                            <div className="w-24 h-24 bg-accent-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative">
                                <IoFlash className="text-5xl text-accent-gold drop-shadow-[0_0_15px_rgba(255,200,58,0.5)] animate-pulse" />
                            </div>

                            <h3 className="text-3xl font-black text-white mb-2">550 GamiCoin</h3>
                            <p className="text-accent-green font-bold text-sm mb-6">+100 โบนัส!</p>

                            <div className="w-full h-px bg-white/5 mb-6"></div>

                            <div className="text-2xl font-bold text-accent-gold">
                                ฿199.00
                            </div>
                        </div>

                        {selectedPackage?.id === 2 && (
                            <div className="absolute top-4 right-4 text-accent-gold animate-scale-in">
                                <IoCheckmarkCircle size={28} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Instant Features Section */}
                <div className="px-4 mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="w-1 h-8 bg-accent-purple rounded-full"></span>
                        Instant Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Feature 1: Rewind */}
                        <div className="bg-[#1e2336] border border-white/5 rounded-2xl p-5 flex flex-col items-center text-center hover:border-accent-orange/50 transition-all hover:bg-[#252938]">
                            <div className="w-14 h-14 rounded-full bg-accent-orange/10 flex items-center justify-center mb-3 text-accent-orange">
                                <IoArrowUndo size={28} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-4">1 Rewind</h3>
                            <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold text-white transition-colors border border-white/5 flex items-center justify-center gap-2">
                                150 <IoDiamond className="text-accent-cyan" size={14} />
                            </button>
                        </div>

                        {/* Feature 2: Like */}
                        <div className="bg-[#1e2336] border border-white/5 rounded-2xl p-5 flex flex-col items-center text-center hover:border-accent-red/50 transition-all hover:bg-[#252938]">
                            <div className="w-14 h-14 rounded-full bg-accent-red/10 flex items-center justify-center mb-3 text-accent-red">
                                <IoHeart size={28} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-4">1 Like</h3>
                            <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold text-white transition-colors border border-white/5 flex items-center justify-center gap-2">
                                50 <IoDiamond className="text-accent-cyan" size={14} />
                            </button>
                        </div>

                        {/* Feature 3: Priority Like */}
                        <div className="bg-[#1e2336] border border-white/5 rounded-2xl p-5 flex flex-col items-center text-center hover:border-accent-gold/50 transition-all hover:bg-[#252938]">
                            <div className="w-14 h-14 rounded-full bg-accent-gold/10 flex items-center justify-center mb-3 text-accent-gold">
                                <IoStar size={28} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-4">1 Priority Like</h3>
                            <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold text-white transition-colors border border-white/5 flex items-center justify-center gap-2">
                                400 <IoDiamond className="text-accent-cyan" size={14} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Subscription Section (Player Pass) */}
                <div className="px-4 mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="w-1 h-8 bg-accent-gold rounded-full"></span>
                        Grab a Player Pass
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {/* 7-Day Pass */}
                        <div
                            className={`relative bg-[#1e2336] hover:bg-[#252938] border-2 ${selectedPackage?.id === 'sub-7d' ? 'border-accent-gold bg-[#252a40]' : 'border-transparent hover:border-white/10'} rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            onClick={() => handleSelectPackage('sub-7d', 0, 0, 59)}
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 text-lg font-bold text-white border border-white/10">7D</div>
                                <h3 className="text-sm font-bold text-white mb-3">7-Day Pass</h3>
                                <div className="flex items-center justify-center bg-black/20 rounded-lg px-3 py-1.5 border border-white/5 w-full">
                                    <span className="text-sm font-bold text-white">฿59</span>
                                </div>
                            </div>
                            {selectedPackage?.id === 'sub-7d' && (
                                <div className="absolute top-2 right-2 text-accent-cyan animate-scale-in">
                                    <IoCheckmarkCircle size={20} />
                                </div>
                            )}
                        </div>

                        {/* 1-Month Pass */}
                        <div
                            className={`relative bg-[#1e2336] hover:bg-[#252938] border-2 ${selectedPackage?.id === 'sub-1m' ? 'border-accent-gold bg-[#252a40]' : 'border-transparent hover:border-white/10'} rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            onClick={() => handleSelectPackage('sub-1m', 0, 0, 79)}
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 text-lg font-bold text-white border border-white/10">1M</div>
                                <h3 className="text-sm font-bold text-white mb-3">1-Month Pass</h3>
                                <div className="flex items-center justify-center bg-black/20 rounded-lg px-3 py-1.5 border border-white/5 w-full">
                                    <span className="text-sm font-bold text-white">฿79</span>
                                </div>
                            </div>
                            {selectedPackage?.id === 'sub-1m' && (
                                <div className="absolute top-2 right-2 text-accent-cyan animate-scale-in">
                                    <IoCheckmarkCircle size={20} />
                                </div>
                            )}
                        </div>

                        {/* 3-Month Pass */}
                        <div
                            className={`relative bg-[#1e2336] hover:bg-[#252938] border-2 ${selectedPackage?.id === 'sub-3m' ? 'border-accent-gold bg-[#252a40]' : 'border-transparent hover:border-white/10'} rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            onClick={() => handleSelectPackage('sub-3m', 0, 0, 199)}
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 text-lg font-bold text-white border border-white/10">3M</div>
                                <h3 className="text-sm font-bold text-white mb-3">3-Month Pass</h3>
                                <div className="flex items-center justify-center bg-black/20 rounded-lg px-3 py-1.5 border border-white/5 w-full">
                                    <span className="text-sm font-bold text-white">฿199</span>
                                </div>
                            </div>
                            {selectedPackage?.id === 'sub-3m' && (
                                <div className="absolute top-2 right-2 text-accent-cyan animate-scale-in">
                                    <IoCheckmarkCircle size={20} />
                                </div>
                            )}
                        </div>

                        {/* 6-Month Pass */}
                        <div
                            className={`relative bg-[#1e2336] hover:bg-[#252938] border-2 ${selectedPackage?.id === 'sub-6m' ? 'border-accent-gold bg-[#252a40]' : 'border-transparent hover:border-white/10'} rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            onClick={() => handleSelectPackage('sub-6m', 0, 0, 349)}
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 text-lg font-bold text-white border border-white/10">6M</div>
                                <h3 className="text-sm font-bold text-white mb-3">6-Month Pass</h3>
                                <div className="flex items-center justify-center bg-black/20 rounded-lg px-3 py-1.5 border border-white/5 w-full">
                                    <span className="text-sm font-bold text-white">฿349</span>
                                </div>
                            </div>
                            {selectedPackage?.id === 'sub-6m' && (
                                <div className="absolute top-2 right-2 text-accent-cyan animate-scale-in">
                                    <IoCheckmarkCircle size={20} />
                                </div>
                            )}
                        </div>

                        {/* 1-Year Pass (Best Value) */}
                        <div
                            className={`relative bg-gradient-to-b from-[#2a2f45] to-[#1e2336] border-2 ${selectedPackage?.id === 'sub-1y' ? 'border-accent-gold' : 'border-accent-gold/50'} rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            onClick={() => handleSelectPackage('sub-1y', 0, 0, 599)}
                        >
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent-gold text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg z-10 whitespace-nowrap">
                                BEST VALUE
                            </div>
                            <div className="flex flex-col items-center text-center pt-1">
                                <div className="w-12 h-12 bg-accent-gold/20 rounded-full flex items-center justify-center mb-3 text-lg font-bold text-accent-gold border border-accent-gold/30">1Y</div>
                                <h3 className="text-sm font-bold text-white mb-3">1-Year Pass</h3>
                                <div className="flex items-center justify-center bg-black/20 rounded-lg px-3 py-1.5 border border-accent-gold/50 w-full group-hover:border-accent-gold">
                                    <span className="text-sm font-bold text-accent-gold">฿599</span>
                                </div>
                            </div>
                            {selectedPackage?.id === 'sub-1y' && (
                                <div className="absolute top-2 right-2 text-accent-gold animate-scale-in">
                                    <IoCheckmarkCircle size={20} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="px-6 py-6 border-t border-white/5 text-center md:text-left mt-10">
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                        When you purchase GamiCoin, you are granted a limited, non-refundable, non-transferable, revocable license to use virtual currency. GamiCoin has no value in real currency.
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                        By selecting a Player Pass subscription, you confirm that you are over 18 and authorize us to charge your chosen payment method for each billing period until you cancel. You also represent that you understand and agree to our <a href="#" className="text-accent-cyan hover:underline">Terms of Use</a>, which includes an agreement to arbitrate disputes between you and GamiCon, and our <a href="#" className="text-accent-cyan hover:underline">Privacy Policy</a>.
                    </p>
                </footer>

                {/* Action Button - Sticky Bottom for mobile */}
                <div className="sticky bottom-0 left-0 right-0 p-4 bg-[#1e2336]/90 backdrop-blur-xl border-t border-white/10 md:static md:bg-transparent md:border-0 md:p-0 mt-8 flex justify-center z-50 md:z-auto">
                    <button
                        onClick={confirmSelection}
                        disabled={!selectedPackage}
                        className={`w-full md:w-auto md:min-w-[300px] py-4 rounded-xl font-black text-lg shadow-xl transform transition-all duration-300 flex items-center justify-center gap-2 ${selectedPackage
                            ? 'bg-gradient-to-r from-accent-cyan to-accent-purple text-white hover:scale-105 hover:shadow-accent-cyan/25'
                            : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {selectedPackage ? (
                            <>
                                <IoDiamond />
                                ดำเนินการชำระเงิน
                            </>
                        ) : 'กรุณาเลือกแพ็คเกจ'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TopUp;
