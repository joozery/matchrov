import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoArrowForward, IoCheckmarkCircle, IoGameController, IoHappy, IoFlame } from 'react-icons/io5';

const questions = [
    {
        id: 1,
        question: "เพื่อนร่วมทีมแย่งบัฟ Jungle ของคุณไป ทั้งที่คุณปิงบอกแล้ว...",
        factor: 'E', // Emotional Stability
        options: [
            { text: "ด่ากราด! หรือ AFK ประท้วงเลย (ช่างมัน)", score: 0.1 },
            { text: "หัวร้อนนิดหน่อย บ่นในแชท", score: 0.4 },
            { text: "ถอนหายใจ แล้วพยายามฟาร์มต่อเงียบๆ", score: 0.7 },
            { text: "ไม่เป็นไร พิมพ์บอก 'ใจเย็นๆ แบ่งกัน' แล้วเล่นต่อ", score: 1.0 }
        ]
    },
    {
        id: 2,
        question: "ทีมกำลังเสียเปรียบหนักมาก ป้อมในแตกหมด...",
        factor: 'K', // Kindness & Resilience
        options: [
            { text: "กดยอมแพ้ (Surrender) ทันที เสียเวลา", score: 0.1 },
            { text: "โทษเพื่อนร่วมทีมว่า 'เลิกแจกได้ยัง'", score: 0.3 },
            { text: "พยายามกันบ้านเงียบๆ เผื่อพลิก", score: 0.7 },
            { text: "พิมพ์กระตุ้นทีม 'ยังไหวนะ กันบ้านๆ รอสวยๆ'", score: 1.0 }
        ]
    },
    {
        id: 3,
        question: "Support เดินหลงไปตายแถมพาคุณตายด้วย...",
        factor: 'K', // Kindness
        options: [
            { text: "พิมพ์ด่า 'โง่จริงๆ ลบเกมเถอะ'", score: 0.0 },
            { text: "กดย้ำๆ ใส่ศพ หรือปิงเครื่องหมายคำถามรัวๆ", score: 0.3 },
            { text: "เซ็ง แต่ก็เงียบไว้ รอเกิดใหม่", score: 0.7 },
            { text: "บอก 'ไม่เป็นไร เอาใหม่ๆ' (My Bad)", score: 1.0 }
        ]
    },
    {
        id: 4,
        question: "สไตล์การคอลเกมของคุณเป็นแบบไหน?",
        factor: 'V', // Vibe / Leadership
        options: [
            { text: "เงียบกริบ โฟกัสแต่จอตัวเอง", score: 0.2 },
            { text: "คอลเฉพาะจังหวะสำคัญ (มังกร/ป้อม)", score: 0.6 },
            { text: "ช่างพูด ชวนคุย เล่นมุกตลก", score: 0.8 },
            { text: "สั่งการดุเดือด ผู้นำทีมตัวจริง", score: 1.0 }
        ]
    },
    {
        id: 5,
        question: "ถ้าเจอคนเล่นไม่ดีในทีม คุณจะทำยังไงหลังจบเกม?",
        factor: 'E', // Emotional Stability
        options: [
            { text: "แอดเพื่อนไปด่าต่อใน DM", score: 0.0 },
            { text: "โพสต์ประจานในกลุ่ม", score: 0.2 },
            { text: "กด Report เงียบๆ", score: 0.8 },
            { text: "ปล่อยวาง เริ่มเกมใหม่ทันที", score: 1.0 }
        ]
    }
];

function PersonalityQuiz({ onComplete, onCancel }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [scores, setScores] = useState({ E: [], K: [], V: [] });
    const [isCompleted, setIsCompleted] = useState(false);

    const handleAnswer = (score, factor) => {
        const newScores = { ...scores };
        newScores[factor].push(score);
        setScores(newScores);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            finishQuiz(newScores);
        }
    };

    const finishQuiz = (finalScores) => {
        // Calculate averages
        const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0.5;

        const result = {
            E: avg(finalScores.E),
            K: avg(finalScores.K),
            V: avg(finalScores.V)
        };

        setIsCompleted(true);
        setTimeout(() => {
            onComplete(result);
        }, 1500);
    };

    if (isCompleted) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1d2e]/95 backdrop-blur-xl">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                >
                    <div className="w-24 h-24 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/50">
                        <IoCheckmarkCircle size={60} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">วิเคราะห์เสร็จสิ้น!</h2>
                    <p className="text-gray-400">กำลังอัพเดท Gamer DNA ของคุณ...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full max-w-lg bg-[#252938] rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-purple to-accent-cyan p-6 text-center relative">
                    <IoGameController className="absolute top-4 left-4 text-white/20 rotate-[-15deg]" size={80} />
                    <h2 className="text-2xl font-bold text-white relative z-10">Gamer Personality Quiz</h2>
                    <p className="text-white/80 text-sm relative z-10">คำถามที่ {currentQuestion + 1} / {questions.length}</p>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-1.5 bg-black/20 w-full">
                        <motion.div
                            className="h-full bg-accent-gold"
                            initial={{ width: '0%' }}
                            animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                        />
                    </div>

                    <button
                        onClick={onCancel}
                        className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                    >
                        ยกเลิก
                    </button>
                </div>

                {/* Question Area */}
                <div className="p-8">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentQuestion}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <h3 className="text-xl font-bold text-white mb-8 leading-relaxed">
                                {questions[currentQuestion].question}
                            </h3>

                            <div className="space-y-3">
                                {questions[currentQuestion].options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleAnswer(option.score, questions[currentQuestion].factor)}
                                        className="w-full p-4 text-left bg-[#1a1d2e] hovered:bg-white/5 border border-white/5 hover:border-accent-cyan/50 rounded-xl transition-all group flex items-center justify-between"
                                    >
                                        <span className="text-gray-300 group-hover:text-white transition-colors">{option.text}</span>
                                        <IoArrowForward className="opacity-0 group-hover:opacity-100 text-accent-cyan transition-opacity" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}

export default PersonalityQuiz;
