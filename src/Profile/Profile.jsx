import React, { useState, useEffect } from "react";
import "./Profile.css";

function Profile() {

  // 🔹 User Data
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || {
      name: "Raghav Pathak",
      bio: "Social Influencer",
      location: "India"
    };
  });

  // 🔹 Posts
  const [posts, setPosts] = useState(() => {
    return JSON.parse(localStorage.getItem("posts")) || [];
  });

  const [edit, setEdit] = useState(false);
  const [newPost, setNewPost] = useState("");

  // 🔹 Images
  const [profilePic, setProfilePic] = useState(
    localStorage.getItem("profilePic") || ""
  );

  const [coverPic, setCoverPic] = useState(
    localStorage.getItem("coverPic") || ""
  );

  // 🔹 Save Data
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  // 🔹 Input change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };



 


  // 🔹 Image Upload
  const handleImage = (e, type) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      if (type === "profile") {
        setProfilePic(reader.result);
        localStorage.setItem("profilePic", reader.result);
      } else {
        setCoverPic(reader.result);
        localStorage.setItem("coverPic", reader.result);
      }
    };

    if (file) reader.readAsDataURL(file);
  };

  return (
    <div className="profile-container">
      <div className="profile-content">

        {/* 🔹 Cover Photo */}
        <div className="cover-photo">
          {coverPic && <img src={coverPic} alt="cover" />}
          <input type="file" onChange={(e) => handleImage(e, "cover")} />
        </div>

        {/* 🔹 Profile Info */}
        <div className="profile-info">

          <div className="profile-pic">
            {profilePic && <img src={profilePic} alt="profile" />}
            <input type="file" onChange={(e) => handleImage(e, "profile")} />
          </div>

          {edit ? (
            <div className="edit-box">
              <input name="name" value={user.name} onChange={handleChange} />
              <input name="bio" value={user.bio} onChange={handleChange} />
              <input name="location" value={user.location} onChange={handleChange} />
              <button onClick={() => setEdit(false)}>Save</button>
            </div>
          ) : (
            <div className="user-details">
              <h2>{user.name}</h2>
              <p>{user.bio}</p>
              <span>{user.location}</span>
              <button onClick={() => setEdit(true)}>Edit Profile</button>
            </div>
          )}
        </div>

      
     


      </div>
    </div>
  );
}

export default Profile;