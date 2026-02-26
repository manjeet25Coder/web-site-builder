import { ArrowLeft, Check, Rocket, Share2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'


const Dashboard = () => {
  const { userData } = useSelector(state => state.user)
  const navigate = useNavigate()
  const [websites, setWebsites] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copiedId, setCopiedId] = useState(null)
  const [showToast, setShowToast] = useState(false)

  const handleDeploy = async (id) => {
    try {
      const result = await axios.get(`${serverUrl}/api/website/deploy/${id}`,
        { withCredentials: true }
      )
      window.open(`${result.data.url}`, "_blank")
    } catch (error) {
      console.log(error)

    }

  }
  const handleShare = async (id, url) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      setShowToast(true)
      setTimeout(() => {
        setCopiedId(null)
        setShowToast(false)
      }, 2500)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const handleGetAllWebsites = async () => {
      setLoading(true)
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-all`, { withCredentials: true })
        setWebsites(result.data || [])
        setLoading(false)
      } catch (error) {
        console.log(error)
        setError(error.response.data.message)
        setLoading(false)
      }

    }
    handleGetAllWebsites()
  }, [])


  return (
    <div className='min-h-screen bg-[#050505] text-white'>
      <div className='sticky top-0 z-40 backdrop-blur-xl bg-black/50 border-b
    border-white/10'>
        <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <button className='p-2 rounded-lg hover:bg-white/10 transition' onClick={() => navigate('/')}><ArrowLeft size={16} /></button>
            <h1 className='text-lg font-semibold'>Dashboard</h1>
          </div>
          <button className='px-4 py-2 rounded-lg bg-white text-black text-sm font-semibold
   hover:scale-105 transition' onClick={() => navigate('/generate')}>

            + New Website


          </button>
        </div>
      </div>
      <div className='max-w-7xl mx-auto px-6 py-10'>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className='mb-10'


        >
          <p className='text-sm text-zinc-400 mb-1'>Welcome Back</p>
          <h1 className='text-3xl font-bold'>{userData?.name}</h1>

        </motion.div>

        {loading && (
          <div className='mt-24 text-center text-zinc-400'>
            Loading Your Websites...
          </div>
        )}
        {error && !loading && (
          <div className='mt-24 text-center text-red-400'>{error}</div>
        )}

        {websites?.length == 0 && (
          <div className='mt-24 text-center text-zinc-400'>
            You have no websites
          </div>
        )}

        {!loading && !error && websites?.length > 0 && (
          <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8'>
            {websites?.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className='rounded-2xl bg-white/5 border border-white/10
    overflow-hidden hover:bg-white/10 transition flex flex-col cursor-pointer'
                onClick={() => navigate(`/editor/${w._id}`)}
              >
                <div className='relative h-40 bg-black'>
                  <iframe srcDoc={w.latestCode} className='absolute inset-0 w-[140%] scale-[0.72]
    origin-top-left pointer-events-none bg-white'/>
                  <div className='absolute inset-0 bg-black/30' />
                </div>

                <div className='p-5 flex flex-col gap-4 flex-1'>
                  <h3 className='text-base font-semibold line-clamp-2'>{w.title}</h3>

                  <p className='text-xs text-zinc-400'>Last Updated {""}
                    {new Date(w.updatedAt).toLocaleDateString()}
                  </p>

                  {!w.deployed ? (
                    <button className='mt-auto flex items-center justify-center gap-2
  px-4 py-2 rounded-xl text-sm font-semibold
  bg-gradient-to-r from-indigo-500 to-purple-500
  hover:scale-105 transition'
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeploy(w._id)
                      }}
                    ><Rocket size={18} />Deploy</button>
                  ) : (
                    <button
                      className='mt-auto flex items-center justify-center gap-2
  px-4 py-2 rounded-xl text-sm font-semibold
  bg-white/10 hover:bg-white/20 transition'
                      onClick={(e) => {
                        e.stopPropagation()
                        handleShare(w._id, w.deployUrl)
                      }}
                    >
                      <Share2 size={18} />
                      {copiedId === w._id ? "Copied!" : "Share Link"}
                    </button>
                  )}




                </div>

              </motion.div>
            ))}

          </div>
        )}



      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className='fixed bottom-8 left-1/2 -translate-x-1/2 z-50
              flex items-center gap-3 px-6 py-3 rounded-2xl
              bg-white text-black shadow-[0_8px_30px_rgb(255,255,255,0.2)]
              border border-white/20'
          >
            <div className='w-6 h-6 rounded-full bg-green-500 flex items-center justify-center'>
              <Check size={14} className='text-white' />
            </div>
            <span className='font-medium'>Link copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Dashboard