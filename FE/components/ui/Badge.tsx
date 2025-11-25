import React from 'react';

interface BadgeProps {
  variant?: 'blue' | 'green' | 'red' | 'gray' | 'gold';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'gray', children }) => {
  const styles = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    green: 'bg-green-50 text-green-700 border-green-200',
    red: 'bg-red-50 text-red-700 border-red-200',
    gray: 'bg-gray-50 text-gray-700 border-gray-200',
    gold: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant]}`}>
      {children}
    </span>
  );
};