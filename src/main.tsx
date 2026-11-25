import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
// Approved Waqqad motion kit (sets window.WaqqadSymbol), its styles and the approved hero styles.
import './brand/waqqad-symbol-motion.js';
import './brand/waqqad-symbol-motion.css';
import './brand/waqqad-hero.css';

createRoot(document.getElementById('root')!).render(<App />);
