'use client';

import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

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
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `I have received: "${currentInput}". To securely execute this action, please ensure I have the correct MCP permissions or connect me via your backend.`
            }]);
        }, 1000);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl bg-teal-600 text-white hover:bg-teal-700 hover:scale-105 transition-all z-50 flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
                aria-label="Open AI Assistant"
            >
                <MessageSquare className="h-6 w-6" />
            </button>

            {isOpen && (
                <div className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-5">
                    {/* Header */}
                    <div className="bg-teal-600 text-white p-4 flex justify-between items-center">
                        <div className="flex flex-col">
                            <span className="font-semibold text-sm">Personal AI Employee</span>
                            <span className="text-teal-100 text-xs flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                Online
                            </span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 hover:bg-teal-700 rounded transition-colors text-teal-100 hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50 dark:bg-zinc-900/50">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user'
                                            ? 'bg-teal-600 text-white rounded-br-none'
                                            : 'bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-bl-none shadow-sm'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="flex gap-2"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me to perform a task..."
                                className="flex-1 bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg px-4 py-2 text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors flex items-center justify-center"
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
