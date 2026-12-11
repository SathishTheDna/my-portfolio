import './css/main.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createRoot } from 'react-dom/client';

const container = document.getElementById('root');
// Pages are pre-rendered into HTML at build time, so search engines and link previews see
// the full page. The live app then replaces that HTML with an identical page in one step.
// Its intro animations are skipped, so content already on screen doesn't fade in twice.
if (container.hasChildNodes()) document.documentElement.classList.add('is-prerendered');
createRoot(container).render(<App />);

reportWebVitals();
