import { useState, useEffect } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

const CommentSection = ({ postId }) => {
  const { user } = useAuth()
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const { data } = await api.get(`/comments/${postId}`)
        setComments(data.comments)
      } catch (err) {
        setError('Failed to load comments')
      }
    }
    fetchComments()
  }, [postId])

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    try {
      const { data } = await api.post(`/comments/${postId}`, { content })
      setComments((prev) => [...prev, data.comment])
      setContent('')
    } catch (err) {
      setError('Failed to add comment')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return
    try {
      await api.delete(`/comments/${commentId}`)
      setComments((prev) => prev.filter((c) => c._id !== commentId))
    } catch (err) {
      alert('Failed to delete comment')
    }
  }

  return (
    <div className='mt-10'>
      <h2 className='text-xl font-bold text-gray-800 mb-6'>
        Comments ({comments.length})
      </h2>

      {error && (
        <div className='bg-red-50 text-red-500 text-sm px-4 py-3 rounded-lg mb-4 border border-red-200'>
          {error}
        </div>
      )}

      {/* Add Comment */}
      {user && (
        <form onSubmit={handleAddComment} className='mb-8'>
          <textarea
            placeholder='Write a comment...'
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none mb-2'
          />
          <button
            type='submit'
            disabled={loading}
            className='bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      )}

      {/* Comments List */}
      {comments.length === 0 ? (
        <p className='text-gray-400 text-sm'>No comments yet. Be the first to comment!</p>
      ) : (
        <div className='space-y-4'>
          {comments.map((comment) => (
            <div key={comment._id} className='bg-gray-50 border border-gray-100 rounded-xl p-4'>
              <div className='flex items-center justify-between mb-2'>
                <span className='text-sm font-medium text-gray-700'>
                  {comment.author?.username}
                </span>
                <div className='flex items-center gap-3'>
                  <span className='text-xs text-gray-400'>
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </span>
                  {user?._id === comment.author?._id && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className='text-xs text-red-500 hover:underline'
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
              <p className='text-sm text-gray-600'>{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CommentSection