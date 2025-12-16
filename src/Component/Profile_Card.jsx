import React from 'react';
import './Profile_Card.css';
import bg_profile from "../assets/background_profile.jpg";
import profilePic from '../assets/profile_image.png';

const Profile_Card = () => {
  return (
    <div className="card">
      <div className="profile-card">
        <div className="header">
          <img src={bg_profile} alt="Header Background" className="header-img" />
          <img src={profilePic} alt="Profile" className="profile-pic" />
        </div>
        <div className="profile-info">
          <h6>Lance Toledo</h6>
          <p>New Jersey</p>
          <hr />
          <div className="stats">
            <div>
              <strong>120K</strong>
              <p>Followers</p>
            </div>
            <div>
              <strong>780K</strong>
              <p>Likes</p>
            </div>
            <div>
              <strong>1.2K</strong>
              <p>Photos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile_Card;
