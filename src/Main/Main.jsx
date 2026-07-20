import React, { useState } from "react";
import "./Main.css";
import khushi from "../assets/khushi.jpg";
import { AiFillHome, AiFillSetting } from "react-icons/ai";
import Stori from "../Stori/Stori";
import {Link} from "react-router-dom"
import { FaBookmark, FaChartLine, FaCompass, FaFire, FaPlayCircle, FaUserFriends } from "react-icons/fa";
import Explore from "../Explore/Explore";
import Saved from "../Saved/Saved";
import Live from "../Live/Live";
import Trending from "../Trending/Trending";
import Analytic from "../Analytic/Analytic";
import Setting from "../Setting/Setting";

function Main (){
    const [activeTab, setActiveTab] = useState("home");
    
    return (
<div className="Mid">
    <div className="Rside">
<div className="Profile">
    <Link to="/Homee3"><img src={khushi} style={{height:"50px",padding:"1rem",borderRadius:"50%"}}/></Link>
    <div Style={{marginRight:"250px"}}>KHUSHI SINGH
    </div>
</div>
<div className="Pro" onClick={() => setActiveTab("home")}>
    <AiFillHome color="white" fontSize="1.4rem"/>
    <div>Home</div>
</div>
<div className="Pro" onClick={() => setActiveTab("explore")}>
    <FaCompass color="white" fontSize="1.4rem"/>
    <div>Explore</div>
</div>
<div className="Pro" >
    <Link to="/Homee2"><FaUserFriends    color="#84eab3" fontSize="1.4rem"/></Link>
    <div>Community</div>
</div>
<div className="Pro" onClick={() => setActiveTab("saved")}>
    <FaBookmark color="white" fontSize="1.4rem"/>
    <div>Saved</div>
</div>
<div className="Pro" onClick={() => setActiveTab("live")}>
    <FaPlayCircle color="red" fontSize="1.4rem"/>
    <div>Live</div>
</div>
<div className="Pro" onClick={() => setActiveTab("trending")}>
    < FaFire  color="orange" fontSize="1.4rem"/>
    <div>Trending</div>
</div>
<div className="Pro" onClick={() => setActiveTab("analytic")}>
    <FaChartLine  color="white" fontSize="1.4rem"/>
    <div>Analytic</div>
</div>
<div className="Pro" onClick={() => setActiveTab("setting")}>
    <AiFillSetting color="white" fontSize="1.4rem"/>
    <div>Setting</div>
     </div>
</div>
{activeTab === "home" && <Stori/>}
{activeTab === "explore" && <Explore/>}
{activeTab === "saved" && <Saved/>}
{activeTab === "live" && <Live/>}
{activeTab === "trending" && <Trending/>}
{activeTab === "analytic" && <Analytic/>}
{activeTab === "setting" && <Setting/>}
</div>

    );
}
export default Main;