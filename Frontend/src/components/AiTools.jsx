import { useClerk } from "@clerk/clerk-react";
import { AiToolsData } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import Container from "./Container.jsx";

const AiTools = () => {
    const { user } = useClerk();
    const navigate = useNavigate();

    return (
        <section className="mt-10 sm:mt-16">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Powerful AI Tools
                    </h2>
                    <p className="mt-3 text-slate-500">
                        Everything you need to create, enhance, and optimize your content
                        with cutting-edge AI technology.
                    </p>
                </div>

                {/* Tools grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {AiToolsData.map(({ title, description, Icon, bg, path }, index) => (
                        <div
                            key={index}
                            onClick={() => user && navigate(path)}
                            className={`p-6 rounded-lg border border-slate-200 bg-white transition duration-500
                hover:-translate-y-1 hover:shadow-xl hover:border-transparent 
                ${!user ? "cursor-not-allowed" : "cursor-pointer"}`}
                        >
                            {/* Icon */}
                            <div
                                className="w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4"
                                style={{
                                    background: `linear-gradient(135deg, ${bg.from}, ${bg.to})`,
                                }}
                            >
                                <Icon size={24} />
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default AiTools;
