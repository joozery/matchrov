import React from 'react';
import { motion } from 'framer-motion';
import { IoCheckmarkCircle, IoArrowUndo } from 'react-icons/io5';

function QuizReview({ answers, onConfirm, onEdit }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1d2e]/95 backdrop-blur-md p-4 overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-[#252938] rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-purple to-accent-cyan p-6 text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Review Your Answers</h2>
                    <p className="text-white/80 text-sm">ตรวจสอบคำตอบของคุณก่อนเริ่มวิเคราะห์</p>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {answers.map((item, index) => (
                        <div key={index} className="bg-[#1a1d2e] p-4 rounded-xl border border-white/5">
                            <h3 className="text-sm text-gray-400 mb-2 font-bold">Question {index + 1}</h3>
                            <p className="text-white font-medium mb-3 text-lg">{item.questionText}</p>
                            <div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                                <IoCheckmarkCircle className="text-accent-green mt-0.5 shrink-0" size={18} />
                                <p className="text-accent-green font-bold text-sm">{item.answerText}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Actions */}
                <div className="p-6 bg-[#1a1d2e] border-t border-white/10 flex gap-4">
                    <button
                        onClick={onEdit}
                        className="flex-1 py-3 px-6 rounded-xl border border-white/10 text-white font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                    >
                        <IoArrowUndo />
                        ทำใหม่
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-[2] py-3 px-6 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold shadow-lg shadow-accent-purple/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                    >
                        <IoCheckmarkCircle size={20} />
                        ยืนยันคำตอบ
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

export default QuizReview;
