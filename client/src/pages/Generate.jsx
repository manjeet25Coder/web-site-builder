import { ArrowLeft } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import axios from 'axios'
import { serverUrl } from '../App'



const Generate = () => {
  const navigate = useNavigate()
  const [isGenerating, setIsGenerating] = useState(false)
  const [prompt, setPrompt] = useState("")
  const [progress, setProgress] = useState(0)
  const [currentPhase, setCurrentPhase] = useState(0)

  const phases = [
    { name: "Analyzing requirements...", minProgress: 0, maxProgress: 20 },
    { name: "Designing layout...", minProgress: 20, maxProgress: 45 },
    { name: "Writing components...", minProgress: 45, maxProgress: 75 },
    { name: "Styling elements...", minProgress: 75, maxProgress: 90 },
    { name: "Finalizing code...", minProgress: 90, maxProgress: 99 }
  ]

  React.useEffect(() => {
    let interval;
    if (isGenerating) {
      setProgress(0)
      setCurrentPhase(0)
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 99) return 99;
          const increment = Math.random() * 2 + 0.1;
          const next = prev + increment;

          // Update phase based on progress
          const phaseIndex = phases.findIndex(p => next >= p.minProgress && next < p.maxProgress);
          if (phaseIndex !== -1 && phaseIndex !== currentPhase) {
            setCurrentPhase(phaseIndex);
          }

          return next;
        });
      }, 300);
    } else {
      setProgress(0);
      setCurrentPhase(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerateWebsite = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true)
    try {
      const { data } = await axios.post(`${serverUrl}/api/website/generate`, { prompt },
        { withCredentials: true })

      if (data.websiteId) {
        navigate(`/editor/${data.websiteId}`)
      }
    } catch (error) {
      const serverMsg = error.response?.data?.message
      console.error("Generation error:", serverMsg || error.message)
      alert(serverMsg || "Failed to generate website: " + error.message)
    } finally {
      setIsGenerating(false)
    }
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-[#050505] via-
    [#0b0b0b] to-[#050505] text-white'>
      <div className='sticky top-0 z-40 backdrop-blur-xl bg-black/50 border-b
    border-white/10'>
        <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <button className='p-2 rounded-lg hover:bg-white/10 transition' onClick={() => navigate('/')}><ArrowLeft size={16} /></button>
            <h1 className='text-lg font-semibold'>Gemweb<span className='text-zinc-400'>.ai</span></h1>
          </div>

        </div>
      </div>

      <div className='max-w-6xl mx-auto px-6 py-16'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-center mb-16'
        >
          <h1 className='text-4xl md:text-5xl font-bold mb-5 leading-tight'>
            Build Website with
            <span className='block bg-linear-to-r from-white to-zinc-400 bg-clip-text
            text-transparent'>Real AI Power</span>
          </h1>
          <p className='text-zinc-400 max-w-2xl mx-auto'>
            This process may take several minutes.
            genweb.ai focuses on quality, not shortcuts.
          </p>


        </motion.div>
        <div className='mb-14'>
          <h1 className='text-xl font semibold mb-2'>Describe your website</h1>

          <div className='relative'>
            <textarea
              onChange={(e) => setPrompt(e.target.value)}
              value={prompt}
              placeholder='Describe your website in details...'
              className='w-full h-56 p-6 rounded-3xl bg-black/60 border-white/10 outline-none resize-none text-sm
           leading-relaxed focus:ring-2 focus:ring-white/20'>
            </textarea>

          </div>
        </div>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className='max-w-md mx-auto mb-10'
          >
            <div className='flex justify-between items-end mb-3'>
              <div className='flex flex-col gap-1'>
                <span className='text-xs font-medium text-zinc-500 uppercase tracking-widest'>Status</span>
                <span className='text-sm font-semibold text-white'>{phases[currentPhase].name}</span>
              </div>
              <span className='text-sm font-mono text-zinc-400'>{Math.floor(progress)}%</span>
            </div>

            <div className='h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative'>
              <motion.div
                className='h-full bg-white relative'
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              >
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer'></div>
              </motion.div>
            </div>
            <p className='text-center text-[10px] text-zinc-500 mt-6 animate-pulse uppercase tracking-tighter'>
              Deep AI processing in progress. Do not refresh.
            </p>
          </motion.div>
        )}

        <div className='flex justify-center'>
          <motion.button
            whileHover={!isGenerating && prompt.trim() ? { scale: 1.05 } : {}}
            whileTap={!isGenerating && prompt.trim() ? { scale: 0.95 } : {}}
            onClick={handleGenerateWebsite}
            disabled={isGenerating || !prompt.trim()}
            className='px-14 py-4 rounded-2xl font-semibold text-lg bg-white text-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 relative overflow-hidden group'
          >
            {isGenerating ? (
              <>
                <div className='w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin'></div>
                <span className='relative z-10'>Generating...</span>
              </>
            ) : (
              <span className='relative z-10 text-black'>Generate Website</span>
            )}
          </motion.button>
        </div>

      </div>
    </div>
  )
}

export default Generate