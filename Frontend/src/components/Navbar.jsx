import { ArrowRight, Brain } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import Container from "./Container.jsx";

export default function Navbar() {
    const navigate = useNavigate();
    const { user } = useUser();
    const { openSignIn } = useClerk();

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/40 border-b border-white/50 shadow-xs">
            <Container>
                <nav className="flex items-center justify-between py-4 sm:py-4">
                    {/* Logo */}
                    <h1
                        onClick={() => navigate('/')}
                        className="text-3xl sm:text-3xl font-semibold text-primary flex items-center gap-2 cursor-pointer"
                    >
                        <Brain size={30} />
                        AiVerse
                    </h1>

                    {/* Right Section */}
                    <div className="flex items-center gap-4 sm:gap-5">
                        {user ? (
                            <UserButton />
                        ) : (
                            <button
                                onClick={openSignIn}
                                className="flex items-center gap-2 text-white bg-primary px-4 sm:px-5 py-2 sm:py-2 rounded-3xl cursor-pointer hover:opacity-90 transition-all duration-200 text-sm sm:text-base"
                            >
                                Get Started
                                <ArrowRight size={16} />
                            </button>
                        )}
                    </div>
                </nav>
            </Container>
        </header>
    );
}
