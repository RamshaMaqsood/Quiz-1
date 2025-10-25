import React from 'react'
import ProfileHeader from './ProfileHeader'
import ProfileStatus from './ProfileStatus'
import './ProfileContainer.css'

function ProfileContainer() {
  const userData={
    name: 'Ramsha Maqsood',
    image: "/image.jpeg",
    followers: 1200,
    posts: 45,
    likes: 3200,
  }
  return (
    <>
    <div className="container">
      <ProfileHeader name={userData.name} image={userData.image}/>
      <ProfileStatus
      followers ={userData.followers}
      posts = {userData.posts}
      likes ={userData.likes}
      />
      </div>
    </>
  )
}

export default ProfileContainer
