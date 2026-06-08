import React from 'react'

function Hero() {
    return ( 
        <div className='section container'>
            <div className='row text-center'>
                <img src='/images/homeHero.png' alt='img' className='mb-5'/>
                <h1 className='mt-5' >
                    Invest In Everything
                </h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%", margin:"0 auto", }}>Sign up for</button>

            </div>

        </div>
     );
}

export default Hero;
