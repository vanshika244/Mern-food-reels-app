import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axiosInstance from '../../axiosConfig'
import './home.css'

const Home = () => {
  const [reels, setReels] = useState([])
  const [liked, setLiked] = useState(new Set())
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const videoRefs = useRef([])
  const navigate = useNavigate()
  const containerRef = useRef(null)

  // Fetch reels from backend
  useEffect(() => {
    const fetchReels = async () => {
      try {
        setLoading(true)
        const response = await axiosInstance.get('/', { withCredentials: true })
        console.log('Response data:', response.data)

        if (response.data.food && Array.isArray(response.data.food)) {
          setReels(response.data.food)
          setError(null)
        } else {
          setReels([])
          setError('No reels found')
        }
      } catch (error) {
        console.error('Error fetching reels:', error.response?.data || error.message)
        console.error('Status code:', error.response?.status)
        setError('Failed to load reels')
        setReels([])
      } finally {
        setLoading(false)
      }
    }

    fetchReels()
  }, [])

  // Handle video ref
  const setVideoRef = (id) => (ref) => {
    if (ref) {
      const index = reels.findIndex(reel => reel._id === id)
      if (index !== -1) {
        videoRefs.current[index] = ref
      }
    }
  }

  // Auto-play currently visible reel using IntersectionObserver
  useEffect(() => {
    if (!containerRef.current) return
    const options = { root: containerRef.current, threshold: 0.6 }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const vid = entry.target
        if (entry.isIntersecting) {
          // attempt to play; catch to avoid console errors
          vid.play().catch(() => {})
        } else {
          try { vid.pause() } catch (e) {}
        }
      })
    }, options)

    videoRefs.current.forEach(v => { if (v) observer.observe(v) })

    return () => observer.disconnect()
  }, [reels])

  const toggleSet = (setState) => (id) => {
    setState(prev => {
      const s = new Set(prev)
      if (s.has(id)) s.delete(id)
      else s.add(id)
      return s
    })
  }

  const handleToggleLike = toggleSet(setLiked)
  const handleComment = (id) => {
    navigate(`/comments/${id}`)
  }

  if (loading) {
    return <div className="reels-container"><p>Loading reels...</p></div>
  }

  if (error) {
    return <div className="reels-container"><p>{error}</p></div>
  }

  async function likeReel(id) {
    try {
      const response = await axiosInstance.post(`/like`, { foodId: id }, { withCredentials: true })
      console.log('likecount:', response.data.food.likes)
      // Update the reels state with the new likes count
      setReels(reels.map(reel => reel._id === id ? { ...reel, likes: response.data.food.likes } : reel))
      handleToggleLike(id)
  }
  catch (error) {
    console.error('Error liking reel:', error.response?.data || error.message)
  }
  }

  return (
    <>
      <div className="reels-container" ref={containerRef}>
      {reels.length > 0 ? (
        reels.map((item) => (
          <section className="reel" key={item._id}>
            <video
              ref={setVideoRef(item._id)}
              src={item.src || item.video || item.videoUrl}
              className="reel-video"
              muted
              playsInline
              autoPlay
              loop
              controls
            />

            <div className="reel-overlay">
              <p className="reel-desc">{item.details}</p>
              <Link 
                to={
                  item.foodpartnerId && (typeof item.foodpartnerId === 'string' || typeof item.foodpartnerId === 'number')
                    ? `/profile/${item.foodpartnerId}`
                    : item.foodpartnerId && item.foodpartnerId._id
                      ? `/profile/${item.foodpartnerId._id}`
                      : '#'
                }
                className="visit-btn"
              >
                Visit Store
              </Link>
            </div>

            <div className="action-panel">
              <button
                className={`action-btn like ${liked.has(item._id) ? 'active' : ''}`}
                onClick={() => likeReel(item._id)}
                aria-label="like"
              >
                <div className="action-icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill={liked.has(item._id) ? '#ff4d6d' : 'none'} stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"></path></svg>
                  <span className="action-count">{typeof item.likes === 'number' ? item.likes : 0}</span>
                </div>
              </button>



              <button
                className="action-btn comment"
                onClick={() => handleComment(item._id)}
                aria-label="comments"
              >
                <div className="action-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <span className="action-count">{typeof item.commentCount === 'number' ? item.commentCount : 0}</span>
                </div>
              </button>
            </div>
          </section>
        ))
      ) : (
        <p>No reels available</p>
      )}
      </div>

     
    </>
  )
}

export default Home