import React, { useEffect, useState } from "react";

export default function About() {  
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setAnimate(true);
            setTimeout(() => setAnimate(false), 500);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div id="about"
          className="relative w-full flex flex-col items-center pt-24 px-10">

            <div className="absolute inset-0  top-3 -left-24 -rotate-[6deg] transform bg-[url('res/dot.svg')] bg-repeat bg-[length:20px_20px] opacity-40 -z-10" 
                style={{ width: "150%", height: "60%" }} />

            <h1 className="font-bold text-4xl relative"> About
                <span className="relative inline-block ml-2"> Me
                    <span className={`h-1 border-t-4 border-white-100 rounded-xl mt-1 top-full transition-all duration-500 ${animate ? 'w-0 absolute right-0' : 'w-full absolute left-0'}`}></span>
                </span>
            </h1>

            <div className="flex flox-row w-screen lg:pl-[28%] px-10 text-justify">
                <div className="mt-8 flex flex-col w-full md:w-3/4 items-left relative">
                    <div className="relative z-10">
                        <p className="mb-6">
                        Hi, I am Tom Charpentier.
                        <br/><br/>
                        I am a computer science student currently pursuing my first year of a Master's degree at the <em>Poitiers University</em>. 
                        I'm passionate about computer science and enjoy exploring new technologies, experimenting with ideas, and building things of my own.
                        <br/><br/>
                        Outside of programming, I enjoy playing the piano and guitar, as well as listening to a wide variety of music.
                        Occasionally i also have fun developping video games inspired by random ideas that pop into my head while daydreaming.
                        I love cooking too, especially experimenting with new recipes and flavors.
                        <br/><br/>
                        I'm also a big movie enthusiast. Some of my favorite films include La La Land, Porco Rosso, and Mars Express. 
                        Like many computer science students, I spend quite a bit of time gaming with friends, 
                        particularly when it comes to sandbox games that let me unleash my creativity.
                        <br/><br/>
                        I'm generally a patient person, naturally curious, and always eager to learn something new. 
                        I consider myself creative and resourceful, and I enjoy finding my own ways to tackle problems.
                        </p>
                    </div>
                    <img 
                        src="icons/computer.svg"
                        className={`stroke-slate-300 w-16 absolute -right-20 top-20 transition-all duration-[1000ms] z-0 rotate-12 hover:-rotate-[360deg]`}/>
                    <img 
                        src="icons/keyboard.svg"
                        className={`stroke-slate-300 w-16 absolute -right-20 top-40 transition-all duration-[1000ms] z-0 rotate-12 hover:-rotate-12`}/>

                    <div className="relative z-10">
                        <p className="mb-2 relative">
                        My diverse interests and passion for creativity keep me curious and open-minded. 
                        I'm always excited to explore new ideas and take on new challenges, both in tech and beyond.
                        </p>
                    </div>

                    <img 
                        src="icons/gaming.svg"
                        className={`stroke-slate-300 w-16 absolute -rotate-12 -left-20 transition-all duration-[500ms] z-10 hover:-bottom-16 ${animate ? '-bottom-16' : '-bottom-20'}`}/>
                    <img 
                        src="icons/piano.svg"
                        className={`stroke-slate-300 w-16 absolute -rotate-6 -left-40 transition-all duration-[1000ms] z-10 hover:-bottom-16 ${animate ? '-bottom-16' : '-bottom-24'}`}/>
                    <img 
                        src="icons/cooking.svg"
                        className={`stroke-slate-300 w-16 absolute rotate-6 -left-60 transition-all duration-[1000ms] z-10 hover:-bottom-16 ${animate ? '-bottom-16' : '-bottom-24'}`}/>
                    <img 
                        src="icons/pen.svg"
                        className={`stroke-slate-300 w-16 absolute rotate-12 -left-80 transition-all duration-[500ms] z-10 hover:-bottom-16 hover:-rotate-[360deg] ${animate ? '-bottom-16' : '-bottom-20'}`}/>   
                </div> 
            </div>
            
        </div>
    );
}