import { features } from 'process';
import React from 'react';

const Services = () => {
  const services = [
  {
    id: 1,
    title: 'Brand Auditing',
    description: 'A comprehensive analysis of your current brand identity, positioning, and perception in the market.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
      </svg>
    ),
    features: [
      'Brand identity assessment',
      'Competitor analysis',
      'Market positioning evaluation',
      'Customer perception research',
      'Detailed audit report with recommendations'
    ]
  },
  {
    id: 2,
    title: 'Brand Collaboration',
    description: 'Strategic partnerships with other brands to expand reach, share resources, and create unique value propositions.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
    ),
    features: [
      'Partnership opportunity identification',
      'Collaborative campaign development',
      'Co-branding strategy',
      'Cross-promotion planning',
      'ROI measurement for collaborations'
    ]
  },
  {
    id: 3,
    title: "Brand Strategy",
    description: 'Development of a comprehensive plan to achieve specific brand goals and create a strong, enduring presence in the market.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
      </svg>
    ),
    features: [
      'Market and audience analysis',
      'Brand positioning strategy',
      'Competitive differentiation',
      'Brand architecture planning',
      'Implementation roadmap'
    ]
  },
  {
    id: 4,
    title: 'Brand Messaging',
    description: 'Crafting consistent, compelling brand messages that resonate with your audience across all communication channels.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    ),
    features: [
      'Core message development',
      'Tone of voice definition',
      'Audience segmentation alignment',
      'Messaging framework creation',
      'Platform-specific message guidelines'
    ]
  },
  {
    id: 5,
    title: 'Brand Guidelines',
    description: 'Establishing a detailed guide for maintaining brand consistency in visual and verbal communication.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c1.104 0 2-.672 2-1.5S13.104 5 12 5s-2 .672-2 1.5S10.896 8 12 8zm0 0v8m0 0h.01M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z"></path>
      </svg>
    ),
    features: [
      'Logo usage rules',
      'Typography and color palette',
      'Iconography and imagery styles',
      'Do’s and don’ts',
      'Downloadable brand assets'
    ]
  },
  {
    id: 6,
    title: 'Content Creation',
    description: 'Producing high-quality, on-brand content that engages audiences and drives brand awareness and loyalty.',
    icon: (
      <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 20h9M12 4v16m0-16L6 9m6-5l6 5"></path>
      </svg>
    ),
    features: [
      'Content strategy planning',
      'Copywriting and storytelling',
      'Visual and video content',
      'Social media content calendars',
      'Content performance tracking'
    ]
  }
];

 

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-primary">Our Services</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto font-secondary">We offer a comprehensive range of branding services to help your business establish a strong and memorable brand identity.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex flex-col md:flex-row items-start">
                <div className="mb-4 md:mb-0 md:mr-6">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary font-primary">{service.title}</h3>
                  <p className="text-gray-600 mb-6 font-secondary">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-secondary mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                        <span className="text-gray-700 font-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="#contact" className="btn-primary inline-block font-primary">
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;