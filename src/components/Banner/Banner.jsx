import React from "react";

const Banner = () => {
  return (
    <div className="max-w-[1730px] mx-auto pt-[80px] flex flex-col items-center text-center">
      <div>
        <h1 className="text-[#001931] text-[72px] font-bold leading-tight">
          We Build <br />
          <span className="bg-gradient-to-b from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </h1>

        <p className="text-[#627382] max-w-[900px] mx-auto mt-4">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <a
            href="https://play.google.com/store/apps"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-[#001931] border border-[#d2d2d2] rounded-[8px] px-[24px] py-[12px] shadow-2xl hover:shadow-3xl transition"
          >
            <img
              src="/src/assets/google-play.png"
              alt="Google Play"
              className="mr-[5px] w-[24px] h-[24px]"
            />
            Google Play
          </a>

          <a
            href="https://apps.apple.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-[#001931] border border-[#d2d2d2] rounded-[8px] px-[24px] py-[12px] shadow-2xl hover:shadow-3xl transition"
          >
            <img
              src="/src/assets/app-store.png"
              alt="App Store"
              className="mr-[5px] w-[24px] h-[24px]"
            />
            App Store
          </a>
        </div>
      </div>

      <div className="mt-[40px]">
        <img src="/src/assets/hero.png" alt="Hero" className="mx-auto" />
      </div>
    </div>
  );
};

export default Banner;
