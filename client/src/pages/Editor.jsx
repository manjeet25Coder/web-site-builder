import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { serverUrl } from '../App'
import { Code2, MessageSquare, Monitor, Rocket, Send, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Editor from '@monaco-editor/react';

const WebsiteEditor = () => {
    const { id } = useParams()
    const [website, setWebsite] = useState(null)
    const [error, setError] = useState("")
    const [code, setCode] = useState("")
    const [messages, setMessages] = useState([])
    const iframeRef = useRef(null)
    const [userInput, setUserInput] = useState("")
    const [isUpdating, setIsUpdating] = useState(false)
    const [isDeploying, setIsDeploying] = useState(false)
    const [showCode, setShowCode] = useState(false)
    const [showFullPreview, setShowFullPreview] = useState(false)
    const [showChat, setShowChat] = useState(false)
    const thinkingSteps = [
        "Understanding your request...",
        "Planning layout changes...",
        "Improving responsiveness...",
        "Applying animation...",
        "Finalizing update...",
    ]


    const [thinkingStep, setThinkingStep] = useState(0)

    useEffect(() => {
        let interval;
        if (isUpdating) {
            interval = setInterval(() => {
                setThinkingStep((prev) => (prev + 1) % thinkingSteps.length)
            }, 2000)
        } else {
            setThinkingStep(0)
        }
        return () => clearInterval(interval)
    }, [isUpdating])


    useEffect(() => {
        const handleGetWebsite = async () => {
            try {
                const result = await axios.get(`${serverUrl}/api/website/get-by-id/${id}`,
                    { withCredentials: true })
                setWebsite(result.data)
                setCode(result.data.latestCode)
                setMessages(result.data.conversation)


            } catch (error) {
                setError(error.response.data.message)

            }

        }
        handleGetWebsite()

    }, [id])

    useEffect(() => {
        if (!iframeRef.current || !code) return;
        const blob = new Blob([code], { type: "text/html" })
        const url = URL.createObjectURL(blob)
        iframeRef.current.src = url
        return () => URL.revokeObjectURL(url)

    }, [code])

    const handleDeploy = async () => {
        setIsDeploying(true)
        try {
            const { data } = await axios.get(`${serverUrl}/api/website/deploy/${id}`,
                { withCredentials: true })
            window.open(data.url, "_blank")
        } catch (error) {
            console.error("Deploy error:", error)
            alert(error.response?.data?.message || "Failed to deploy website.")
        } finally {
            setIsDeploying(false)
        }
    }

    const handleUpdate = async () => {
        if (!userInput.trim()) return;
        setIsUpdating(true)
        try {
            const { data } = await axios.post(`${serverUrl}/api/website/update/${id}`, {
                prompt: userInput
            }, { withCredentials: true })

            setCode(data.code)
            setMessages(prev => [...prev, { role: "user", content: userInput }, { role: "ai", content: data.message }])
            setUserInput("")
        } catch (error) {
            const serverMsg = error.response?.data?.message
            console.error("Update error detail:", serverMsg || error.message)
            alert(serverMsg || "Failed to update website: " + error.message)
        } finally {
            setIsUpdating(false)
        }
    }


    if (error) {
        return (
            <div className='h-screen flex items-center justify-center bg-black
            text-red-400'>
                {error}

            </div>
        )

    }
    if (!website) {
        return (
            <div className='h-screen flex items-center justify-center bg-black text-white'>
                Loading...
            </div>
        )
    }

    return (
        <div className='h-screen w-screen flex bg-black text-white overflow-hidden'>
            <aside className='hidden lg:flex w-[380px] flex-col border-r border-white/10 bg-black/80'>
                <Header website={website} />
                <Chat
                    messages={messages}
                    userInput={userInput}
                    setUserInput={setUserInput}
                    isUpdating={isUpdating}
                    handleUpdate={handleUpdate}
                    thinkingSteps={thinkingSteps}
                    thinkingStep={thinkingStep}
                />
            </aside>


            <div className='flex-1 flex flex-col'>
                <div className='h-14 px-4 flex justify-between items-center border-b border-white/10 bg-black/80'>
                    <span className='text-xs text-zinc-400'>Live Preview</span>
                    <div className='flex gap-2'>
                        <button
                            disabled={isDeploying}
                            onClick={handleDeploy}
                            className='flex items-center gap-2 px-4 py-1.5 rounded-lg bg-linear-to-r from-indigo-500
         to-purple-500 text-sm font-semibold hover:scale-105 transition disabled:opacity-50'
                        >
                            {isDeploying ? (
                                <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                            ) : (
                                <Rocket size={14} />
                            )}
                            {isDeploying ? "Deploying..." : "Deploy"}
                        </button>
                        <button className='p-2 lg:hidden' onClick={() => setShowChat(true)}><MessageSquare size={18} /></button>

                        <button className='p-2' onClick={() => setShowCode(true)}><Code2 size={18} title="Show Code" /></button>
                        <button className='p-2' onClick={() => setShowFullPreview(true)}><Monitor size={18} title="Full Preview" /></button>
                    </div>

                </div>
                <iframe ref={iframeRef} className='flex-1 w-full bg-white' sandbox='allow-scripts allow-forms' />
            </div>

            <AnimatePresence>
                {showChat && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className='fixed inset-0 z-[9999] bg-black flex flex-col lg:hidden'
                    >
                        <div className='h-14 flex items-center justify-between border-b border-white/10 px-4 bg-zinc-900'>
                            <span className='font-semibold truncate'>{website?.title}</span>
                            <button
                                onClick={() => setShowChat(false)}
                                className='p-2 hover:bg-white/5 rounded-full transition'
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className='flex-1 overflow-hidden flex flex-col'>
                            <Chat
                                messages={messages}
                                userInput={userInput}
                                setUserInput={setUserInput}
                                isUpdating={isUpdating}
                                handleUpdate={handleUpdate}
                                thinkingSteps={thinkingSteps}
                                thinkingStep={thinkingStep}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>



            <AnimatePresence>
                {showCode && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="fixed inset-y-0 right-0 w-full lg:w-[45%] z-[9999] bg-[#1e1e1e] flex flex-col shadow-2xl border-l border-white/10"
                    >
                        <div className='h-12 px-4 flex justify-between items-center border-b border-white/10 bg-[#1e1e1e]'>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center gap-2'>
                                    <Code2 size={16} className='text-zinc-400' />
                                    <span className='text-sm font-medium'>index.html</span>
                                </div>
                                <div className='flex gap-2 border-l border-white/10 pl-4'>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(code);
                                            alert("Code copied to clipboard!");
                                        }}
                                        className='flex items-center gap-1.5 px-2 py-1 text-xs text-zinc-400 hover:text-white hover:bg-white/5 rounded transition'
                                    >
                                        <Send size={12} className="rotate-45" /> Copy
                                    </button>
                                    <button
                                        onClick={async () => {
                                            try {
                                                await axios.post(`${serverUrl}/api/website/update-code/${id}`, { code }, { withCredentials: true });
                                                alert("Code saved successfully!");
                                            } catch (error) {
                                                alert("Failed to save code: " + (error.response?.data?.message || error.message));
                                            }
                                        }}
                                        className='flex items-center gap-1.5 px-2 py-1 text-xs text-zinc-400 hover:text-white hover:bg-white/5 rounded transition'
                                    >
                                        <Rocket size={12} /> Save
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowCode(false)}
                                className='p-1.5 hover:bg-white/5 rounded-lg transition'
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className='flex-1'>
                            <Editor
                                height="100%"
                                defaultLanguage="html"
                                theme="vs-dark"
                                value={code}
                                onChange={(value) => setCode(value)}
                                options={{
                                    readOnly: false,
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    padding: { top: 20 },
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true
                                }}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {showFullPreview && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className='fixed inset-0 z-[10000] bg-black flex flex-col'
                    >
                        <div className='h-12 px-4 flex justify-between items-center bg-zinc-900 border-b border-white/10'>
                            <span className='text-sm font-medium text-zinc-400'>Full Preview</span>
                            <button
                                onClick={() => setShowFullPreview(false)}
                                className='p-2 hover:bg-white/5 rounded-full transition text-white'
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <iframe className='flex-1 w-full bg-white border-none' srcDoc={code} sandbox='allow-scripts allow-forms' />
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    )
}

function Header({ website }) {
    return (
        <div className='h-14 flex items-center justify-between border-b border-white/10 px-4'>
            <span className='font-semibold truncate'>{website?.title}</span>
        </div>
    )
}

function Chat({ messages, userInput, setUserInput, isUpdating, handleUpdate, thinkingSteps, thinkingStep }) {
    const scrollRef = useRef(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isUpdating])

    return (
        <>
            <div ref={scrollRef} className='flex-1 overflow-y-auto px-4 py-4 space-y-4'>
                {messages.map((m, i) => (
                    <div
                        key={i}
                        className={`max-w-[85%] ${m.role === "user" ? "ml-auto" : "mr-auto"}`}
                    >
                        <div
                            className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === "user"
                                ? "bg-white text-black"
                                : "bg-white/5 border border-white/10 text-zinc-200"}`}>
                            {m.content}
                        </div>
                    </div>
                ))}

                {isUpdating && (
                    <div className="mr-auto max-w-[85%]">
                        <div className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed bg-white/5 border border-white/10 text-zinc-400 italic flex items-center gap-3">
                            <div className="flex gap-1">
                                <span className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce"></span>
                                <span className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                <span className="w-1 h-1 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </div>
                            {thinkingSteps[thinkingStep]}
                        </div>
                    </div>
                )}
            </div>
            <div className='p-3 border-t border-white/10'>
                <div className='flex gap-2'>
                    <input
                        placeholder='Describe Changes...'
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        disabled={isUpdating}
                        className='flex-1 resize-none rounded-2xl px-4 py-3 bg-white/5 border border-white/10 text-white outline-none'
                    />
                    <button
                        onClick={handleUpdate}
                        disabled={isUpdating}
                        className='px-4 py-3 rounded-2xl bg-white text-black hover:bg-zinc-200 transition disabled:opacity-50'>
                        {isUpdating ? (
                            <div className='w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin'></div>
                        ) : (
                            <Send size={14} />
                        )}
                    </button>
                </div>
            </div>
        </>
    )
}

export default WebsiteEditor