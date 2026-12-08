import { useEffect, useRef } from 'react';
import cover from '../../../../assets/poster.png';
import paVideoW from '../../../../assets/pa.webm';
import paVideoM from '../../../../assets/pa.mp4';
import { Link } from 'react-router-dom';
import Typewriter from "typewriter-effect";

const Banner = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = true;
        video.defaultMuted = true;

        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch((err) => {
                console.warn('Video autoplay was blocked:', err);
            });
        }
    }, []);

    return (
        <section className="relative isolate flex min-h-svh items-center overflow-hidden">

            {/* Background video */}
            <video
                ref={videoRef}
                className="absolute inset-0 -z-20 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={cover}
            >
                <source src={paVideoW} type="video/webm" />
                <source src={paVideoM} type="video/mp4" />
            </video>

            {/* Overlay for text contrast */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#3d405b]/60 via-[#3d405b]/30 to-[#3d405b]/10"></div>

            {/* Content */}
            <div className="hero mt-15 md:mt-30">
                <div className="hero-content text-center text-white">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-[1.2] mb-5">
                            Defending
                            <br />
                            <Typewriter
                                component="span"
                                className="inline-block text-[#fed9b7]"
                                options={{
                                    strings: [
                                        "Rights",
                                        "Justice",
                                        "People"
                                    ],
                                    autoStart: true,
                                    loop: true,
                                    delay: 75,
                                    deleteSpeed: 40,
                                    pauseFor: 1800,
                                    cursor: "_"
                                }}
                            />
                        </h1>
                        <h1 className="text-3xl md:text-4xl font-semibold">Dedicated to Justice. Committed to Excellence.</h1>
                        <p className="text-md md:text-xl py-6">
                            A full-service civil litigation law firm delivering personalized legal representation in plaintiff personal injury, professional malpractice, subrogation, and other civil matters, with the experience and dedication of attorneys committed to protecting your interests.
                        </p>
                        <Link to='/appointment'>
                            <a
                                className="btn border-none bg-[#fed9b7] px-8 text-base font-bold uppercase text-[#3d405b] hover:bg-[#f3c59a] sm:w-auto"
                            >
                                Set an Appointment
                            </a>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;