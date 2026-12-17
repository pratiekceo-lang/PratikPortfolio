import React from 'react';

interface ToolIconProps {
  iconKey: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ iconKey, className = "w-8 h-8" }) => {
  switch (iconKey) {
    case 'figma':
      return (
        <svg className={className} viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      );
    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 54 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M27 0C19.8 0 15.3 5.4 13.5 16.2C16.2 12.6 19.35 11.25 22.95 12.15C25.0042 12.6635 26.4716 14.1534 28.0935 15.8001C30.7358 18.4831 33.7745 21.5699 40.5 21.5699C47.7 21.5699 52.2 16.1699 54 5.36994C51.3 8.96994 48.15 10.3199 44.55 9.41994C42.4958 8.90645 41.0284 7.41655 39.4065 5.76985C36.7642 3.08685 33.7255 0 27 0ZM13.5 16.2C6.3 16.2 1.8 21.6 0 32.4C2.7 28.8 5.85 27.45 9.45 28.35C11.5042 28.8635 12.9716 30.3534 14.5935 32.0001C17.2358 34.6831 20.2745 37.7699 27 37.7699C34.2 37.7699 38.7 32.3699 40.5 21.5699C37.8 25.1699 34.65 26.5199 31.05 25.6199C28.9958 25.1065 27.5284 23.6166 25.9065 21.9699C23.2642 19.2869 20.2255 16.2 13.5 16.2Z" fill="#38BDF8"/>
        </svg>
      );
    case 'vscode':
      return (
        <svg className={className} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M189.7 254.3c5.3 2.6 11.6 1.9 16.2-1.7l44.4-34.9c4.3-3.4 6.7-8.6 6.7-14.1V52.4c0-5.5-2.5-10.7-6.7-14.1L205.9 3.4c-4.6-3.6-10.9-4.3-16.2-1.7-5.3 2.6-8.7 8-8.7 13.9v35.3L95.5 119.5 27.2 68.6c-4.2-3.2-10-3.3-14.3-.2-4.3 3.1-6 8.7-4.1 13.8L41.3 128 8.8 173.8c-1.9 5.1-.2 10.7 4.1 13.8 4.3 3.1 10.1 3 14.3-.2l68.3-50.9 85.5 68.6v35.3c0 5.9 3.4 11.3 8.7 13.9z" fill="#007ACC"/>
          <path d="M205.9 252.6l-85.5-68.6 42.4-32.9 54.1 39.8v47.6c0 5.5-2.5 10.7-6.7 14.1h-4.3z" fill="#0065A9"/>
          <path d="M162.8 104.9l-42.4-32.9L205.9 3.4h4.3c4.2 3.4 6.7 8.6 6.7 14.1v47.6l-54.1 39.8z" fill="#1F9CF0"/>
        </svg>
      );
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
      );
    case 'googleai':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="url(#ai-grad)"/>
          <defs>
            <linearGradient id="ai-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4"/>
              <stop offset="0.5" stopColor="#9B72CB"/>
              <stop offset="1" stopColor="#D96570"/>
            </linearGradient>
          </defs>
        </svg>
      );
    case 'supabase':
      return (
        <svg className={className} viewBox="0 0 109 113" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0675L99.1936 40.0675C106.033 40.0675 109.957 47.8284 105.772 53.2299L63.7076 110.284Z" fill="#3ECF8E"/>
          <path d="M45.317 2.71601C48.1765 -0.885149 53.9744 1.08779 54.0433 5.68603L54.3475 72.9325L9.83107 72.9325C2.99187 72.9325 -0.932402 65.1716 3.25303 59.7701L45.317 2.71601Z" fill="#3ECF8E" fillOpacity="0.8"/>
        </svg>
      );
    case 'vercel':
      return (
        <svg className={className} viewBox="0 0 116 100" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M57.5 0L115 100H0L57.5 0Z"/>
        </svg>
      );
    default:
      return null;
  }
};
