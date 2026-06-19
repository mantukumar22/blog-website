import { useState, useEffect } from 'react'
import api from '../api/axios'
import PostCard from '../components/PostCard'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  const fetchPosts = async () => {
    setLoading(true)
    setError('')

    try {
      const { data } = await api.get(`/posts?page=${page}&limit=6`)
      setPosts(data.posts)
      setTotalPages(data.totalPages)
    } catch {
      setError('Failed to fetch posts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [page])

  const handleDelete = (deletedId) => {
    setPosts((prev) => prev.filter((p) => p._id !== deletedId))
  }

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-100 to-violet-50">

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Hero Section */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-4">
            🚀 Welcome to MakeBlogHere
          </span>

          <h1 className="text-5xl font-extrabold mb-4">
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent">
              Discover Amazing Stories
            </span>
          </h1>

          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Explore insightful articles, share your ideas, and connect with
            a growing community of writers.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 border border-white shadow-sm">
            <h3 className="text-2xl font-bold text-indigo-600">
              {posts.length}
            </h3>
            <p className="text-slate-500 text-sm">Posts Loaded</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 border border-white shadow-sm">
            <h3 className="text-2xl font-bold text-violet-600">
              {totalPages}
            </h3>
            <p className="text-slate-500 text-sm">Pages</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 border border-white shadow-sm">
            <h3 className="text-2xl font-bold text-emerald-600">
              Active
            </h3>
            <p className="text-slate-500 text-sm">Community</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 border border-white shadow-sm">
            <h3 className="text-2xl font-bold text-orange-500">
              24/7
            </h3>
            <p className="text-slate-500 text-sm">Available</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-10 flex justify-center">
          <div className="relative w-full max-w-xl">
            <input
              type="text"
              placeholder="🔍 Search blog posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-4 bg-white/80 backdrop-blur-lg border border-white rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-3xl bg-white animate-pulse shadow"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <div className="bg-red-50 border border-red-200 text-red-600 p-6 rounded-2xl inline-block">
              ❌ {error}
            </div>
          </div>
        )}

        {/* Posts */}
        {!loading && !error && (
          <>
            {filteredPosts.length === 0 ? (
              <div className="text-center py-24">
                <div className="text-7xl mb-4">📭</div>
                <h3 className="text-2xl font-semibold text-slate-700">
                  No Posts Found
                </h3>
                <p className="text-slate-500 mt-2">
                  Try searching for something else.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!search && (
              <div className="flex justify-center items-center gap-6 mt-14">

                <button
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                  className="px-5 py-3 rounded-xl bg-white shadow-md border border-slate-200 text-slate-700 hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  ← Previous
                </button>

                <div className="px-5 py-3 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 text-white font-medium shadow-lg">
                  Page {page} of {totalPages}
                </div>

                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                  className="px-5 py-3 rounded-xl bg-white shadow-md border border-slate-200 text-slate-700 hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Next →
                </button>

              </div>
            )}
          </>
        )}

      </div>
    </div>
  )
}

export default Home