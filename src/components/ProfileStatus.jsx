import React from 'react'
import './ProfileStatus.css'

function ProfileStatus(props) {
  return (
    <>
    <div className="status">
      <div><strong>{props.followers}</strong><p>Followers</p></div>
      <div><strong>{props.posts}</strong><p>Posts</p></div>
      <div><strong>{props.likes}</strong><p>Likes</p></div>
      </div>
    </>
  )
}

export default ProfileStatus
