import { Brain } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-hot-toast'

const Footer = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email first!");
            return;
        }

        toast.success("Subscribed successfully!");
        setEmail("");
    }

    return (
        <footer className="px-5 sm:px-10 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-slate-500 bg-white/70 backdrop-blur-sm border-t border-gray-300/40">
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row justify-between w-full gap-10 border-b border-gray-400/30 pb-8">
                {/* Left Section */}
                <div className="lg:max-w-md">
                    <h1
                        onClick={() => navigate("/")}
                        className="text-2xl sm:text-3xl font-semibold text-primary flex items-center gap-2 cursor-pointer hover:opacity-90 transition-all"
                    >
                        <Brain size={32} /> AiVerse
                    </h1>
                    <p className="mt-5 text-sm sm:text-base leading-relaxed">
                        Experience the power of AI with <span className="font-semibold text-gray-700">AiVerse</span>.
                        Transform your content creation with our suite of premium AI tools.
                        Write articles, generate images, and enhance your workflow effortlessly.
                    </p>
                </div>

                {/* Right Section */}
                <div className="flex flex-col sm:flex-row lg:justify-end gap-10 lg:gap-20 flex-1">
                    {/* Company Links */}
                    <div>
                        <h2 className="font-semibold mb-4 text-gray-800 text-base sm:text-lg">
                            Company
                        </h2>
                        <ul className="text-sm space-y-2">
                            <li>
                                <button onClick={() => toast('This page is Coming soon')} className="hover:text-primary transition">
                                    Docs
                                </button>
                            </li>
                            <li>
                                <button onClick={() => toast('This page is Coming soon')} className="hover:text-primary transition">
                                    About us
                                </button>
                            </li>
                            <li>
                                <button onClick={() => toast('This page is Coming soon')} className="hover:text-primary transition">
                                    Contact us
                                </button>
                            </li>
                            <li>
                                <button onClick={() => toast('This page is Coming soon')} className="hover:text-primary transition">
                                    Privacy policy
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="max-w-sm w-full">
                        <h2 className="font-semibold text-gray-800 mb-4 text-base sm:text-lg">
                            Subscribe to our newsletter
                        </h2>
                        <p className="text-sm mb-4">
                            Get the latest news, articles, and resources delivered weekly.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch gap-3">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="border border-gray-400/40 placeholder-gray-500 focus:ring-2 focus:ring-primary/60 outline-none w-full h-10 rounded-md px-3 text-sm transition"
                            />
                            <button onClick={handleSubmit} className="bg-primary text-white rounded-md px-4 h-10 text-sm hover:bg-primary/90 transition">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <p className="pt-6 text-center text-xs sm:text-sm pb-6 text-gray-600">
                © {new Date().getFullYear()} AiVerse. All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;
