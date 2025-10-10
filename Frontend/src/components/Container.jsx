const Container = ({ children }) => {
    return (
        <div className="max-w-[1280px] w-full sm:w-[90%] md:w-[85%] lg:w-[80%] mx-auto px-4 sm:px-6">
            {children}
        </div>
    );
};

export default Container;
