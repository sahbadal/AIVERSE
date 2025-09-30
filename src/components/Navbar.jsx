import { ArrowRight, Brain } from "lucide-react";
import { useNavigate } from 'react-router-dom'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import Container from "./Container.jsx";

export default function Navbar() {

    const navigate = useNavigate()
    const { user } = useUser()
    const { openSignIn } = useClerk()

    return (
        <header className="fixed top-0 left-0 w-full z-50 ">
            <Container>
                <nav className="flex items-center justify-between py-6">
                    <h1 onClick={() => navigate('/')} className="text-3xl font-semibold text-primary flex items-center gap-2 cursor-pointer">
                        <Brain size={35} /> AiVerse
                    </h1>

                    {
                        user ? <UserButton />
                            :
                            (
                                <button onClick={openSignIn} className="flex items-center gap-2 text-white bg-primary text-foreground px-6 py-2 rounded-3xl cursor-pointer hover:opacity-90 transition">
                                    Get Started <ArrowRight size={18} />
                                </button>
                            )
                    }


                </nav>
            </Container>
        </header>
    );
}
