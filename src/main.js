import { createRoot } from 'react-dom/client';
import { AppConfig } from './AppConfig.js';


createRoot(document.getElementById('root')).render(<AppConfig />);

if (import.meta.env.MODE === 'development') {
  import('./eruda.js');
}
