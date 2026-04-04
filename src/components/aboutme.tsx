import Image from "next/image";
import React from "react"

export default function About_Me() {
  return (
    <div id="about">
        <section className="text-gray-600 body-font">
  <div className="container px-5 py-24 mx-auto flex flex-wrap flex-col">
     <div className="flex flex-col text-center w-full">
      <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-slate-950">
        About Me
      </h1>
      
    </div>
    <Image 
           className="object-cover object-center rounded mx-auto w-[18rem] h-[20rem]"
           alt="hero"
          width={500}
          height={500}
           
           src={require('../../public/images/WhatsApp Image 2026-01-06 at 9.00.58 PM.jpeg')}
         />
    <div className="flex flex-col text-center w-full">
      
      <p className="mb-8 leading-relaxed text-black text-lg mt-8">
        
       I am Anoosha, a Master’s graduate with a strong background in Mathematics and Statistics. I have teaching experience in these subjects and have taught Basic Python onsite. Currently, I teach basic programming online and have worked on multiple projects during my learning journey. With two years of continuous learning in this field, I am passionate about developing strong analytical and programming skills in students.
      </p>
    </div>
  </div>
</section>

 
    </div>
  );
}
