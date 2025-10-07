import { Linkedin } from "lucide";
import { FacebookIcon, LinkedinIcon, Twitter } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#001931]">
      <div className="max-w-[1730px] mx-auto justify-between flex border-b-1 border-gray-600 pt-9 pb-3">
        <div className="flex items-center gap-2">
          <img className="h-[40px]" src="/src/assets/logo.png" alt="" />
          <h1 className="text-[20px] font-bold">HERO.IO</h1>
        </div>
        <div className="justify-center">
          <h1 className="text-[20px]">Social Links</h1>
          <div className="flex gap-2">
            <FacebookIcon />
            <Twitter />
            <LinkedinIcon />
          </div>
        </div>
      </div>

      <div className="max-w-[1730px] mx-auto text-center py-[30px]">
        <p>Copyright © 2025 - All right reserved</p>
      </div>
    </div>
  );
};

export default Footer;
