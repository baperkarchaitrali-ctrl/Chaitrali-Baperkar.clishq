import {createRoot} from 'react-dom/client';
import 'geist/css/sans.css';
import 'geist/css/pixel.css';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
