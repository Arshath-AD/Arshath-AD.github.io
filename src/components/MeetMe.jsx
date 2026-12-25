import React, { useState } from 'react';
import { motion } from 'framer-motion';

const VIDEO_ID = '2dMQ3IroD2w';
const THUMB_PRIMARY = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`;
const THUMB_FALLBACK = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;

const PlayIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 4l15 8-15 8V4z" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

const ArrowAccent = () => (
    <svg className="mm-arrow" width="64" height="36" viewBox="0 0 64 36" fill="none" aria-hidden="true">
        <path
            d="M4 26 Q28 4 58 18 M58 18 L48 11 M58 18 L49 26"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const MeetMe = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [thumbSrc, setThumbSrc] = useState(THUMB_PRIMARY);

    return (
        <section id="meet-me" className="section meet-me" aria-label="Meet me introduction video">
            <h2 className="section-title">Meet Me</h2>

            <div className="container">
                <motion.div
                    className="mm-stage"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.7 }}
                >
                    {/* Left: Personal Intro Copy */}
                    <div className="mm-copy">
                        <span className="mm-eyebrow">Video Intro</span>
                        <h3 className="mm-heading">Get to know me.</h3>
                        <p className="mm-text">
                            A quick introduction to who I am, what I do, and what drives me — straight from me rather than a wall of text.
                        </p>
                        <div className="mm-prompt" aria-hidden="true">
                            <span>Hit play to watch</span>
                            <ArrowAccent />
                        </div>
                    </div>

                    {/* Right: Layered Video Frame (Facade until user clicks Play) */}
                    <div className="mm-frame-wrap">
                        <div className="mm-frame-backing" aria-hidden="true" />
                        <div className="mm-player-frame">
                            {isPlaying ? (
                                <iframe
                                    className="mm-iframe"
                                    src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                                    title="Arshath Ahamed – Personal Introduction"
                                    loading="lazy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                />
                            ) : (
                                <button
                                    type="button"
                                    className="mm-facade"
                                    onClick={() => setIsPlaying(true)}
                                    aria-label="Play personal introduction video: Get to know me"
                                >
                                    <img
                                        src={thumbSrc}
                                        alt="Arshath Ahamed personal introduction video thumbnail"
                                        loading="lazy"
                                        width="1280"
                                        height="720"
                                        className="mm-thumb"
                                        onError={() => {
                                            if (thumbSrc !== THUMB_FALLBACK) setThumbSrc(THUMB_FALLBACK);
                                        }}
                                    />
                                    <span className="mm-scrim" aria-hidden="true" />
                                    <span className="mm-play-btn" aria-hidden="true">
                                        <PlayIcon />
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default MeetMe;
