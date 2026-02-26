import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { serverUrl } from '../App'
// import axios from 'axios'


const LiveSite = () => {

  const { id } = useParams()
  const [html, setHtml] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    if (!id || id === "undefined") {
      setError("Invalid site URL")
      return
    }
    const handleGetWebsite = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/website/get-by-slug/${id}`)
        setHtml(result.data.latestCode)
      } catch (error) {
        console.log(error)
        setError("Site not found")
      }
    }
    handleGetWebsite()
  }, [id])

  if (error) {
    return (
      <div className='h-screen flex items-center justify-center bg-black text-white'>
        {error}
      </div>
    )
  }
  return (
    <iframe title='Live Site' srcDoc={html} className='w-screen h-screen
    border-none' sandbox='allow-scripts allow-forms' />
  )
}




export default LiveSite