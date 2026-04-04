import Image from "next/image";
import Link from "next/link";
import React from "react"

export default function Projects() {
  return (
    <div id="Project">
    <section className="text-gray-600 body-font">
  <div className="container px-5 py-24 mx-auto">
    <div className="flex flex-col text-center w-full mb-20">
      <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-slate-950">
   My Projects
      </h1>
      
    </div>
    <div className="flex flex-wrap -m-8">

      {/* projects */}
      <div className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer">
        <div className="flex relative">
          <Image
            alt="gallery"
            className="absolute inset-0 w-full h-full object-cover object-center"
            src={require("../../public/images/project1.png")}
          />
          <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
            <h2 className="tracking-widest text-sm title-font font-medium text-indigo-500 mb-1">
            AI humoniod book
            </h2>
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
             BOOK 
            </h1>
            <p className="leading-relaxed line-clamp-2">
              This chapter explains the fundamental principles of Physical AI in humanoid robotics, highlighting the roles of sensing, perception, and action.
               It also emphasizes human–robot interaction, motion control, and the integration of all these elements through a basic humanoid project.
            </p>
            <Link href={"https://humanoid-ai-robotics-book-one.vercel.app/"}>
             <p className="leading-relaxed  text-indigo-500 text-lg hover:underline">
             View Project ...
            </p>
            </Link>
          </div>
        </div>
      </div>
      
      
      
      
    </div>
  </div>
</section>

    </div>
  );
}
