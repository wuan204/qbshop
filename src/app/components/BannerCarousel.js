'use client';
import { useEffect, useState } from 'react';

const banners = [
    {
        image: 'https://images.prismic.io/buzzsprout/42b997c015e5b19e0fdbf6af37f21a6af055db1b_submit-podcast-spotify.png?auto=compress,format',
        title: 'Spotify',
    },
    {
        image: 'https://img.freepik.com/premium-vector/ai-artificial-intelligence-abstract-background_34645-1360.jpg?uid=R134153504&ga=GA1.1.1210091728.1750260335&semt=ais_hybrid&w=740',
        title: 'Chat GPT',
    },
    {
        image: 'https://logos-world.net/wp-content/uploads/2020/02/Canva-Logo.png',
        title: 'Canva Pro',
    },
    {
        image: 'https://img.freepik.com/premium-photo/tv-screen-that-says-tv-it_1308175-140459.jpg?w=740',
        title: 'Netflix 4K',
    },
];

export default function BannerCarousel() {
    const [index, setIndex] = useState(0);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => {
        setIndex((prev) => (prev - 1 + banners.length) % banners.length);
    };

    const nextSlide = () => {
        setIndex((prev) => (prev + 1) % banners.length);
    };

    return (
        <div
            className="relative rounded-lg overflow-hidden shadow-lg group"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
        >
            <img
                src={banners[index].image}
                alt={banners[index].title}
                className="w-full h-[400px] object-cover transition-all duration-700"
            />
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-lg font-semibold bg-black bg-opacity-50 px-4 py-1 rounded">
                {banners[index].title}
            </p>

            {/* Buttons chỉ hiện khi hover */}
            <button
                onClick={prevSlide}
                className={`absolute top-1/2 left-4 transform -translate-y-1/2 bg-white text-black rounded-full p-2 shadow transition-opacity duration-300 ${hovering ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                ⬅
            </button>
            <button
                onClick={nextSlide}
                className={`absolute top-1/2 right-4 transform -translate-y-1/2 bg-white text-black rounded-full p-2 shadow transition-opacity duration-300 ${hovering ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                ➡
            </button>

            {/* Dots */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {banners.map((_, i) => (
                    <div
                        key={i}
                        className={`w-3 h-3 rounded-full transition-all ${i === index ? 'bg-white scale-110' : 'bg-gray-400'
                            }`}
                    ></div>
                ))}
            </div>
        </div>
    );
}
