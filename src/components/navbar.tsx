import Image from "next/image";
import Link from "next/link";
import React from "react"
import { MdDownloadForOffline } from 'react-icons/md';

export default function Navbar() {
  return (<div className="bg-white z-50 sticky top-0">
    <header className="text-stone-600 body-font ">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">

        <Link
          href="/"
          className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"
        >
          <Image
            src="/images/logo.png"
            alt="logo"
            width={100}
            height={100}
            className="w-16"
          />
          <span className="ml-3 text-2xl">Portfolio</span>
        </Link>

        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-lg justify-center">
          <Link href="/" className="mr-5 hover:text-black-600">HOME</Link>
          <Link href="#about" className="mr-5 hover:text-black">ABOUT</Link>
          <Link href="#skills" className="mr-5 hover:text-black">SKILLS</Link>
          <Link href="#Project" className="mr-5 hover:text-black">PROJECTS</Link>
          <Link href="#Contacts" className="mr-5 hover:text-black">CONTACT</Link>
        </nav> 
         <a href="/images/cv.png" download>
        <button className="inline-flex items-center bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">
           
 Download CV
      <MdDownloadForOffline className="ml-3" />
    </button>
                </a>
      </div>
    </header></div>
  );
}
