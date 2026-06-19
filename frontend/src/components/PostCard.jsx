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
    } catch {
      alert('Failed to delete post')
    }
  }

  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-lg border border-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">

      {/* Top Gradient */}
      <div className="h-2 bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500" />

      <div className="p-6">

        {/* Header */}
        <div className="flex justify-between items-start mb-5">

          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold">
              {post.author?.username?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h4 className="font-semibold text-slate-800">
                {post.author?.username}
              </h4>
              <p className="text-xs text-slate-500">
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
            Blog
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-indigo-600 transition">
          {post.title}
        </h2>

        {/* Content */}
        <p className="text-slate-600 leading-relaxed text-sm line-clamp-4 mb-6">
          {post.content}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">

          <Link
            to={`/posts/${post._id}`}
            className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all duration-300"
          >
            Read Article
            <span>→</span>
          </Link>

          <span className="text-xs text-slate-400">
            {Math.max(
              1,
              Math.ceil(post.content.split(' ').length / 200)
            )}{' '}
            min read
          </span>

        </div>

        {/* Author Controls */}
        {isAuthor && (
          <div className="flex gap-3 mt-6 pt-5 border-t border-slate-100">

            <Link
              to={`/edit/${post._id}`}
              className="flex-1 text-center py-2.5 rounded-xl bg-slate-100 text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-600 transition"
            >
              ✏️ Edit
            </Link>

            <button
              onClick={handleDelete}
              className="flex-1 py-2.5 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-500 hover:text-white transition"
            >
              🗑 Delete
            </button>

          </div>
        )}

      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none">
        <div className="absolute -top-20 -right-20 h-40 w-40 bg-indigo-200 rounded-full blur-3xl opacity-20" />
        <div className="absolute -bottom-20 -left-20 h-40 w-40 bg-violet-200 rounded-full blur-3xl opacity-20" />
      </div>

    </div>
  )
}

export default PostCard