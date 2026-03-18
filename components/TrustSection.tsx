import React from 'react';

export const TrustSection = () => {
  const logos = [
    { name: 'Centenary Bank', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444986/Centenary_Bank_fmxl1q.jpg' },
    { name: 'mHub', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444986/mHub_bhvdqo.png' },
    { name: 'Angle Dimension', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444988/Angle_dimension_z5rmxr.png' },
    { name: 'SANWECKA', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444987/SANWECKA_gddpsi.jpg' },
    { name: 'Lilongwe Academy', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444987/Lilongwe_Academy_zphnks.png' },
    { name: 'Maldeco', url: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1772444986/Maldeco_fkulhm.jpg' },
  ];

  return (
    <>
      {/* Header */}
      <h2 className="trust-heading mb-16 text-center">
        Trusted by entrepreneurs across Sub-Saharan Africa
      </h2>

      {/* Logo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center mb-24">
        {logos.map((logo, index) => (
          <div key={index} className="flex justify-center items-center h-20 px-4">
            <img
              src={logo.url}
              alt={`${logo.name} logo`}
              className="max-h-full max-w-full object-contain rounded-md transition-all duration-300"
            />
          </div>
        ))}
      </div>
    </>
  );
};
