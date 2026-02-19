import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './EliteBot.css'; // We'll create this next

const EliteBot = ({ tasks, xp, level }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Greetings, Elite. I am your AI Coach. How can I optimize your performance today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate AI Response
        setTimeout(() => {
            const botResponse = generateResponse(input, tasks, xp, level);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
        }, 800);
    };

    const generateResponse = (text, tasks, xp, level) => {
        const lower = text.toLowerCase();

        if (lower.includes('tired') || lower.includes('burnout')) {
            return "Fatigue is the enemy of execution. I recommend a 20-minute deep rest protocol or switching to 'Recovery Mode'. Do not quit, just rest.";
        }
        if (lower.includes('motivation') || lower.includes('inspire')) {
            const quotes = [
                "Discipline equals freedom.",
                "The only easy day was yesterday.",
                "Optimization starts in the mind.",
                "You are building an empire, one hour at a time."
            ];
            return quotes[Math.floor(Math.random() * quotes.length)];
        }
        if (lower.includes('analyze') || lower.includes('stats')) {
            const totalTasks = tasks.length;
            const highEnergy = tasks.filter(t => t.energy === 'high').length;
            return `Analysis Complete: Level ${level} Agent. ${totalTasks} pending operations. ${highEnergy} Critical/High-Energy tasks detected. Efficiency is within acceptable parameters, but could be improved.`;
        }
        if (lower.includes('hello') || lower.includes('hi')) {
            return "System online. Ready to assist.";
        }

        return "I am configured to assist with productivity and schedule optimization. Try asking for 'Analysis', 'Motivation', or report 'Burnout'.";
    };

    return (
        <>
            {/* Floating Trigger Button */}
            <motion.button
                className="elite-bot-trigger"
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <Bot size={24} color="white" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="elite-bot-window"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    >
                        <div className="bot-header">
                            <div className="bot-title">
                                <Bot size={18} />
                                <span>Elite AI Coach</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="close-bot-btn">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="bot-messages">
                            {messages.map(msg => (
                                <div key={msg.id} className={`message ${msg.sender}`}>
                                    {msg.text}
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="bot-input-area">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Command the system..."
                            />
                            <button onClick={handleSend} className="send-btn">
                                <Send size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default EliteBot;
