import React from 'react';

const DownloadSection = () => {
    return (
        <div className='bg-gradient-to-b from-[#632EE3] to-[#9F62F2] text-white py-12 px-4'>
    <div className='max-w-[1750px] mx-auto'>
        <p className='text-[24px] lg:text-[56px] font-bold text-center mb-10'>Trusted by Millions, Built for You</p>


        <div className='flex flex-col lg:flex-row gap-4 lg:gap-5 justify-around items-center'>
            
            <div className='text-center'>
                <p className='text-lg'>Total Downloads</p>
                <h1 className='text-4xl lg:text-[64px] font-bold'>29.6M</h1>
                <p>21% more than last month</p>
            </div>

            <div className='text-center'>
                <p className='text-lg'>Total Reviews</p>
                <h1 className='text-4xl lg:text-[64px] font-bold'>906K</h1>
                <p>46% more than last month</p>
            </div>
            
            <div className='text-center'>
                <p className='text-lg'>Active Apps</p>
                <h1 className='text-4xl lg:text-[64px] font-bold'>132+</h1>
                <p className='text-[16px] lg:text-[24px]'>31 more will Launch</p>
            </div>

        </div>
    </div>
</div>
    );
};

export default DownloadSection;