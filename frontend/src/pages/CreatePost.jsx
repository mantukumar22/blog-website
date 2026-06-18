import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const CreatePost = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/posts', { title, content })
      navigate(`/posts/${data.post._id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-3xl mx-auto px-4 py-10'>
      <h1 className='text-3xl font-bold text-gray-800 mb-2'>Create Post</h1>
      <p className='text-gray-500 text-sm mb-8'>Share your thoughts with the community</p>

      {error && (
        <div className='bg-red-50 text-red-500 text-sm px-4 py-3 rounded-lg mb-6 border border-red-200'>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-5'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>Title</label>
          <input
            type='text'
            placeholder='Enter post title...'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>Content</label>
          <textarea
            placeholder='Write your post content...'
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={10}
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none'
          />
        </div>

        <div className='flex gap-3'>
          <button
            type='submit'
            disabled={loading}
            className='bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Publishing...' : 'Publish Post'}
          </button>
          <button
            type='button'
            onClick={() => navigate('/')}
            className='border border-gray-300 text-gray-600 text-sm px-6 py-2.5 rounded-lg hover:bg-gray-50 transition'
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreatePost