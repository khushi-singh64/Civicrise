import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import "./CameraUpload.css";

const CameraUpload = ({ onCapture }) => {
  const webcamRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);
  const [image, setImage] = useState(null);

  const openCamera = () => {
    setShowCamera(true);
  };

  const captureImage = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImage(imageSrc);
    setShowCamera(false);

    // send image to parent (post component)
    if (onCapture) onCapture(imageSrc);
  };

  const removeImage = () => {
    setImage(null);
    if (onCapture) onCapture(null);
  };

  return (
    <div className="camera-container">
      {/* YOUR BUTTON */}
      <button className="camera-btn" onClick={openCamera}>
        📷 Upload Image
      </button>

      {/* CAMERA */}
      {showCamera && (
        <div className="camera-box">
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="webcam"
          />
          <div className="camera-actions">
            <button onClick={captureImage}>Capture</button>
            <button onClick={() => setShowCamera(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* PREVIEW */}
      {image && (
        <div className="preview-box">
          <img src={image} alt="preview" />
          <button className="remove-btn" onClick={removeImage}>
            ❌ Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default CameraUpload;