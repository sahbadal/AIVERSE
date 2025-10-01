
import { PricingTable } from '@clerk/clerk-react'

const Plan = () => {
    return (
        <div className='max-w-2xl mx-auto mt-16 mb-28 z-20'>
            <div className='text-center'>
                <h1 className='text-4xl font-bold'>Our Pricing Plans</h1>
                <p className='mt-4 text-md text-slate-500'>Start for free and scale up as you grow. Find the perfect plan for your content creation needs.</p>
            </div>
            <div className='mt-14 max-sm:mx-8 '>
                <PricingTable />
            </div>
        </div>
    )
}

export default Plan