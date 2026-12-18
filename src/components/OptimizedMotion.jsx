import React from 'react';
import { m } from 'framer-motion';

const OptimizedMotion = ({ children, ...props }) => {
  return <m.div {...props}>{children}</m.div>;
};

export default OptimizedMotion;
