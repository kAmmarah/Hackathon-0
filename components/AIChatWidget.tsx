'use client';

import { useState } from 'react';
import { MessageSquare, X, Send, Mic } from 'lucide-react';

export function AIChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hello! I am your Personal AI Employee. How can I help you today?"
        }
    ]);
    const [input, setInput] = useState('');

    // Note: For a true hackathon integration, we would POST to an API route
    // powered by Vercel AI SDK or a direct Claude/Gemini endpoint.
    // For the frontend UI requirement:
    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        setMessages(prev => [...prev, { role: 'user', content: input }]);
        const currentInput = input;
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            let responseContent = `I have received: "${currentInput}". To securely execute this action, please ensure I have the correct MCP permissions or connect me via your backend.`;

            const lowerInput = currentInput.toLowerCase().trim();
            if (['hi', 'hello', 'hey', 'greetings'].includes(lowerInput)) {
                responseContent = "Hello there! How can I assist you with your workflows today?";
            } else if (lowerInput.includes('help')) {
                responseContent = "I can help you monitor emails, manage Odoo invoices, post to LinkedIn, or handle files in your Vault. What would you like to do?";
            }

            setMessages(prev => [...prev, {
                role: 'assistant',
                content: responseContent
            }]);
        }, 1000);
    };

    const handleVoiceInput = () => {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Voice input activated. Listening for commands via microphone...' }]);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 rounded-full shadow-[0_0_30px_rgba(13,148,136,0.3)] bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:from-teal-600 hover:to-teal-700 hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
                aria-label="Open AI Assistant"
            >
                <MessageSquare className="h-6 w-6" />
            </button>

            {isOpen && (
                <div className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border border-white/20 dark:border-zinc-800/50 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-5">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white p-4 flex justify-between items-center shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <img src="/ai_logo.png" alt="AI Assistant Avatar" className="h-10 w-10 rounded-full bg-white p-1 shadow-sm" />
                                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-teal-800"></span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm tracking-wide">AI Assistant</span>
                                <span className="text-teal-100 text-xs opacity-90">Always online & secure</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1.5 hover:bg-white/20 rounded-full transition-colors text-teal-50 hover:text-white"
                            aria-label="Close chat"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-gradient-to-b from-zinc-50/50 to-zinc-100/50 dark:from-zinc-900/50 dark:to-zinc-950/50">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                        ? 'bg-teal-600 text-white rounded-br-sm'
                                        : 'bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-bl-sm'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-t border-zinc-200/50 dark:border-zinc-800/50">
                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="relative flex items-center gap-2"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me to perform a task..."
                                aria-label="Message input"
                                className="flex-1 bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-full pl-4 pr-12 py-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400"
                            />
                            <div className="absolute right-[50px] flex items-center">
                                <button
                                    type="button"
                                    onClick={handleVoiceInput}
                                    aria-label="Use voice input"
                                    className="p-2 text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                                >
                                    <Mic className="h-5 w-5" />
                                </button>
                            </div>
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                aria-label="Send message"
                                className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full transition-all flex items-center justify-center shadow-md hover:shadow-lg"
                            >
                                <Send className="h-4 w-4 ml-0.5" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
