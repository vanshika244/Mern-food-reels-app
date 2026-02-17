import React, { useState, useEffect } from 'react'
import '../../styles/profile.css'
import { useParams } from 'react-router-dom'
import axiosInstance from '../../axiosConfig'

const Profile = () => {
    const { id } = useParams()
    const [ profile, setProfile ] = useState(null)
    const [ videos, setVideos ] = useState([])
    const [ loading, setLoading ] = useState(true)
    const [ error, setError ] = useState(null)

    useEffect(() => {
        let cancelled = false
        const fetchProfile = async () => {
            if (!id) {
                setError('No profile id provided')
                setLoading(false)
                return
            }
            try {
                const res = await axiosInstance.get(`/foodpartner/${id}`)
                if (cancelled) return
                const data = res.data || {}
                setProfile(data.foodpartner || null)
                setVideos(Array.isArray(data.food) ? data.food : [])
            } catch (err) {
                setError(err.response?.data?.message || err.message || 'Failed to load profile')
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        fetchProfile()

        return () => { cancelled = true }
    }, [id])

  
    if (loading) {
        return <main className="profile-page"><p>Loading profile...</p></main>
    }

    if (error) {
        return <main className="profile-page"><p style={{ color: 'red' }}>{error}</p></main>
    }


    return (
        <main className="profile-page">
            <section className="profile-header">
                <div className="profile-meta">

                    <img className="profile-avatar" src="https://images.unsplash.com/photo-1693974833425-361a83a3fcf3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />

                    <div className="profile-info">
                        <h1 className="profile-pill profile-business" title="Business name">
                            {profile?.contactname}
                        </h1>
                        <p className="profile-pill profile-address" title="Address">
                            {profile?.address}
                        </p>
                    </div>
                </div>

                <div className="profile-stats" role="list" aria-label="Stats">
                   
                </div>
            </section>

            <hr className="profile-sep" />

            <section className="profile-grid" aria-label="Videos">
                {videos.length > 0 ? (
                    videos.map((v) => (
                        <div key={v._id || v.id} className="profile-grid-item">
                            <video
                                className="profile-grid-video"
                                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                src={v.src || v.video || v.videoUrl}
                                muted
                                controls
                                autoPlay
                            ></video>
                        </div>
                    ))
                ) : (
                    <p>No videos available</p>
                )}
            </section>
        </main>
    )
}

export default Profile