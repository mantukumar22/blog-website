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
    } catch (err) {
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
    <div className='max-w-5xl mx-auto px-4 py-8'>

      {/* Header */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-800 mb-1'>Latest Posts</h1>
        <p className='text-gray-500 text-sm'>Read and share ideas with the community</p>
      </div>

      {/* Search */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search posts by title...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='w-full sm:w-80 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
      </div>

      {/* States */}
      {loading && (
        <div className='text-center py-20 text-gray-400'>Loading posts...</div>
      )}

      {error && (
        <div className='text-center py-20 text-red-500'>{error}</div>
      )}

      {/* Posts Grid */}
      {!loading && !error && (
        <>
          {filteredPosts.length === 0 ? (
            <div className='text-center py-20 text-gray-400'>No posts found</div>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filteredPosts.map((post) => (
                <PostCard key={post._id} post={post} onDelete={handleDelete} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!search && (
            <div className='flex items-center justify-center gap-4 mt-10'>
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
                className='px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition'
              >
                ← Previous
              </button>
              <span className='text-sm text-gray-500'>
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page === totalPages}
                className='px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition'
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

    </div>
  )
}

export default Home