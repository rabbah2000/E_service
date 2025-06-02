import React from 'react';
import { Wrench } from 'lucide-react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-8 w-8' }) => {
  return (
    <div className={`text-primary ${className}`}>
      <Wrench />
    </div>
  );
};

export default Logo;