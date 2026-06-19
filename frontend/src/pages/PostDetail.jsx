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
      } catch {
        setError('Post not found')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?'))
      return

    try {
      await api.delete(`/posts/${id}`)
      navigate('/')
    } catch {
      alert('Failed to delete post')
    }
  }

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-slate-400 text-lg animate-pulse">
          Loading article...
        </div>
      </div>
    )

  if (error)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="bg-red-50 text-red-600 px-6 py-4 rounded-2xl border border-red-200">
          {error}
        </div>
      </div>
    )

  const isAuthor = user?._id === post.author?._id

  const readTime = Math.max(
    1,
    Math.ceil(post.content.split(' ').length / 200)
  )

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-violet-50">

      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 font-medium hover:gap-3 transition-all mb-8"
        >
          ← Back to Posts
        </Link>

        {/* Article Container */}
        <article className="bg-white/80 backdrop-blur-lg border border-white rounded-3xl shadow-xl overflow-hidden">

          {/* Hero Gradient */}
          <div className="h-3 bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500" />

          <div className="p-8 md:p-12">

            {/* Category Badge */}
            <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-5">
              ✨ Blog Article
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mb-8">
              {post.title}
            </h1>

            {/* Author Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

              <div className="flex items-center gap-4">

                <div className="h-14 w-14 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                  {post.author?.username?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {post.author?.username}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <div className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm">
                  ⏱ {readTime} min read
                </div>

                {isAuthor && (
                  <>
                    <Link
                      to={`/edit/${post._id}`}
                      className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-600 font-medium hover:bg-indigo-100 transition"
                    >
                      ✏️ Edit
                    </Link>

                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-500 hover:text-white transition"
                    >
                      🗑 Delete
                    </button>
                  </>
                )}

              </div>

            </div>

            {/* Divider */}
            <div className="h-px bg-linear-to-r from-transparent via-slate-300 to-transparent mb-10" />

            {/* Content */}
            <div className="prose prose-lg max-w-none prose-slate">
              <div className="text-slate-700 leading-8 whitespace-pre-wrap text-lg">
                {post.content}
              </div>
            </div>

          </div>

        </article>

        {/* Comments Section */}
        <div className="mt-10 bg-white/80 backdrop-blur-lg border border-white rounded-3xl shadow-xl p-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-full bg-linear-to-r from-indigo-500 to-violet-500 flex items-center justify-center text-white">
              💬
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Discussion
              </h2>

              <p className="text-sm text-slate-500">
                Share your thoughts about this article
              </p>
            </div>
          </div>

          <CommentSection postId={id} />

        </div>

      </div>

    </div>
  )
}

export default PostDetail