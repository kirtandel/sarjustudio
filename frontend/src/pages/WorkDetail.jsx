import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { projects, categories } from "../data/mock";

const workDetails = {
  "Pre-Wedding": {
    title: "Pre-Wedding Films",
    subtitle: "Romantic Indian Pre-Wedding Photography",
    description: "Capturing beautiful moments before the big day. Traditional and contemporary Indian pre-wedding shoots with romantic couple portraits, candid moments, and cultural celebrations.",
    color: "#FF2D95",
    images: []
  },
  "Graphic Design": {
    title: "Graphic Design",
    subtitle: "Creative Visual Design Solutions",
    description: "Professional graphic design including posters, banners, advertisements, logos, and brand identity materials for Indian businesses and events.",
    color: "#FF6B1A",
    images: []
  },
  "Events": {
    title: "Event Shoots",
    subtitle: "Memorable Event Photography",
    description: "Capturing special moments from birthdays, car deliveries, festivals, house warming ceremonies, and other celebrations across India.",
    color: "#10B981",
    images: []
  },
  "Website Design": {
    title: "Website Design",
    subtitle: "Modern Web Design Solutions",
    description: "Beautiful and functional website designs for cafes, hotels, shops, gyms, and other businesses with Indian aesthetics and modern UI/UX.",
    color: "#06B6D4",
    images: []
  },
  "Drone Service": {
    title: "Drone Services",
    subtitle: "Aerial Photography & Videography",
    description: "Stunning aerial shots using certified drone services for real estate, events, landscapes, and industrial projects across India.",
    color: "#8B5CF6",
    images: []
  },
  "Product Shoot": {
    title: "Product Shoots",
    subtitle: "Professional Product Photography",
    description: "High-quality product photography for cosmetics, food, dishes, accessories, equipment, and various products with studio lighting and creative setups.",
    color: "#EF4444",
    images: []
  },
  "Commercial": {
    title: "Commercial Shoots",
    subtitle: "Commercial Photography & Videography",
    description: "Professional commercial photography for cafe interiors, houses, offices, interior design projects, and business spaces across India.",
    color: "#F59E0B",
    images: []
  },
  "Branding": {
    title: "AI Services",
    subtitle: "AI-Powered Creative Solutions",
    description: "Cutting-edge AI-generated images, AI-enhanced designs, and artificial intelligence services for modern creative projects.",
    color: "#7C3AED",
    images: []
  },
};

export default function WorkDetail() {
  const { category } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [aiImages, setAiImages] = useState([]);
  const [aiVideos, setAiVideos] = useState([]);
  const [viewMode, setViewMode] = useState('images'); // 'images' or 'videos'
  
  const workDetail = workDetails[category];

  const apiEndpoints = {
    "Branding": "aiimg.json",
    "Commercial": "commercialimg.json", 
    "Drone Service": "droneimg.json",
    "Events": "eventsimg.json",
    "Graphic Design": "graphicsimg.json",
    "Pre-Wedding": "preweddingimg.json",
    "Product Shoot": "productsimg.json",
    "Website Design": "websiteimg.json"
  };

  const videoEndpoints = {
    "Commercial": "commercialvideo.json"
  };

  useEffect(() => {
    // Fetch images
    if (apiEndpoints[category]) {
      fetch(`https://res.cloudinary.com/dmw97yicm/image/list/${apiEndpoints[category]}`)
        .then(response => response.json())
        .then(data => {
          const images = data.resources.map(img => 
            `https://res.cloudinary.com/dmw97yicm/image/upload/q_auto,f_auto/${img.public_id}.${img.format}`
          );
          setAiImages(images);
        })
        .catch(error => console.error(`Error fetching ${category} images:`, error));
    }

    // Fetch videos for commercial category
    if (videoEndpoints[category]) {
      fetch(`https://res.cloudinary.com/dmw97yicm/video/list/${videoEndpoints[category]}`)
        .then(response => response.json())
        .then(data => {
          const videos = data.resources.map(vid => 
            `https://res.cloudinary.com/dmw97yicm/video/upload/q_auto,f_auto/${vid.public_id}.${vid.format}`
          );
          setAiVideos(videos);
        })
        .catch(error => console.error(`Error fetching ${category} videos:`, error));
    }
  }, [category]);

    
  if (!workDetail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Work not found</h1>
          <Link to="/work" className="btn-neon">Back to Work</Link>
        </div>
      </div>
    );
  }

  return (
    <main className=" min-h-screen bg-[#0B0E22]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 radial-glow" />
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-10 pt-20">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-grotesk text-white/60 hover:text-[#FF2D95] transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Back to Work
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-none">
              {workDetail.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="max--[1400px] mx-auto px-5 md:px-10 mt-10">
        {/* Toggle Buttons - Only show for Commercial category */}
        {category === "Commercial" && (
          <div className="flex justify-center mb-0">
            <div className="inline-flex rounded-lg border border-white/20 bg-black/40 backdrop-blur-sm p-1">
              <button
                onClick={() => setViewMode('images')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  viewMode === 'images'
                    ? 'bg-[#FF2D95] text-white shadow-lg shadow-[#FF2D95]/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                Images
              </button>
              <button
                onClick={() => setViewMode('videos')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  viewMode === 'videos'
                    ? 'bg-[#FF2D95] text-white shadow-lg shadow-[#FF2D95]/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                Videos
              </button>
            </div>
          </div>
        )}

        {/* Gallery Masonry */}
        <div className="columns-1 max-[643px]:columns-2 sm:columns-2 lg:columns-3 xl:columns-6 space-y-2">
          {category === "Commercial" ? (
            // Commercial category - show images or videos based on viewMode
            (viewMode === 'images' ? aiImages : aiVideos).map((media, index) => (
              <motion.div
                key={viewMode === 'images' ? `img-${index}` : `vid-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden break-inside-avoid"
              >
                {viewMode === 'images' ? (
                  // Render image
                  <img
                    src={media}
                    alt={`${workDetail.title} ${index + 1}`}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    onContextMenu={(e) => e.preventDefault()}
                    draggable="false"
                  />
                ) : (
                  // Render video
                  <video
                    key={`video-${index}`}
                    src={media}
                    alt={`${workDetail.title} video ${index + 1}`}
                    className="w-full h-full object-contain cursor-pointer rounded-xl"
                    style={{ 
                      border: 'none',
                      outline: 'none'
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    controls
                    muted={false}
                    playsInline
                    preload="metadata"
                    onPlay={(e) => {
                      // Pause all other videos when this one starts playing
                      const videos = document.querySelectorAll('video');
                      videos.forEach(video => {
                        if (video !== e.target && !video.paused) {
                          video.pause();
                        }
                      });
                    }}
                  />
                )}
              </motion.div>
            ))
          ) : (
            // Other categories - show only images
            (apiEndpoints[category] ? aiImages : workDetail.images).map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden break-inside-avoid"
              >
                <div className="relative w-full">
                  {!loadedImages.has(image) && (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0B0E22] to-[#1a1f3a] animate-pulse flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-white/20 rounded-lg border-t-transparent animate-spin"></div>
                    </div>
                  )}
                  <img
                    src={image}
                    alt={`${workDetail.title} ${index + 1}`}
                    className={`w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500 ${
                      loadedImages.has(image) ? 'opacity-100' : 'opacity-0'
                    }`}
                    loading="lazy"
                    onLoad={() => setLoadedImages(prev => new Set(prev).add(image))}
                    onContextMenu={(e) => e.preventDefault()}
                    draggable="false"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

          </main>
  );
}
