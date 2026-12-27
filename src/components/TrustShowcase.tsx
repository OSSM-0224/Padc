'use client';

import React from 'react';
import { TRUST_VIDEOS } from '../data/trustVideos';
import { VideoShowcase } from './VideoShowcase';

export const TrustShowcase: React.FC = () => {
  return (
    <VideoShowcase
      sectionId="trust-showcase"
      heading="Orthodontic treatment, explained by your specialists"
      intro="Dr. Tanvi Patil and Dr. Piyush Patil walk you through each option, so you know what to expect before you begin."
      videos={TRUST_VIDEOS}
    />
  );
};
