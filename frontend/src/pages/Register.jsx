import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

const Register = () => {
  const { register } = useAuth()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await register(username, email, password)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-violet-50 flex items-center justify-center px-4 relative overflow-hidden">

      {/* Background Blur Effects */}
      <div className="absolute top-20 left-10 h-72 w-72 bg-indigo-300 rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-20 right-10 h-72 w-72 bg-violet-300 rounded-full blur-3xl opacity-10" />

      <div className="relative z-10 w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold mb-2">
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent">
              Create Account
            </span>
          </h1>

          <p className="text-slate-500">
            Join our community and start sharing your ideas.
          </p>

        </div>

        {/* Register Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Top Gradient Bar */}
          <div className="h-2 bg-linear-to-r from-indigo-600 via-violet-600 to-emerald-500" />

          <div className="p-8">

            {/* Error Message */}
            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                ❌ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-linear-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex justify-center items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        opacity="0.25"
                      />
                      <path
                        d="M22 12a10 10 0 00-10-10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                    </svg>
                    Creating Account...
                  </span>
                ) : (
                  '✨ Create Account'
                )}
              </button>

            </form>

            {/* Footer */}
            <div className="mt-8 text-center">

              <p className="text-slate-500 text-sm">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="inline-block mt-2 text-indigo-600 font-semibold hover:text-violet-600 transition"
              >
                Sign In →
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Register