import { auth, signOut, signIn } from '@/auth'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = async () => {
  const session = await auth()
  return (
    <header className="px-5 py-3 bg-white shadow-sm">
      <nav className="flex justify-between items-center">

        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/logo.png"
            alt="Logo"
            width={100}
            height={20}
            className="transition-transform duration-200 group-hover:scale-105"
            priority
          />
        </Link>

        <div className="flex items-center gap-5 text-black">
          {session && session?.user ? (
            <>
              <Link href="/startup/create">
                <span className="px-4 py-2 rounded-md bg-primary text-secondary text-sm font-medium hover:bg-secondary transition-colors">
                  Create
                </span>
              </Link>

              <form
                action={async () => {
                  'use server'
                  await signOut({ redirectTo: '/' })
                }}
              >
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </form>

              <Link href={`/user/${session.user.id}`}>
                <span className="px-4 py-2 rounded-md bg-secondary text-black text-sm font-medium hover:bg-yellow-300 transition-colors">
                  {session?.user?.name}
                </span>
              </Link>
            </>
          ) : (
            <>
              <form
                action={async () => {
                  'use server'
                  await signIn('github')
                }}
              >
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-gray-800 text-white text-sm font-medium hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  Sign In with GitHub
                </button>
              </form>

              <form
                action={async () => {
                  'use server'
                  await signIn('google')
                }}
              >
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Sign In with Google
                </button>
              </form>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
