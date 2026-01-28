import React from 'react';
interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
export function Avatar({ src, alt, size = 'md', className = '' }: AvatarProps) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-16 w-16 text-base',
    xl: 'h-24 w-24 text-lg'
  };
  const initials = alt.
  split(' ').
  map((n) => n[0]).
  join('').
  substring(0, 2).
  toUpperCase();
  return (
    <div
      className={`relative inline-block rounded-full overflow-hidden bg-gray-100 ${sizes[size]} ${className}`}>

      {src ?
      <img src={src} alt={alt} className="h-full w-full object-cover" /> :

      <div className="h-full w-full flex items-center justify-center bg-blue-100 text-blue-900 font-medium">
          {initials}
        </div>
      }
    </div>);

}