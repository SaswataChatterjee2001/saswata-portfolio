import React from 'react'
import { RiArrowRightLine } from 'react-icons/ri'
import Profile from '../../assets/images/SaswataPhoto.jpg'
import { Link } from 'react-router'
import './Home.css'
const Home = () => {
  return (
    <section className='home-container grid'>
      <img src={Profile} className="profile-image" />
      <div className='home-content'>
        <h1 className='home-title'>
          <span>Saswata Chatterjee</span>
          <br />  
          Software Engineer 
        </h1>
        <p className='home-description'>
          write description about me
        </p>
        <Link to='/about' className='button'>
        About Me
        <span className='button-icon'>
          <RiArrowRightLine/>
        </span>
        </Link>
      </div>
      <div className="color-block">

      </div>
    </section>
  )
}

export default Home
