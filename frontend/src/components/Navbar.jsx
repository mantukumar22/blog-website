import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className='bg-white border-b border-gray-200 sticky top-0 z-50'>
      <div className='max-w-5xl mx-auto px-4 py-3 flex items-center justify-between'>

        <Link to='/' className='text-xl font-bold text-blue-600'>
          MakeBlogHere
        </Link>

        <div className='flex items-center gap-3'>
          {user ? (
            <>
              <span className='text-sm text-gray-600 hidden sm:block'>
                👋 <span className='font-medium'>{user.username}</span>
              </span>
              <Link
                to='/create'
                className='text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition'
              >
                + Create Post
              </Link>
              <button
                onClick={logout}
                className='text-sm border border-gray-300 text-gray-600 hover:bg-gray-50 px-4 py-2 rounded-lg transition'
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to='/login'
                className='text-sm text-gray-600 hover:text-blue-600 font-medium transition'
              >
                Login
              </Link>
              <Link
                to='/register'
                className='text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition'
              >
                Register
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar