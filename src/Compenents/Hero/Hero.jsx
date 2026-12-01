import React from 'react'
import './Hero.css'
import profile from '../../assets/profile.jpg'

const Hero = () => {
  return (
    <div className='hero'id="home">
      <img src={profile} alt="" className="profile" />
      <h1>
  I'm <span>Linda MAHDJOUB</span>, Fullstack Developer
</h1>

<p>
I am a Full-Stack Developer specializing in building modern, responsive web applications using React and Node.js.

I am currently looking for a work-study opportunity in web development.</p>
      <div className="hero_action">
        <div className="hero_connect"><a href='#contact'>
            Connect with mem</a>
        </div>
        <div className="hero_resume"><a href='#myprojects'>My projects</a></div>
      </div>
    </div>
  )
}

export default Hero
