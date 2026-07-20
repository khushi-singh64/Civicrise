import React from  'react';
import "./Post.css";
import khushi from "../assets/khushi.jpg";
import CreatePost from "./CreatePost";

function Post(){
    return (
        <><CreatePost /><div className="Msg">
            <CreatePost /><div className="Msg"></div>
            <CreatePost /><div className="Msg"></div>
           
        </div></>
     
    );
}
export default Post;