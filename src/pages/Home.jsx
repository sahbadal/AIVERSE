import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AiTools from '../components/AiTools'

export const Home = () => {
    return (
        <div className='container mx-auto px-4'>
            <Navbar />
            <Hero />
            <AiTools />
        </div>
    )
}
