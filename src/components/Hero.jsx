
import React, { useState } from "react";
import myImg from "../assets/image.png"; // Ensure correct path to image

const Hero = () => {
  const [showContent, setShowContent] = useState(false);

  const handleToggleContent = () => {
    setShowContent(!showContent);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-around p-6 bg-gray-50">
      {/* Image Section */}
      <div className=" h-auto flex justify-center items-center  ">
        <img
          src={myImg}
          alt="Developer portrait"
          className=" w-64 h-400 rounded-2xl shadow-lg object-cover "
        />
      </div>

      {/* Text Section */}
      <div className="flex flex-col w-full md:w-1/2 px-4">
        <div className="max-w-xl flex flex-col gap-6">
          <h1 className="text-3xl md:text-4xl font-bold text-orange-700">
            Hi, I’m Karthiyayini — Frontend Developer
          </h1>

          <p className="text-black text-base md:text-lg leading-relaxed">
  {showContent
    ? `I'm a passionate front-end developer with strong foundational skills in HTML, CSS, JavaScript, and React.

During my academic journey and self-learning, I've built several responsive websites and mini-projects, focusing on clean UI/UX and performance. I'm comfortable working with tools like Git, GitHub, and VS Code.


My goal is to build meaningful web applications that make a positive impact on users.`
    : `I'm a passionate front-end developer with strong foundational skills in HTML, CSS, JavaScript, and React. I enjoy turning ideas into interactive, user-friendly web interfaces.`}
</p>


<button
  onClick={handleToggleContent}
  className="self-start bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition duration-200"
>
  {showContent ? "View Less" : "View More"}
</button>

        </div>
      </div>
    </div>
  );
};

export default Hero;