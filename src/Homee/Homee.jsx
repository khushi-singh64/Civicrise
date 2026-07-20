
import {AiOutlineSearch,AiFillHome} from 'react-icons/ai';
import{FaCompass,FaUsers,FaPlusCircle,FaFacebookMessenger,FaBell} from 'react-icons/fa';
import "./Homee.css";
import khushi from "../assets/khushi.jpg";
import Main from "../Main/Main";
import{Link} from 'react-router-dom'
import React, { useState } from "react";
import Notifications from "../Notification/Notification";


function Homee (){
    const [showNotifications, setShowNotifications] = useState(false);
    return (
<div className='HomePage'>
            <div className="header">
                <div className="first-header">
                    <div className="web">
                      <h2>Civicrise</h2>
                    </div>
                    <div className="Search">
                    <AiOutlineSearch style={{height:"4rem"}}/>
                        <input placeholder="Search Civicrise" type="Search"/>
                    </div>
                </div>
                <div className="middle">
                <div className="middle-header">
                    <div className="Icon">
                        <AiFillHome fontsize="2.5rem" color="white"/>

                    </div>
                    <div className="Icon" >
                        <FaCompass fontsize="2.3rem" color="white"/>

                    </div>
            
                    
                    <div className="Icon">
                     <Link to="/Homee2"> < FaUsers fontsize="2.3rem" color="white"/></Link>

                    </div>
                    
                </div>
                </div>  
                <div className="third-header">
                    <div className="Plus">
                      <FaPlusCircle fontsize="2.3rem"/>   
                    </div>
                     <div className="Plus">
                     < FaFacebookMessenger fontsize="2.3rem"/>  
                    </div>
                     <div className="Plus">
                     <FaBell fontsize="2.3rem" onClick={()=> setShowNotifications(!showNotifications)}/> 
                    </div>
                    {showNotifications && <Notifications/>}
                    <div className="Pluss">
                     <img src={khushi}/>
                    </div>
                </div>
                

            </div>
          <Main/>
         
        </div>
    );
}
export default Homee;