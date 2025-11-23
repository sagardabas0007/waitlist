import React from 'react';
import Spline from '@splinetool/react-spline/next';

const Model = () => {
  return (
    <div>
    <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px]">
      <Spline
        scene="https://prod.spline.design/V39PpsVuq-QcecnD/scene.splinecode"
      />
    </div>
    </div>
  );
};

export default Model;
