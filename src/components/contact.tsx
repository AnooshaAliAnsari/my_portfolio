
"use client";
import emailjs from "emailjs-com";
import React from "react";

export default function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_cn00r4j",      //  service ID
      "template_0iccec9",     //  template ID
      e.target,
      "_trDoZoFNPe5kxtby"       //  public key
    )
    .then(() => {
      alert("Message sent successfully!");
      e.target.reset();
    })
    .catch(() => {
      alert("Message not sent. Try again!");
    });
  };
  return (
    <div id="Contacts" >
      <section className="text-gray-600 body-font relative">
  <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
    <div className="lg:w-2/3 md:w-1/2 bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
      <iframe
        width="90%"
        height="100%"
        className="absolute inset-0"
        frameBorder={0}
        title="map"
        marginHeight={0}
        marginWidth={0}
        scrolling="no"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.8401179762527!2d67.14259327520276!3d24.937515977878988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb339fc309badd7%3A0xe01b71669c0bf555!2sChase%20Plus%20Safoora%20Branch!5e0!3m2!1sen!2s!4v1767795516412!5m2!1sen!2s"
        style={{ filter: " contrast(1.2) opacity(0.4)" }}
      />
     
    </div>
    <form onSubmit={sendEmail} className="lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0">

      <h2 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-slate-950">
        Contact
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="mb-4 bg-black text-white p-2 rounded"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="mb-4 bg-black text-white p-2 rounded"
      />

      <textarea
        name="message"
        placeholder="Your Message"
        required
        className="mb-4 bg-black text-white p-2 rounded h-32"
      />

      <button className="bg-black text-white py-2 rounded">
        Send Message
      </button>

    </form>
  
  </div>
</section>

      


</div>
  );
}
