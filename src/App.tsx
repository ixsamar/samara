import { ThemeProvider } from './context/ThemeContext';
import { AmbientInteractions } from './components/AmbientInteractions';
import { FlyingBirds } from './components/FlyingBirds';
import { Home } from './screens/Home';

export function App() {
  return (
    <ThemeProvider>
      <div className="relative overflow-x-clip">
        <Home />
        <FlyingBirds />
        <AmbientInteractions />
      </div>
    </ThemeProvider>
  );
}

export default App;
