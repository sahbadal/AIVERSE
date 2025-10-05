import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AiTools from '../components/AiTools'
import Testimonials from '../components/Testimonials.jsx'
import Plan from '../components/Plan.jsx'
import Footer from '../components/Footer.jsx'

export const Home = () => {
    return (
        <div className='container mx-auto px-4'>
            <Navbar />
            <Hero />
            <AiTools />
            <Testimonials />
            <Plan />
            <Footer />
        </div>
    )
}
