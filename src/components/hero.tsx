'use client'
import Image from "next/image";
import React from "react"
import Link from "next/link";
import Typewriter from 'typewriter-effect';
export default function Hero() {
  return (
    <div id="Contact">
        <section className="text-gray-600 body-font bg-fixed bg-cover bg-center custom-image mb-9">
  <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
      <Image
        className="object-cover object-center rounded mx-auto w-[18rem] h-[20rem]"
        alt="hero"
       width={500}
       height={500}
        
        src={require('../../public/images/WhatsApp Image 2026-01-06 at 9.00.58 PM.jpeg')}
      />
    </div>
    <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
      <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-slate-950">
      I AM ANOOSHA ALI ANSARI</h1>
       <div className="text-zinc-950">
      <Typewriter
  options={{
    strings: ['“Frontend Web Developerwith expertise in Next.js, TypeScript, and AI-assisted development workflows.”'],
    autoStart: true,
    loop: true,
  }}
/></div>
      <br />
      <div className="w-[100px] h-[3px] bg-gray-700"></div>
      <p className="mb-8 leading-relaxed text-black text-lg">
       I am a frontend web developer and educator with a Master’s in Mathematics. I specialize in HTML5, Tailwind CSS, TypeScript, and Next.js, building clean, responsive, and user-friendly interfaces. I also use AI tools like Claude, Gemini, and Speckit Plus to streamline workflows and create high-quality content. I enjoy simplifying complex concepts and bridging education, web development, and AI.
      </p>
      <div className="flex justify-center">
        <Link href={"#Contacts"}>
        <button className="inline-flex text-white bg-black border-0 py-2 px-6 focus:outline-none hover:bg-gray-600 rounded text-lg">
          Contact
        </button>
       </Link>
      </div>
    </div>
  </div>
</section>

    </div>
  );
}
