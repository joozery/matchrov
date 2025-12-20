import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoArrowForward, IoArrowBack, IoCheckmarkCircle } from 'react-icons/io5';

const quizQuestions = [
    {
        id: 'name',
        question: "What's your name?",
        questionTH: "ชื่อของคุณ",
        type: 'text',
        required: true
    },
    {
        id: 'gender',
        question: "What is your gender?",
        questionTH: "เพศของคุณ",
        type: 'radio',
        required: true,
        options: [
            { value: 'male', label: 'MALE', labelTH: 'ชาย' },
            { value: 'female', label: 'FEMALE', labelTH: 'หญิง' }
        ]
    },
    {
        id: 'age',
        question: "What's your age?",
        questionTH: "อายุของคุณ",
        type: 'number',
        required: true
    },
    {
        id: 'playRov',
        question: "Do you play RoV or not?",
        questionTH: "คุณเล่น RoV หรือไม่",
        type: 'radio',
        required: true,
        options: [
            { value: 'yes', label: 'YES', labelTH: 'เล่น' },
            { value: 'no', label: 'NO', labelTH: 'ไม่เล่น' }
        ]
    },
    {
        id: 'whyPlayRov',
        question: "Why are you play RoV?",
        questionTH: "ทำไมคุณถึงเล่น RoV",
        type: 'radio',
        required: true,
        options: [
            { value: 'fun', label: 'Just for fun', labelTH: 'เพื่อความสนุก' },
            { value: 'rank', label: 'To climb rank seriously', labelTH: 'เพื่อไต่แรงค์' },
            { value: 'friends', label: 'To play with friends', labelTH: 'เพื่อเล่นกับเพื่อน' },
            { value: 'mix', label: 'A mix of fun and competition', labelTH: 'เพื่อความสนุกและการแข่งขัน' }
        ]
    },
    {
        id: 'playFrequency',
        question: "How often do you play RoV?",
        questionTH: "เล่น RoV บ่อยแค่ไหน",
        type: 'radio',
        required: true,
        options: [
            { value: 'everyday', label: 'Everyday', labelTH: 'ทุกวัน' },
            { value: '3-5days', label: '3-5 days per week', labelTH: '3-5 วันต่อสัปดาห์' },
            { value: 'weekend', label: 'Weekend only', labelTH: 'เฉพาะวันหยุด' },
            { value: 'rarely', label: 'Rarely', labelTH: 'นานๆ ครั้ง' }
        ]
    },
    {
        id: 'playDuration',
        question: "How long do you play per day?",
        questionTH: "เล่นนานแค่ไหนต่อวัน",
        type: 'radio',
        required: true,
        options: [
            { value: '<30min', label: 'Less than 30 min per day', labelTH: 'น้อยกว่า 30 นาทีต่อวัน' },
            { value: '1-2hr', label: '1-2 hours per day', labelTH: '1-2 ชั่วโมงต่อวัน' },
            { value: '>3hr', label: 'More than 3 hours per day', labelTH: 'มากกว่า 3 ชั่วโมงต่อวัน' }
        ]
    },
    {
        id: 'playTime',
        question: "What time do you usually play?",
        questionTH: "เวลาใด",
        type: 'checkbox',
        required: true,
        options: [
            { value: 'morning', label: 'Morning (6:00-12:00)', labelTH: 'เช้า (6:00-12:00)' },
            { value: 'afternoon', label: 'Afternoon (12:01-18:00)', labelTH: 'บ่าย (12:01-18:00)' },
            { value: 'evening', label: 'Evening (18:01-21:00)', labelTH: 'เย็น (18:01-21:00)' },
            { value: 'latenight', label: 'Late night (21:01-05:00)', labelTH: 'ดึก (21:01-05:00)' }
        ]
    },
    {
        id: 'preferMode',
        question: "What's your preferred play mode?",
        questionTH: "คุณชอบเล่นในโหมดใด",
        type: 'radio',
        required: true,
        options: [
            { value: 'normal', label: 'NORMAL', labelTH: 'ปกติ' },
            { value: 'rank', label: 'RANK', labelTH: 'แรงค์' }
        ]
    },
    {
        id: 'teammatePrefer',
        question: "What kind of teammate do you prefer?",
        questionTH: "เพื่อนร่วมทีมแบบใดที่คุณชอบมากกว่า",
        type: 'radio',
        required: true,
        options: [
            { value: 'supportive', label: 'Supportive and kind', labelTH: 'ให้กำลังใจเก่งและใจดี' },
            { value: 'skilled', label: 'Skilled and serious', labelTH: 'เก่งและซีเรียส' },
            { value: 'funny', label: 'Funny and easy-going', labelTH: 'ตลก เข้าถึงได้ง่าย' }
        ]
    },
    {
        id: 'mindset',
        question: "What's your usual mindset in games?",
        questionTH: "เวลาเล่นเกม คุณมีมุมมองหรือแนวคิดแบบใด",
        type: 'radio',
        required: true,
        options: [
            { value: 'chill', label: 'Chill and Casual', labelTH: 'เล่นชิลๆ สบายๆ' },
            { value: 'strategic', label: 'Focus and strategic', labelTH: 'เล่นแบบมีสมาธิ วางแผนเป็นหลัก' },
            { value: 'social', label: 'Social and playful', labelTH: 'เข้าสังคมแบบเอาสนุก' },
            { value: 'competitive', label: 'Hardcore competitive', labelTH: 'เน้นการแข่งขันแบบสุดตัว' }
        ]
    },
    {
        id: 'rank',
        question: "What is your rank?",
        questionTH: "แรงค์ของคุณ",
        type: 'radio',
        required: true,
        options: [
            { value: 'bronze', label: 'BRONZE', labelTH: 'บรอนซ์' },
            { value: 'silver', label: 'SILVER', labelTH: 'ซิลเวอร์' },
            { value: 'gold', label: 'GOLD', labelTH: 'โกลด์' },
            { value: 'platinum', label: 'PLATINUM', labelTH: 'แพลทินัม' },
            { value: 'diamond', label: 'DIAMOND', labelTH: 'ไดมอนด์' },
            { value: 'commander', label: 'COMMANDER', labelTH: 'คอมมานเดอร์' },
            { value: 'conqueror', label: 'CONQUEROR', labelTH: 'คอนเควอเรอร์' },
            { value: 'supreme', label: 'SUPREME', labelTH: 'ซูพรีม' }
        ]
    },
    {
        id: 'mainRole',
        question: "What is your main role?",
        questionTH: "ตำแหน่งหลักของคุณ",
        type: 'radio',
        required: true,
        options: [
            { value: 'jungle', label: 'Jungle', labelTH: 'จังเกิล' },
            { value: 'mage', label: 'Mage', labelTH: 'เมจ' },
            { value: 'carry', label: 'Carry', labelTH: 'แครี่' },
            { value: 'support', label: 'Support/Roaming', labelTH: 'ซัพพอร์ต/โรมมิ่ง' },
            { value: 'offlane', label: 'Offlane/Solo', labelTH: 'ออฟเลน/โซโล' }
        ]
    },
    {
        id: 'backupRole',
        question: "What is your backup role if your main role is taken?",
        questionTH: "ตำแหน่งรองของคุณ เมื่อตำแหน่งหลักถูกแย่ง",
        type: 'radio',
        required: true,
        options: [
            { value: 'jungle', label: 'Jungle', labelTH: 'จังเกิล' },
            { value: 'mage', label: 'Mage', labelTH: 'เมจ' },
            { value: 'carry', label: 'Carry', labelTH: 'แครี่' },
            { value: 'support', label: 'Support/Roaming', labelTH: 'ซัพพอร์ต/โรมมิ่ง' },
            { value: 'offlane', label: 'Offlane/Solo', labelTH: 'ออฟเลน/โซโล' }
        ]
    },
    {
        id: 'communication',
        question: "How do you usually communicate?",
        questionTH: "ปกติคุณสื่อสารอย่างไรในเกม",
        type: 'radio',
        required: true,
        options: [
            { value: 'voice', label: 'Voice chat (Discord, games, etc)', labelTH: 'แชทเสียง (Discord, เกม ฯลฯ)' },
            { value: 'text', label: 'Quick chat text', labelTH: 'แชทข้อความ' },
            { value: 'ping', label: 'Pings only', labelTH: 'ปิงอย่างเดียว' },
            { value: 'quiet', label: "I don't talk much", labelTH: 'ไม่ค่อยพูด' }
        ]
    },
    {
        id: 'talkingVibe',
        question: "What's your vibe when talking?",
        questionTH: "เวลาคุณพูดคุยกับผู้อื่น คุณให้ความรู้สึกแบบใด",
        type: 'radio',
        required: true,
        options: [
            { value: 'quiet', label: 'Quiet and focused', labelTH: 'ไม่พูดเยอะ เน้นจดจ่อ' },
            { value: 'strategic', label: 'Clear and strategic', labelTH: 'คุยแบบเคลียร์ๆ เป็นเชิงกลยุทธ์' },
            { value: 'friendly', label: 'Friendly and casual', labelTH: 'เป็นกันเองและสบายๆ' },
            { value: 'banter', label: 'Men/banter style', labelTH: 'คุยแบบแมนๆ ล้อกันขำๆ' }
        ]
    },
    {
        id: 'losingLane',
        question: "If you're losing lane, how do you react?",
        questionTH: "ถ้าโดนกดเลน คุณจะทำอย่างไร",
        type: 'radio',
        required: true,
        options: [
            { value: 'calm', label: 'Stay calm, keep farming', labelTH: 'ไม่หัวร้อน ใจเย็น และโฟกัสฟาร์มต่อ' },
            { value: 'refocus', label: 'Refocus and try new plays', labelTH: 'รีโฟกัสและหาวิธีเดินเกมใหม่' },
            { value: 'frustrated', label: 'Get a little frustrated but keep going', labelTH: 'หงุดหงิดเล็กน้อย แต่ก็เล่นต่อไป' },
            { value: 'tilt', label: 'Tilt/rage easily', labelTH: 'หัวร้อน/หลุดฟอร์ม ง่าย' }
        ]
    },
    {
        id: 'rankedApproach',
        question: "What's your approach to ranked?",
        questionTH: "เวลาเล่นในแรงค์ คุณโฟกัส/เล่นสไตล์แบบไหน",
        type: 'radio',
        required: true,
        options: [
            { value: 'chill', label: 'Chill, no pressure', labelTH: 'เล่นชิลๆ ไม่กดดัน' },
            { value: 'tryhard', label: 'Try hard but positive', labelTH: 'พยายามอย่างเต็มที่ แต่ยังคิดบวกเสมอ' },
            { value: 'competitive', label: 'Competitive, get frustrated sometimes', labelTH: 'แข่งขันอย่างจริงจัง แต่บางทีก็มีหัวร้อน/หงุดหงิดบ้าง' },
            { value: 'hardcore', label: 'Hardcore grind every game', labelTH: 'ใส่เต็มทุกตา เล่นเอาจริงเอาจังแบบฮาร์ดคอร์' }
        ]
    },
    {
        id: 'underperformingTeammate',
        question: "If a teammate is underperforming, what do you do?",
        questionTH: "ถ้าฟากเพื่อนร่วมทีมฟอร์มตกหรือเล่นไม่ค่อยดีนัก คุณจะทำอย่างไร",
        type: 'radio',
        required: true,
        options: [
            { value: 'encourage', label: 'Encourage them', labelTH: 'ให้กำลังใจพวกเขา' },
            { value: 'adapt', label: 'Stay quiet and adapt', labelTH: 'ไม่พูดเยอะ ปรับตัวให้เข้ากับสถานการณ์เอง' },
            { value: 'tease', label: 'Tease lightly', labelTH: 'แซวนิดๆ หน่อยๆ' },
            { value: 'annoyed', label: 'Get annoyed', labelTH: 'หงุดหงิด/รำคาญ' }
        ]
    },
    {
        id: 'loseFight',
        question: "If your team loses a fight, what do you do?",
        questionTH: "หากทีมของคุณแพ้ไฟต์ คุณจะทำอย่างไร",
        type: 'radio',
        required: true,
        options: [
            { value: 'regroup', label: 'Regroup calmly', labelTH: 'ตั้งสติแล้วถอยกลับมารวมกันใหม่อย่างใจเย็น' },
            { value: 'newplan', label: 'Suggest a new plan', labelTH: 'คิดแผนใหม่' },
            { value: 'shrug', label: 'Shrug it off', labelTH: 'ปล่อยผ่านไป' },
            { value: 'blame', label: 'Blame/flame', labelTH: 'โทษคนอื่น/ด่าเพื่อนร่วมทีม' }
        ]
    },
    {
        id: 'addFriends',
        question: "Do you add teammates as friends after a match?",
        questionTH: "เล่นจบแล้ว คุณจะแอดเพื่อนในทีมไหม?",
        type: 'radio',
        required: true,
        options: [
            { value: 'always', label: 'Always', labelTH: 'แอดตลอด' },
            { value: 'sometimes', label: 'Sometimes', labelTH: 'แอดบางครั้ง' },
            { value: 'rarely', label: 'Rarely', labelTH: 'แทบไม่แอดเลย' },
            { value: 'never', label: 'Never', labelTH: 'ไม่เคย' },
            { value: 'depends', label: 'Depends (e.g., good at playing, good at talking)', labelTH: 'แล้วแต่สถานการณ์' }
        ]
    },
    {
        id: 'discordInvite',
        question: "If invited to a discord/tournament group, how do you react?",
        questionTH: "หากมีคนชวนคุณเข้าดิสคอร์ต/กลุ่มทัวร์นาเมนต์ คุณจะตอบอย่างไร",
        type: 'radio',
        required: true,
        options: [
            { value: 'excited', label: 'Excited to join', labelTH: 'ตื่นเต้น พร้อมเข้ากลุ่มเลย' },
            { value: 'maybe', label: 'Maybe, depends on time', labelTH: 'อาจจะเข้า ขึ้นกับเวลาและสถานการณ์' },
            { value: 'rarely', label: 'Rarely join', labelTH: 'แทบไม่ค่อยได้เข้าร่วม' },
            { value: 'decline', label: 'Decline', labelTH: 'ปฏิเสธ' }
        ]
    },
    {
        id: 'failedStrategy',
        question: "If your draft/strategy fails, what do you do?",
        questionTH: "ถ้าหากแผนที่วางไว้ไม่เวิร์ก คุณจะรับมืออย่างไร",
        type: 'radio',
        required: true,
        options: [
            { value: 'newstrat', label: 'Suggest a new draft/strat', labelTH: 'เสนอกลยุทธ์ทีมใหม่' },
            { value: 'adapt', label: 'Adapt silently', labelTH: 'ปรับตัวอย่างเงียบๆ' },
            { value: 'stick', label: 'Stick with the same plan', labelTH: 'ยึดกับแผนเดิม ไม่เปลี่ยนแผน' },
            { value: 'blame', label: 'Blame the draft/other', labelTH: 'โทษแผน/ทีม' }
        ]
    },
    {
        id: 'allowMatching',
        question: "Would you mind if we make match for you with other participants?",
        questionTH: "คุณยินดีหรือไม่ ถ้าเราจะจับคู่คุณกับผู้เข้าร่วมคนอื่น",
        type: 'radio',
        required: true,
        options: [
            { value: 'yes', label: 'YES', labelTH: 'ยินดี' },
            { value: 'no', label: 'NO', labelTH: 'ไม่ยินดี' }
        ]
    },
    {
        id: 'contact',
        question: "May we have your contact?",
        questionTH: "เราสามารถขอช่องทางการติดต่อได้หรือไม่",
        type: 'text',
        required: false,
        placeholder: 'Discord, Line, etc.'
    }
];

