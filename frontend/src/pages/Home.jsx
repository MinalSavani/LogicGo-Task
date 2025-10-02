import React from "react";
import Welcome from "../components/Welcome";
import videoBg from "../assets/video.mp4";

const Home = () => {
  return (
    <div className="relative w-full h-screen">
      {/* Video Background */}
      <video
        src={videoBg}
        autoPlay
        loop
        muted
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <Welcome />
      </div>
    </div>
  );
};

export default Home;
