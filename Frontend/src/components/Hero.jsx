import { Play, Rocket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Container from "./Container.jsx";
import { assets } from '../assets/assets.js';
import TrustedBrand from "./TrustedBrand.jsx";

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="relative bg-gradient-to-r from-white via-green-50 to-white min-h-screen text-center pt-16 sm:pt-24 md:pt-32 lg:pt-36">
            <Container>
                {/* Top CTA */}
                <div className="flex justify-center">
                    <span className="px-4 py-2 mt-12 md:mt-0 text-xs sm:text-sm md:text-base font-medium bg-green-100 text-green-600 rounded-full flex items-center gap-2">
                        <Rocket className="w-3 h-3 sm:w-4 sm:h-4" />
                        Next-gen AI for creators
                    </span>
                </div>

                {/* Heading */}
                <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug md:leading-tight text-gray-900">
                    Design smarter, write faster <br />
                    with <span className="text-[#22c55e]">AI-powered tools</span>
                </h1>

                {/* Subtext */}
                <p className="mt-4 max-w-xl sm:max-w-2xl mx-auto text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl px-4">
                    Supercharge your creativity with AiVerse. Generate blogs, images, and
                    ideas instantly — so you can focus on what matters most.
                </p>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
                    <button
                        onClick={() => navigate("/ai")}
                        className="bg-[#22c55e] hover:bg-green-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl shadow-lg font-medium cursor-pointer transition-all duration-200"
                    >
                        Start Creating Now
                    </button>
                    <button className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-medium cursor-pointer transition-all duration-200">
                        <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                        Watch Demo
                    </button>
                </div>

                {/* Trusted users */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-500 text-sm sm:text-base">
                    <img src={assets.user_group} alt="user group" className="w-20 sm:w-24" />
                    <span>Trusted by 10K+ creators</span>
                </div>

                {/* Trusted Brands */}
                <div className="mt-8">
                    <TrustedBrand />
                </div>
            </Container>
        </section>
    );
};

export default Hero;
