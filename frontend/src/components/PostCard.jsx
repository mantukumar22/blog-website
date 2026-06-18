import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth()
  const isAuthor = user?._id === post.author?._id

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    try {
      await api.delete(`/posts/${post._id}`)
      onDelete(post._id)
    } catch (err) {
      alert('Failed to delete post')
    }
  }

  return (
    <div className='bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition duration-200'>
      
      <div className='flex items-center justify-between mb-3'>
        <span className='text-sm text-gray-500'>
          By <span className='font-medium text-gray-700'>{post.author?.username}</span>
        </span>
        <span className='text-xs text-gray-400'>
          {new Date(post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
          })}
        </span>
      </div>

      <h3 className='text-xl font-bold text-gray-800 mb-2 line-clamp-2'>{post.title}</h3>
      <p className='text-gray-500 text-sm mb-4 line-clamp-3'>{post.content}</p>

      <div className='flex items-center justify-between'>
        <Link
          to={`/posts/${post._id}`}
          className='text-blue-600 text-sm font-medium hover:underline'
        >
          Read More →
        </Link>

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
  )
}

export default PostCard