import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Safety wrapper to prevent circular structure crashes when DOM elements are logged
(function() {
  const patch = (method: 'log' | 'error' | 'warn' | 'info' | 'debug') => {
    const original = console[method];
    console[method] = (...args: any[]) => {
      const safeArgs = args.map(arg => {
        try {
          if (arg instanceof HTMLElement) {
            return `<${arg.tagName.toLowerCase()}${arg.id ? '#' + arg.id : ''}${arg.className ? '.' + arg.className.split(' ').join('.') : ''}>`;
          }
          // Basic check for other circular structures if needed
          return arg;
        } catch (e) {
          return '[Unserializable Object]';
        }
      });
      original.apply(console, safeArgs);
    };
  };
  (['log', 'error', 'warn', 'info', 'debug'] as const).forEach(patch);
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
