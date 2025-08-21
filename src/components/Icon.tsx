import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  size?: number;
  color?: string;
  label?: string;
}

const Icon: React.FC<IconProps> = ({ icon: IconComponent, size = 24, color = 'currentColor', label }) => (
  <span role="img" aria-label={label} className="inline-block">
    <IconComponent size={size} color={color} />
  </span>
);

export default Icon;
