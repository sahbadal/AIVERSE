import { Play, Rocket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Container from "./Container.jsx";

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="relative bg-gradient-to-r from-white via-green-50 to-white min-h-screen text-center pt-38">
            <Container>
                {/* Top CTA */}
                <div className="flex justify-center">
                    <span className="px-4 py-2 text-sm font-medium bg-green-100 text-green-600 rounded-full flex items-center gap-2">
                        <Rocket className="w-4 h-4" />
                        Next-gen AI for creators
                    </span>
                </div>

                {/* Heading */}
                <h1 className="mt-6 text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">
                    Design smarter, write faster <br />
                    with <span className="text-[#22c55e]">AI-powered tools</span>
                </h1>

                {/* Subtext */}
                <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-base md:text-lg">
                    Supercharge your creativity with Quick.ai. Generate blogs, images, and
                    ideas instantly — so you can focus on what matters most.
                </p>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <button onClick={() => navigate("/ai")} className="bg-[#22c55e] hover:bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg font-medium cursor-pointer">
                        Start Free
                    </button>
                    <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium cursor-pointer">
                        <Play className="w-4 h-4" />
                        Watch Demo
                    </button>
                </div>

                {/* Trusted users */}
                <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-sm">
                    <img
                        className="w-8 h-8 rounded-full"
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="user1"
                    />
                    <img
                        className="w-8 h-8 rounded-full"
                        src="https://randomuser.me/api/portraits/women/45.jpg"
                        alt="user2"
                    />
                    <span>Trusted by 10,000+ creators</span>
                </div>
            </Container>

        </section >
    );
};

export default Hero;
