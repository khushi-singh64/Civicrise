import React from "react";
import "./CreatePost.css";
import { FaThumbsUp, FaCommentAlt, FaShare } from "react-icons/fa";

import roadImg from "../assets/road.jpg";
import garbageImg from "../assets/garbage.jpg";
import road2Img from "../assets/road2.jpg";

const Post = () => {

  const posts = [
    {
      id: 1,
      name: "Raghav Pathak",
      time: "2 hrs ago",
      profile: roadImg,
      image: roadImg,
      text: "This road near Metro Rishi Dev Hospital, Varanasi is broken and full of potholes and water. It is unsafe for both people and vehicles. I request the authorities to kindly repair it soon."
    },
    {
      id: 2,
      name: "Amit Singh",
      time: "5 hrs ago",
      profile: garbageImg,
      image: garbageImg,
      text: "There is a large amount of garbage outside my house in Naini, Prayagraj. It is causing a bad smell and unhealthy conditions. Please clean this area as soon as possible."
    },
    {
      id: 3,
      name: "Rahul Kumar",
      time: "1 day ago",
      profile: road2Img,
      image: road2Img,
      text: "TThis road in Chunar, Mirzapur is broken and full of water. It is not safe for people and vehicles. I request the authorities to please repair this road as soon as possible.     "
    }
  ];

  return (
    <>
      {posts.map((post) => (
        <div className="postWrapper" key={post.id}>
          <div className="post">

            {/* Header */}
            <div className="postHeader">
              <img src={post.profile} alt="user" className="avatar" />
              <div>
                <h4>{post.name}</h4>
                <span className="time">{post.time}</span>
              </div>
            </div>

            {/* Content */}
            <div className="postContent">
              <p>{post.text}</p>

              <img
                src={post.image}
                alt="post"
                className="postImage"
              />
            </div>

            {/* Divider */}
            <div className="divider"></div>

            {/* Actions */}
            <div className="postActions">
              <div className="action">
                <FaThumbsUp /> Like
              </div>
              <div className="action">
                <FaCommentAlt /> Comment
              </div>
              <div className="action">
                <FaShare /> Share
              </div>
            </div>

          </div>
        </div>
      ))}
    </>
  );
};

export default Post;