import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';

/** framer-motion follows the visitor's reduced-motion setting everywhere. */
const App = () => (
  <MotionConfig reducedMotion="user">
    <Home />
  </MotionConfig>
);

export default App;
