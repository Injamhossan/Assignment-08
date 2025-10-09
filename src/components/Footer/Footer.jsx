import { FacebookIcon, LinkedinIcon, Twitter } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#001931]">
      <footer className="footer sm:footer-horizontal bg-[#001931] text-base-content p-10 max-w-[1730px] mx-auto mt-5">
        <aside>
          <div className="flex items-center gap-2">
            <img className="h-[40px]" src="/logo.png" alt="" />
            <h1 className="text-[20px] font-bold">APEX APPS</h1>
          </div>

          <p>
            At APEX APPS, we craft innovative apps designed <br /> to make
            everyday life simpler, smarter, and more exciting. Our goal is to{" "}
            <br />
            turn your ideas into digital experiences that truly make an impact.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
        <div className="justify-center">
          <h1 className="text-[20px]">Social Links</h1>
          <div className="flex gap-2">
            <FacebookIcon />
            <Twitter />
            <LinkedinIcon />
          </div>
        </div>
      </footer>
      <div className="bg-[#001931]">
        <div className="max-w-[1730px] mx-auto text-center py-[30px] border-t-1 border-gray-600">
          <p>Copyright © 2025 - All right reserved</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
