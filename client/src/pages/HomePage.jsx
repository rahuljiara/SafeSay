import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Login from './auth/Login'

const HomePage = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(true)
    if (isLoggedIn) {
        return (
            <>

                <div className="h-screen w-full flex overflow-hidden bg-[#F8F9FC]">
                    {/* Sidebar */}
                    <aside className="w-full md:w-64 shrink-0 border-r bg-white">
                        <Sidebar />
                    </aside>

                    {/* Right Content */}
                    <main className="hidden md:flex flex-1 min-w-0 overflow-y-auto">
                        <div className="min-h-full w-full flex items-center justify-center p-6">
                            <h1 className="text-lg text-gray-500">
                                No conversation yet!
                            </h1>
                        </div>
                    </main>
                </div>

            </>
        )
    } else {
        return (
            <>
                <main className="">
                    <Login />
                </main>

            </>
        )
    }
}

export default HomePage
