import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
        >
          MakeBlogHere
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* User Badge */}
              <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
                <div className="h-8 w-8 rounded-full bg-linear-to-r from-indigo-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-sm">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-slate-700 font-medium">
                  {user.username}
                </span>
              </div>

              {/* Create Post Button */}
              <Link
                to="/create"
                className="group relative overflow-hidden bg-linear-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-indigo-300 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="relative z-10">
                  ✨ Create Post
                </span>
              </Link>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="px-5 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-600 font-medium hover:bg-red-500 hover:text-white transition-all duration-300 hover:shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="px-4 py-2 text-slate-700 font-medium rounded-lg hover:bg-slate-100 hover:text-indigo-600 transition-all duration-300"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                className="bg-linear-to-r from-indigo-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar