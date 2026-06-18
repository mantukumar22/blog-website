import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

const EditPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`)
        setTitle(data.title)
        setContent(data.content)
      } catch (err) {
        setError('Failed to fetch post')
      } finally {
        setFetching(false)
      }
    }
    fetchPost()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.put(`/posts/${id}`, { title, content })
      navigate(`/posts/${id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return (
    <div className='text-center py-20 text-gray-400'>Loading post...</div>
  )

  return (
    <div className='max-w-3xl mx-auto px-4 py-10'>
      <h1 className='text-3xl font-bold text-gray-800 mb-2'>Edit Post</h1>
      <p className='text-gray-500 text-sm mb-8'>Update your post details</p>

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
            {loading ? 'Updating...' : 'Update Post'}
          </button>
          <button
            type='button'
            onClick={() => navigate(`/posts/${id}`)}
            className='border border-gray-300 text-gray-600 text-sm px-6 py-2.5 rounded-lg hover:bg-gray-50 transition'
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditPost