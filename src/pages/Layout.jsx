import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Brain, Menu, X } from 'lucide-react'
import Sidebar from '../components/Sidebar';
import { useUser, SignIn } from '@clerk/clerk-react'

export const Layout = () => {

    const [sidebar, setSidebar] = useState(false);

    const navigate = useNavigate();

    const { user } = useUser()

    return user ? (
        <div className='flex flex-col items-start justify-start h-screen'>
            <nav className='w-full min-h-14 px-8 flex items-center justify-between border-b border-gray-200'>
                <h1 onClick={() => navigate('/')} className='text-3xl font-semibold text-primary flex items-center gap-2 cursor-pointer'>
                    <Brain size={35} />AiVerse
                </h1>
                {
                    sidebar
                        ?
                        <X onClick={() => setSidebar(false)} className='sm:hidden text-gray-600 cursor-pointer' size={30} />
                        :
                        <Menu onClick={() => setSidebar(true)} className='sm:hidden text-gray-600 cursor-pointer' size={30} />
                }
            </nav>
            <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
                <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
                <div className='flex-1 bg-[#F4F7FB]'>
                    <Outlet />
                </div>
            </div>
        </div>
    ) : (
        <div className='flex items-center justify-center h-screen'>
            <SignIn />
        </div>
    )
}
