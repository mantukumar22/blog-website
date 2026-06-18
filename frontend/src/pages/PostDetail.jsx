import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import CommentSection from '../components/CommentSection'

const PostDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`)
        setPost(data)
      } catch (err) {
        setError('Post not found')
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    try {
      await api.delete(`/posts/${id}`)
      navigate('/')
    } catch (err) {
      alert('Failed to delete post')
    }
  }

  if (loading) return (
    <div className='text-center py-20 text-gray-400'>Loading post...</div>
  )

  if (error) return (
    <div className='text-center py-20 text-red-500'>{error}</div>
  )

  const isAuthor = user?._id === post.author?._id

  return (
    <div className='max-w-3xl mx-auto px-4 py-10'>

      {/* Back */}
      <Link to='/' className='text-sm text-blue-600 hover:underline mb-6 inline-block'>
        ← Back to posts
      </Link>

      {/* Post Header */}
      <div className='mb-6'>
        <h1 className='text-4xl font-bold text-gray-800 mb-3'>{post.title}</h1>
        <div className='flex items-center justify-between'>
          <span className='text-sm text-gray-500'>
            By <span className='font-medium text-gray-700'>{post.author?.username}</span> •{' '}
            {new Date(post.createdAt).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </span>

          {isAuthor && (
            <div className='flex gap-2'>
              <Link
                to={`/edit/${post._id}`}
                className='text-sm px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition'
              >
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className='text-sm px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition'
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <hr className='border-gray-200 mb-6' />

      {/* Post Content */}
      <div className='text-gray-700 text-base leading-relaxed whitespace-pre-wrap mb-10'>
        {post.content}
      </div>

      {/* Comments */}
      <hr className='border-gray-200 mb-6' />
      <CommentSection postId={id} />

    </div>
  )
}

export default PostDetail