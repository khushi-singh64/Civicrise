import React, { useState, useRef, useEffect } from 'react';
import "./Stori.css";
import khushi from "../assets/khushi.jpg";
import { AiFillFileImage } from 'react-icons/ai';
import { FaPlayCircle } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import Webcam from "react-webcam";
import Post from "../Post/Post";

function Stori() {

  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const [showCamera, setShowCamera] = useState(false);
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  // 🔥 FETCH FULL CLEAN ADDRESS
  const fetchAddress = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${API_KEY}`
      );

      const data = await res.json();

      if (data.status === "OK") {
        const components = data.results[0].address_components;

        const get = (type) =>
          components.find((c) => c.types.includes(type))?.long_name;

        const locationDetails = {
          area: get("sublocality") || get("neighborhood"),
          city: get("locality"),
          district: get("administrative_area_level_2"),
          state: get("administrative_area_level_1"),
          country: get("country"),
          pincode: get("postal_code"),
        };

        return `${locationDetails.area || ""}, ${locationDetails.city || ""}, ${locationDetails.state || ""} - ${locationDetails.pincode || ""}`;
      } else {
        console.log("API error:", data.status);
        return "Location not found";
      }
    } catch (err) {
      console.error(err);
      return "Error fetching location";
    }
  };

  // 🔥 GET LOCATION WITH HIGH ACCURACY
  useEffect(() => {
    if (showCamera) {
      setLoadingLocation(true);

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          const address = await fetchAddress(lat, lng);

          setLocation({ lat, lng, address });
          setLoadingLocation(false);
        },
        () => {
          setLoadingLocation(false);
          setLocation({ address: "Location denied" });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    }
  }, [showCamera]);

  const openCamera = () => setShowCamera(true);

  // 🔥 CAPTURE IMAGE WITH LOCATION TEXT
  const captureImage = () => {
    if (!webcamRef.current) return;

    if (loadingLocation) {
      alert("Wait for location...");
      return;
    }

    const screenshot = webcamRef.current.getScreenshot();
    if (!screenshot) {
      alert("Camera not ready");
      return;
    }

    const img = new Image();
    img.src = screenshot;

    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const textLocation = location?.address || "No Location";

      ctx.font = "16px Arial";
      const textWidth = ctx.measureText(`📍 ${textLocation}`).width;

      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(10, img.height - 40, textWidth + 20, 30);

      ctx.fillStyle = "white";
      ctx.fillText(`📍 ${textLocation}`, 15, img.height - 20);

      const finalImage = canvas.toDataURL("image/jpeg");

      setImage(finalImage);
      setShowCamera(false);
    };
  };

  const removeImage = () => setImage(null);

  const handlePost = () => {
    if (!text && !image) {
      alert("Add something before posting");
      return;
    }

    console.log("POST:", { text, image, location });

    setText("");
    setImage(null);
    setLocation(null);
  };

  return (
    <div className="Post">

      <div className="text">

        {/* INPUT */}
        <div className="pst">
          <img src={khushi} style={{ height: "50px", width: "50px", borderRadius: "50%" }} />

          <input
            className='textt'
            type="text"
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="divider"></div>

        {/* ACTIONS */}
        <div className="Call">
          <div className="arr">

            <div className='iconnn'>
              <AiFillFileImage
                onClick={openCamera}
                size={24}
                style={{ cursor: "pointer" }}
              />
            </div>

            <div className='iconnn'>
              <FaPlayCircle size={24} color="red" />
            </div>

            <div className='iconnn'>
              <MdLocationOn size={24} color="green" />
            </div>

          </div>

          <button className="pbtn" onClick={handlePost}>
            Post
          </button>
        </div>

        {/* CAMERA */}
        {showCamera && (
          <div style={{ position: "relative", marginTop: "10px" }}>
            <Webcam ref={webcamRef} screenshotFormat="image/jpeg" />

            {/* LIVE LOCATION */}
            {(loadingLocation || location) && (
              <div style={{
                position: "absolute",
                bottom: "10px",
                left: "10px",
                background: "rgba(0,0,0,0.6)",
                color: "white",
                padding: "6px 10px",
                borderRadius: "8px",
                fontSize: "12px"
              }}>
                {loadingLocation
                  ? "📍 Fetching location..."
                  : `📍 ${location?.address}`}
              </div>
            )}

            <button className="btn-btn" onClick={captureImage}>
              Capture
            </button>
            <button className="btn-btn" onClick={() => setShowCamera(false)}>
              Cancel
            </button>
          </div>
        )}

        {/* PREVIEW */}
        {image && (
          <div style={{ marginTop: "10px", position: "relative" }}>
            <img src={image} alt="preview" width="100%" />

            {location?.address && (
              <div style={{
                position: "absolute",
                bottom: "10px",
                left: "10px",
                background: "rgba(0,0,0,0.6)",
                color: "white",
                padding: "6px",
                borderRadius: "6px",
                fontSize: "12px"
              }}>
                📍 {location.address}
              </div>
            )}

            <button
              onClick={removeImage}
              style={{
                position: "absolute",
                top: "0px",
                right: "5px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "50%",
                cursor: "pointer"
              }}
            >
              ✖
            </button>
          </div>
        )}

      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <Post />

    </div>
  );
}

export default Stori;