// src/components/Box.tsx
import React from 'react';

interface BoxProps {
  DynamicNUM?: boolean;
  icon: React.ReactNode;
  title: string;
  iconBg?: string | null;
  iconColor?: string | null;
  Number?: number | null;
  className?: string;
  iconSize?: string;
  iconLoc?: string;
  customfunc: () => void;
}

const Box: React.FC<BoxProps> = ({
  icon,
  title,
  customfunc,
  className,
  iconSize,
  iconLoc,

}) => {
  return (
    <div
      className={`${iconLoc}  ${className}`}
      onClick={customfunc}
      style={{ cursor: 'pointer' }}
    >
      <div className={`icon-container `}>
        <div className={`${iconSize} `}>
          {icon}
        </div>
      </div>
      <div className="title">{title}</div>
    </div>
  );
};

export default Box;
