import React, { useState, useRef } from 'react'
import '../../styles/theme.css'
import './createfood.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreateFood = () => {
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(null)
  const navigate = useNavigate()

  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleVideoChange = (e) => {
    const file = e.target.files ? e.target.files[0] : null
    if (!file) return
    setVideoFile(file)
    setVideoPreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) {
      setVideoFile(file)
      setVideoPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !details.trim()) {
      alert('Please provide name and description')
      return
    }

    if (!videoFile) {
      alert('Please upload a video before submitting')
      return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('details', details)
    formData.append('video', videoFile)

    try {
      const response = await axios.post('http://localhost:3000/api/', formData, {
        withCredentials: true,
        // Do NOT set a manual Content-Type header for FormData here — the browser will set the proper boundary.
      })

      console.log('Server response status:', response.status)
      console.log('Server response data:', response.data)
      alert('Food created successfully')

      // Navigate to profile page after successful creation
      navigate('/home')

      // reset form
      setName('')
      setDetails('')
      setVideoFile(null)
      setVideoPreview(null)
    } catch (err) {
      // Helpful error logging for debugging
      console.error('CreateFood error:', err)
      if (err.response) {
        console.error('Response status:', err.response.status)
        console.error('Response data:', err.response.data)
        alert(`Server error: ${err.response.status} - ${JSON.stringify(err.response.data)}`)
      } else if (err.request) {
        console.error('No response received, request object:', err.request)
        alert('No response from server. Check server logs and network tab.')
      } else {
        console.error('Error creating request:', err.message)
        alert(`Request error: ${err.message}`)
      }
    }
  }

  return (
    <main className="cf-page">
      <form className="cf-form" onSubmit={handleSubmit}>
        <h2 className="cf-title">Create Food</h2>

        <div className="cf-label">
          <span className="cf-label-text">Video</span>

          <div
            className={`cf-dropzone ${isDragging ? 'dragging' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current && inputRef.current.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current && inputRef.current.click() }}
          >
            <svg className="cf-upload-icon" width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M12 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="13" width="18" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <div className="cf-dropzone-text">
              <div className="cf-dropzone-line">Click or drag video here</div>
              <div className="cf-dropzone-sub">MP4, MOV — up to 50MB</div>
            </div>

            <input
              ref={inputRef}
              className="cf-input cf-file-hidden"
              type="file"
              accept="video/*"
              onChange={handleVideoChange}
            />
          </div>
        </div>

        {videoPreview && (
          <div className="cf-video-preview">
            <video src={videoPreview} controls />
          </div>
        )}

        <label className="cf-label">
          <span className="cf-label-text">Name</span>
          <input
            className="cf-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter food name"
            required
          />
        </label>

        <label className="cf-label">
          <span className="cf-label-text">Details</span>
          <textarea
            className="cf-input cf-textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Write a short description"
            rows={4}
            required
          />
        </label>

        <div className="cf-actions">
          <button type="submit" className="cf-btn-primary">Create</button>
        </div>
      </form>
    </main>
  )
}

export default CreateFood