import React from 'react'
import "./styles/Hero.css";

const Hero = () => {
  return(
    <section className='hero' id='hero'>
      <div className='hero-overlay'>
        <div className='hero-content'>
          <h1 className='hero-tittle'>
            TRANSFORM YOUR <span>BODY</span>& MIND
          </h1>
          <p className='hero-subtittle'>
            {/* Train with purpose at <strong>Just I fitness Elite</strong> - and achieve real results. Where passion meets power. */}
            Train with intention at <strong>Just I Fitness Elite,</strong> - where refined passion fuels extraordinary power and lasting results.
          </p>
          <div className='hero-buttons'>
          <button className='btn-primary'>Join Now</button>
          <button className='btn-secondary'>Explore Programs</button>
          </div>
        </div>
      </div>
    </section>
  )
 }

export default Hero;