import React from 'react';
import { motion } from 'framer-motion';
import { IoPerson, IoGameController, IoPeople } from 'react-icons/io5';

function WelcomeGuide({ onStart }) {
    const steps = [
        {
            icon: IoPerson,
            title: "Step 1: Set Up Your Profile",
            desc: "Your journey begins with you! Click on your avatar in the bottom-left corner to open the profile menu. From there you can Edit Profile or change your Settings."
        },
        {
            icon: IoGameController,
            title: "Step 2: Jump Into a Game",
            desc: "Ready for action? The Dashboard menu on the left has a Play Now button. This is your gateway to finding and joining game rooms."
        },
        {
            icon: IoPeople,
            title: "Step 3: Connect With Friends",
            desc: "Gaming is better together. Use the Friends and Chat links in the sidebar to add new friends, manage your friend list, and start conversations."
        }
    ];

    return (
        <div className="fixed inset-0 z-50 bg-[#0f1117] flex flex-col items-center justify-center p-6 overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-6xl text-center"
            >
                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight drop-shadow-lg">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-cyan">GamiCon!</span>
                </h1>
                <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
                    We're thrilled to have you here. Here's a quick guide to get you started on your gaming journey.
                </p>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-[#1a1d2e] border border-white/5 rounded-2xl p-8 hover:border-accent-purple/30 transition-all hover:bg-[#1f2336] group text-center flex flex-col items-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/5 group-hover:border-accent-purple/50 group-hover:shadow-[0_0_20px_rgba(107,93,211,0.2)]">
                                <step.icon size={32} className="text-accent-purple" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 font-mono">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="px-12 py-4 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full text-white font-black text-xl shadow-xl shadow-accent-purple/30 border border-white/10"
                >
                    Find Your Buddy Now!
                </motion.button>
            </motion.div>
        </div>
    );
}

export default WelcomeGuide;
