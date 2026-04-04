import Image from "next/image";
import Link from "next/link";
import React from "react"

export default function Footer() {
  return (
    <div>
        <footer className="text-gray-600 body-font mt-32 bg-slate-200">
  <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
    <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
      <Image
                src="/images/logo.png"
                alt="logo"
                width={100}
                height={100}
                className="w-11"
              />
      <span className="ml-3 text-xl">portfolio</span>
    </a>
        <p className="text-sm text-black sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
     anooshaa551@gmail.com
     
    </p>
   
  </div>
</footer>

    </div>
  );
}
