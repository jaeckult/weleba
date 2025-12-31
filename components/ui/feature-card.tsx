import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient?: string;
}

export default function FeatureCard({ 
  icon, 
  title, 
  description,
  gradient = "from-blue-50 to-purple-50"
}: FeatureCardProps) {
  return (
    <div className="group p-6 rounded-2xl bg-white border border-gray-200 hover:border-blue-200 transition-all duration-300 hover:shadow-xl">
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradient} text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        {title}
      </h3>
      
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
