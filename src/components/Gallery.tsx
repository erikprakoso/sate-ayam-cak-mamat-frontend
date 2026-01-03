import React from 'react';
import { motion } from 'framer-motion';

const images = [
    { src: '/images/hero-bg.png', title: 'Proses Pembakaran', desc: 'Arang batok kelapa panas' },
    { src: '/images/warung-atmosphere.png', title: 'Atmosphere', desc: 'Nyaman & modern' },
    { src: '/images/bumbu-kacang.png', title: 'Authentic Sauce', desc: 'Resep warisan 1998' },
    { src: '/images/sate-ayam.png', title: 'Plating', desc: 'Siap dinikmati' },
];

const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-black relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none z-10"></div>

            <div className="container mx-auto px-4 md:px-8 relative z-20">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2">Galeri</h2>
                        <p className="text-gray-400">Sneak peek dapur & suasana kami.</p>
                    </div>
                    <div className="w-full md:w-auto h-0.5 bg-white/20 flex-1 ml-8 hidden md:block"></div>
                </div>

                <div className="grid md:grid-cols-4 gap-4">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <h3 className="text-xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</h3>
                                <p className="text-sm text-orange-400 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{img.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
