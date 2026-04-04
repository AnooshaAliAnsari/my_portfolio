import Image from "next/image";
import React from "react"
import { FaHtml5 } from "react-icons/fa6";
import { PiFileCssFill } from "react-icons/pi";
import { SiTypescript } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { FaPython } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
export default function Skills() {
  return (
    <div  id="skills">
      
        <section className="text-gray-600 body-font">
  <div className="container px-5 py-24 mx-auto">
    <div className="flex flex-col text-center w-full mb-20">
      
      <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-slate-950">
        My Skills
      </h1>
    </div>
    <div className="flex flex-wrap -m-4">
      {/*skills*/}
      <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
              <FaHtml5 />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
              HTML
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
           {/*skills2*/}
            <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
           <PiFileCssFill />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
             CSS
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
     {/*SKILLS3*/}
     <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
          <SiTypescript />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
             TYPESCRIPT
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
           {/*SKILLS4*/}
           <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
          <RiTailwindCssFill />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
             TAILWIND CSS
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
           {/*SKILLS5*/}
            
           <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
          <TbBrandNextjs />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
             NEXT.JS
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
           {/*SKILL 6*/}
             
           <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
         <FaPython />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
            PYTHON
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
           {/*SKILL 7*/}
              
           <div className="p-4 md:w-1/3">
        <div className="flex rounded-lg h-full p-8 flex-col">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-gray-600 text-white flex-shrink-0">
       <FaLaptopCode />
            </div>
            <h2 className="text-gray-900 text-lg title-font font-medium">
         Prompt-Driven Application Development
            </h2>
          </div>
          <div className="flex-grow">
          <div className=" relative h-1 w-full bg-gray-300 rounded-xl"></div>
         
          </div>
        </div>
           </div>
    </div>
  </div>
</section>

   
    </div>
  );
}
