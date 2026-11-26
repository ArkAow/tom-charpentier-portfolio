import React, { useState, useRef, useEffect } from "react";

export default function LIASCompanyCard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [delayedExpanded, setDelayedExpanded] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const buttonRef = useRef(null);

  const handleToggleExpand = () => {
    if (isButtonDisabled) return;
    setIsButtonDisabled(true);
    setIsExpanded((prev) => {
      const newExpandedState = !prev;
      if (newExpandedState) {
        setTimeout(() => setDelayedExpanded(true), 300);
      } else {
        setDelayedExpanded(false);
      }
      return newExpandedState;
    });
    setTimeout(() => setIsButtonDisabled(false), 300);
  };

  const handleClickOutside = (event) => {
    if (buttonRef.current && !buttonRef.current.contains(event.target)) {
      setIsExpanded(false);
      setDelayedExpanded(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Laboratoire ISAE-ENSMA LIAS */}
      <button
        ref={buttonRef}
        className={`min-w-40 w-1/2 group relative h-24 rounded-lg border-2 border-primary bg-tertiary
          overflow-hidden transition-grow duration-300 hover:border-[rgba(249,249,249,0.7)]
          ${isExpanded ? "grow sm:h-60 bg-white" : ""}`}
        onClick={handleToggleExpand}
        disabled={isButtonDisabled}>
        <img
          className="absolute left-9 sm:left-11 top-1/2 -translate-y-1/2 w-16 h-16 z-10 object-contain ease-in-out"
          src="logos/lias.png"
          alt="logo"/>

        <img
          className={`absolute inset-0 w-full h-full opacity-0 transition-opacity duration-500 ease-in-out z-0 object-cover
            ${!isExpanded ? "group-hover:opacity-100" : ""}`}
          src="res/ensma_batiment.jpg"
          alt="background"/>

        <div
          className={`absolute opacity-0 z-10 left-36 top-1/2 transform -translate-y-1/2 text-black text-sm font-medium mx-5
            ${delayedExpanded ? "duration-500 sm:opacity-100" : "duration-0 absolute opacity-0"}`}>
          <p className="text-justify w-[85%]">
            At the end of my third year of engineering studies, I completed an
            internship at the LIAS laboratory of ISAE-ENSMA.

            The Laboratory of Computer Science and Automation for Systems
            (LIAS) is a research laboratory affiliated with the University of
            Poitiers and ISAE-ENSMA.

            During this internship, I worked on AI-related topics, focusing
            on benchmarking speech-to-text models for automated meeting
            minutes generation tools. My task was to define evaluation
            criteria, design a benchmarking protocol, and develop a program
            to evaluate the models.
            <br/>
            This experience helped me strengthen my project management
            skills, develop my ability to work independently, and improve
            my attention to data quality, reliability, and the overall
            quality of deliverables.
          </p>
          <a
            href="https://www.lias-lab.fr/"
            className="underline">
            www.lias-lab.fr
          </a>
        </div>
        <div
          className={`absolute opacity-0 z-10 left-36 top-1/2 transform -translate-y-1/2 text-white text-sm font-medium
            ${delayedExpanded ? "duration-500 opacity-100 sm:opacity-0" : "duration-0"}`}>
          <p className="w-full justify-center items-center pr-5">
            ISAE-ENSMA's LIAS laboratory (France)
          </p>
        </div>
      </button>
    </>
  );
}
