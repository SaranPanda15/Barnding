import React from 'react';

const Guidelines = () => {
  const guidelines = [
    {
      id: 1,
      title: 'Brand Consistency',
      description: 'Maintain consistent use of your brand elements across all platforms and touchpoints.',
      tips: [
        'Use your brand colors consistently in all materials',
        'Maintain consistent typography across platforms',
        'Ensure your logo is displayed properly in all contexts',
        'Keep your brand voice consistent in all communications'
      ]
    },
    {
      id: 2,
      title: 'Visual Identity',
      description: 'Guidelines for the proper use of your visual brand elements to ensure recognition and impact.',
      tips: [
        'Maintain proper logo spacing and sizing',
        'Use approved color combinations only',
        'Follow typography hierarchy guidelines',
        'Use brand patterns and textures appropriately'
      ]
    },
    {
      id: 3,
      title: 'Brand Voice',
      description: 'How your brand should sound and communicate with its audience across different channels.',
      tips: [
        'Define your brand\'s personality traits',
'Create a consistent tone of voice',
        'Develop a list of preferred and avoided terms',
        'Adapt your voice appropriately for different channels'
      ]
    },
    {
      id: 4,
      title: 'Digital Presence',
      description: 'Best practices for maintaining your brand identity across digital platforms and social media.',
      tips: [
        'Maintain consistent profile images across platforms',
        'Create platform-specific content that aligns with brand guidelines',
        'Use consistent hashtags and messaging',
        'Ensure website design reflects brand identity'
      ]
    }
  ];

  return (
    <section id="guidelines" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-primary">Branding Guidelines</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto font-secondary">Essential principles and best practices to maintain a strong and consistent brand identity.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guidelines.map((guideline) => (
            <div key={guideline.id} className="bg-primary/5 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-3 text-primary font-primary">{guideline.title}</h3>
              <p className="text-gray-600 mb-6 font-secondary">{guideline.description}</p>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold mb-4 text-primary font-primary">Key Tips:</h4>
                <ul className="space-y-3">
                  {guideline.tips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                      <div className="flex-shrink-0 mr-3">
                        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <span className="text-gray-700 font-secondary">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-primary rounded-lg p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2 font-primary">Need Custom Branding Guidelines?</h3>
              <p className="text-white/80 font-secondary">We can develop comprehensive brand guidelines tailored to your specific business needs.</p>
            </div>
            <a href="#contact" className="bg-white text-primary font-bold py-3 px-6 rounded hover:bg-opacity-90 transition-all duration-300 font-primary">
              Request Custom Guidelines
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guidelines;