function PersonalityQuiz({ onComplete, onCancel }) {
    const [currentPage, setCurrentPage] = useState(0);
    const [answers, setAnswers] = useState({});
    const questionsPerPage = 5;
    const totalPages = Math.ceil(quizQuestions.length / questionsPerPage);

    const currentQuestions = quizQuestions.slice(
        currentPage * questionsPerPage,
        (currentPage + 1) * questionsPerPage
    );

    const handleInputChange = (questionId, value) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleCheckboxChange = (questionId, value) => {
        setAnswers(prev => {
            const current = prev[questionId] || [];
            const newValue = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value];
            return {
                ...prev,
                [questionId]: newValue
            };
        });
    };

    const isPageValid = () => {
        return currentQuestions.every(q => {
            if (!q.required) return true;
            const answer = answers[q.id];
            if (q.type === 'checkbox') {
                return answer && answer.length > 0;
            }
            return answer && answer.toString().trim() !== '';
        });
    };

    const handleNext = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(prev => prev + 1);
        } else {
            // Submit quiz
            onComplete({ answers });
        }
    };

    const handleBack = () => {
        if (currentPage > 0) {
            setCurrentPage(prev => prev - 1);
        }
    };

    const progress = ((currentPage + 1) / totalPages) * 100;

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1d2e] to-[#0a0e1a] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-[#1a1d2e] rounded-3xl shadow-2xl border border-white/10 overflow-hidden"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-purple to-accent-cyan p-6">
                    <h1 className="text-2xl font-black text-white mb-2">RoV Teammate Matching Quiz</h1>
                    <p className="text-white/80 text-sm">Page {currentPage + 1} of {totalPages}</p>
                    <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-white"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                </div>

                {/* Questions */}
                <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentPage}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            {currentQuestions.map((q, idx) => (
                                <div key={q.id} className="space-y-3">
                                    <label className="block text-white font-bold">
                                        {q.question} <span className="text-gray-400 text-sm">({q.questionTH})</span>
                                        {q.required && <span className="text-accent-red ml-1">*</span>}
                                    </label>

                                    {q.type === 'text' && (
                                        <input
                                            type="text"
                                            value={answers[q.id] || ''}
                                            onChange={(e) => handleInputChange(q.id, e.target.value)}
                                            placeholder={q.placeholder || ''}
                                            className="w-full px-4 py-3 bg-[#0f1117] border border-white/10 rounded-xl text-white focus:border-accent-cyan focus:outline-none transition-colors"
                                        />
                                    )}

                                    {q.type === 'number' && (
                                        <input
                                            type="number"
                                            value={answers[q.id] || ''}
                                            onChange={(e) => handleInputChange(q.id, e.target.value)}
                                            className="w-full px-4 py-3 bg-[#0f1117] border border-white/10 rounded-xl text-white focus:border-accent-cyan focus:outline-none transition-colors"
                                        />
                                    )}

                                    {q.type === 'radio' && (
                                        <div className="space-y-2">
                                            {q.options.map(opt => (
                                                <label
                                                    key={opt.value}
                                                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${answers[q.id] === opt.value
                                                            ? 'bg-accent-purple/20 border-accent-purple'
                                                            : 'bg-[#0f1117] border-white/10 hover:border-white/30'
                                                        }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={q.id}
                                                        value={opt.value}
                                                        checked={answers[q.id] === opt.value}
                                                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                                                        className="w-4 h-4 text-accent-purple"
                                                    />
                                                    <span className="text-white flex-1">
                                                        {opt.label} <span className="text-gray-400 text-sm">({opt.labelTH})</span>
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    )}

                                    {q.type === 'checkbox' && (
                                        <div className="space-y-2">
                                            {q.options.map(opt => (
                                                <label
                                                    key={opt.value}
                                                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${(answers[q.id] || []).includes(opt.value)
                                                            ? 'bg-accent-cyan/20 border-accent-cyan'
                                                            : 'bg-[#0f1117] border-white/10 hover:border-white/30'
                                                        }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        value={opt.value}
                                                        checked={(answers[q.id] || []).includes(opt.value)}
                                                        onChange={() => handleCheckboxChange(q.id, opt.value)}
                                                        className="w-4 h-4 text-accent-cyan"
                                                    />
                                                    <span className="text-white flex-1">
                                                        {opt.label} <span className="text-gray-400 text-sm">({opt.labelTH})</span>
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 bg-[#0f1117] border-t border-white/10 flex justify-between items-center">
                    <button
                        onClick={currentPage === 0 ? onCancel : handleBack}
                        className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors flex items-center gap-2"
                    >
                        <IoArrowBack /> {currentPage === 0 ? 'Cancel' : 'Back'}
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={!isPageValid()}
                        className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${isPageValid()
                                ? 'bg-gradient-to-r from-accent-purple to-accent-cyan text-white hover:shadow-lg hover:shadow-accent-purple/50'
                                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {currentPage === totalPages - 1 ? (
                            <>
                                Complete <IoCheckmarkCircle />
                            </>
                        ) : (
                            <>
                                Next <IoArrowForward />
                            </>
                        )}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

export default PersonalityQuiz;
