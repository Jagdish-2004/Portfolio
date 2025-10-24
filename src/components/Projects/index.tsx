'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    title: 'Medical Chatbot',
    description:
      'A medical chatbot built using NLP to answer patient queries, integrated with Flask for real-time response.',
    image: '/chat_bot.jpeg',
    tech: ['LangChain', 'Transformers', 'Flask', 'TensorFlow'],
    githubUrl: 'https://github.com/yourusername/medical-chatbot',
    liveUrl: 'https://medical-chatbot-demo.vercel.app',
  },
  {
    title: 'Stock Price Prediction',
    description:
      'A stacked LSTM model predicting future stock prices using TensorFlow and real-time data visualization.',
    image: '/stock.jpg',
    tech: ['TensorFlow', 'Keras', 'Matplotlib'],
    githubUrl: 'https://github.com/yourusername/stock-lstm',
    liveUrl: 'https://stockpredict-demo.vercel.app',
  },
  {
    title: 'Portfolio Website',
    description:
      'Personal portfolio built with Next.js and Tailwind, featuring animations, projects, and contact form.',
    image: '/portfolio__.jpg',
    tech: ['Next.js', 'React', 'Tailwind', 'Framer Motion'],
    githubUrl: 'https://github.com/yourusername/portfolio',
    liveUrl: 'https://yourportfolio.vercel.app',
  },
  {
    title: 'E-commerce App',
    description:
      'Full-stack e-commerce site with authentication, product filtering, and Stripe integration.',
    image: '/e-commerce.jpeg',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubUrl: 'https://github.com/yourusername/ecommerce',
    liveUrl: 'https://shopdemo.vercel.app',
  },
  {
    title: 'Movie Recommendation System',
    description:
      'Movie recommender using collaborative filtering and cosine similarity to suggest personalized movies.',
    image: '/movie_recom.jpeg',
    tech: ['Python', 'Pandas', 'Flask', 'Scikit-Learn'],
    githubUrl: 'https://github.com/yourusername/movie-recommendation',
    liveUrl: 'https://movie-recommend-demo.vercel.app',
  },
  {
    title: 'Weather Forecast App',
    description:
      'Displays live weather data using OpenWeather API with React and chart visualization.',
    image: '/forecasting.jpg',
    tech: ['React', 'API', 'Tailwind', 'Chart.js'],
    githubUrl: 'https://github.com/yourusername/weather-forecast',
    liveUrl: 'https://weatherdemo.vercel.app',
  },
  {
    title: 'AI Image Classifier',
    description:
      'Image classifier using CNN architecture trained on image datasets to identify objects in real-time.',
    image: '/ai.jpeg',
    tech: ['CNN', 'TensorFlow', 'OpenCV'],
    githubUrl: 'https://github.com/yourusername/ai-image-classifier',
    liveUrl: 'https://ai-classifier-demo.vercel.app',
  },
  {
    title: 'Spam Email Detector',
    description:
      'Spam classification web app using NLP and TF-IDF vectorization deployed with Streamlit.',
    image: '/spam.jpeg',
    tech: ['Python', 'NLP', 'Scikit-Learn', 'Streamlit'],
    githubUrl: 'https://github.com/yourusername/spam-detector',
    liveUrl: 'https://spam-detector-demo.vercel.app',
  },
];

const ProjectSection: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setMounted(true);
    const html = document.documentElement;
    setDarkMode(html.classList.contains('dark'));
    const observer = new MutationObserver(() =>
      setDarkMode(html.classList.contains('dark'))
    );
    observer.observe(html, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  if (!mounted) return null;

  const visibleProjects = showAll ? projects : projects.slice(0, 2);

  return (
    <section
      className="py-16 px-6 transition-all duration-500"
      style={{
        backgroundColor: darkMode ? '#1b1b1b' : '#f5f5f5',
      }}
    >
      <h2
        className="text-4xl font-bold mb-12 text-center"
        style={{ color: darkMode ? '#ffdb4d' : '#000000' }}
      >
        My Projects
      </h2>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-10 justify-center transition-all duration-700">
        {visibleProjects.map((project, index) => (
          <div
            key={index}
            className="bg-[#121212] text-white rounded-2xl overflow-hidden shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            style={{ border: '1px solid #ff6b00' }}
          >
            {/* Project Image */}
            <div className="relative h-48 w-full">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Project Details */}
            <div className="p-6 flex flex-col justify-between h-[320px]">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-orange-400">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 leading-snug mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-orange-600/20 border border-orange-500 text-orange-300 text-xs px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-auto">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded transition-all transform hover:bg-orange-500 hover:scale-105"
                >
                  Code
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded transition-all transform hover:bg-orange-500 hover:scale-105"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-6 py-2 border border-orange-500 text-white rounded-lg bg-orange-600 hover:bg-orange-500 hover:scale-105 transition-all"
        >
          {showAll ? 'View Less' : 'View More Projects'}
        </button>
      </div>
    </section>
  );
};

export default ProjectSection;
