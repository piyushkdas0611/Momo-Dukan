'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  HeartIcon, 
  StarIcon,
  UsersIcon,
  CheckCircleIcon,
  ClockIcon,
  FireIcon
} from '@heroicons/react/24/outline';

const AboutPage: React.FC = () => {
  const stats = [
    {
      icon: HeartIcon,
      number: '10,000+',
      label: 'Happy Customers',
      description: 'Satisfied customers served'
    },
    {
      icon: StarIcon,
      number: '4.9/5',
      label: 'Rating',
      description: 'Average customer rating'
    },
    {
      icon: ClockIcon,
      number: '15+',
      label: 'Years',
      description: 'Of culinary excellence'
    },
    {
      icon: FireIcon,
      number: '50+',
      label: 'Varieties',
      description: 'Different momo types'
    }
  ];

  const features = [
    {
      icon: CheckCircleIcon,
      title: 'Authentic Recipes',
      description: 'Traditional Nepalese recipes passed down through generations'
    },
    {
      icon: HeartIcon,
      title: 'Fresh Ingredients',
      description: 'Daily fresh ingredients sourced from local markets'
    },
    {
      icon: UsersIcon,
      title: 'Expert Chefs',
      description: 'Skilled chefs with years of experience in Nepalese cuisine'
    },
    {
      icon: StarIcon,
      title: 'Quality Assured',
      description: 'Consistent quality and taste in every single momo'
    }
  ];

  const teamMembers = [
    {
      name: 'Rajesh Gurung',
      role: 'Head Chef',
      image: '/images/momo.png',
      description: 'Master chef with 20+ years of experience in traditional Nepalese cuisine'
    },
    {
      name: 'Priya Sharma',
      role: 'Restaurant Manager',
      image: '/images/momo.png',
      description: 'Ensuring exceptional customer service and dining experience'
    },
    {
      name: 'Amit Thapa',
      role: 'Sous Chef',
      image: '/images/momo.png',
      description: 'Specialist in momo preparation and innovative flavor combinations'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-gradient">Momo Dukan</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Where tradition meets taste. We bring you the authentic flavors of Nepal 
              through our handcrafted momos, made with love and served with pride.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2008, Momo Dukan began as a small family restaurant with a simple mission: 
                  to share the authentic taste of Nepalese momos with the world. What started as a humble 
                  kitchen has grown into a beloved destination for food enthusiasts.
                </p>
                <p>
                  Our founder, inspired by his grandmother's traditional recipes, decided to bring the 
                  authentic flavors of the Himalayas to urban food lovers. Every momo is handcrafted 
                  using traditional techniques and the finest ingredients.
                </p>
                <p>
                  Today, we continue to honor our heritage while innovating new flavors and combinations 
                  that delight our customers. Our commitment to quality and authenticity remains unchanged.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative"
            >
              <div className="card overflow-hidden shadow-xl">
                <div className="relative h-96">
                  <Image
                    src="/images/momo-bg.jpg"
                    alt="Our Restaurant"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-gray-600">
              Numbers that speak for our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="card p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-500">{stat.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600">
              What makes our momos special and our service exceptional
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="card p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600">
              The passionate people behind your favorite momos
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="card p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-24 h-24 relative mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="card p-8 md:p-12 shadow-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg leading-relaxed mb-6">
              To preserve and share the authentic flavors of Nepalese cuisine while creating 
              memorable dining experiences that bring people together. We believe food is not 
              just sustenance, but a bridge that connects cultures and creates lasting memories.
            </p>
            <div className="flex items-center justify-center">
              <HeartIcon className="h-8 w-8 mr-2" />
              <span className="text-lg font-semibold">Made with Love, Served with Pride</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;