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
      const { data } = await api.post('/posts', {
        title,
        content,
      })

      navigate(`/posts/${data.post._id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0

  const readingTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  )

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-violet-50 relative overflow-hidden">

      {/* Background Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-violet-300 rounded-full blur-3xl opacity-10" />

      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">

        {/* Header */}
        <div className="text-center mb-10">

          <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-4">
            ✨ Share Your Story
          </span>

          <h1 className="text-5xl font-extrabold mb-4">
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent">
              Create New Post
            </span>
          </h1>

          <p className="text-slate-600 text-lg">
            Write something valuable and inspire your readers.
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-2xl">
            ❌ {error}
          </div>
        )}

        {/* Editor Card */}
        <div className="bg-white/80 backdrop-blur-lg border border-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Top Accent */}
          <div className="h-2 bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500" />

          <form
            onSubmit={handleSubmit}
            className="p-8 md:p-10"
          >

            {/* Stats */}
            <div className="flex flex-wrap gap-3 mb-8">

              <div className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-600 text-sm font-medium">
                📝 {wordCount} Words
              </div>

              <div className="px-4 py-2 rounded-xl bg-violet-50 text-violet-600 text-sm font-medium">
                ⏱ {readingTime} Min Read
              </div>

            </div>

            {/* Title */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Post Title
              </label>

              <input
                type="text"
                placeholder="Enter an engaging title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg font-medium text-slate-800 transition"
              />
            </div>

            {/* Content */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Content
              </label>

              <textarea
                placeholder="Start writing your masterpiece..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={14}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 resize-none leading-8 transition"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">

              <button
                type="submit"
                disabled={loading}
                className="bg-linear-to-r from-indigo-600 to-violet-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  'Publishing...'
                ) : (
                  '🚀 Publish Post'
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-8 py-4 rounded-2xl border border-slate-300 bg-white text-slate-700 font-medium hover:bg-slate-50 transition"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  )
}

export default CreatePost