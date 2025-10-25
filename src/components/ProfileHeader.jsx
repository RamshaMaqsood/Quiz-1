import React from 'react'
import './ProfileHeader.css'

function ProfileHeader({name, image}) {
  return (
    <>
      <div className='header'>
        <img src={image} alt="Image" className='image' />
        <h2>{name}</h2>
      </div>
    </>
  )
}

export default ProfileHeader
