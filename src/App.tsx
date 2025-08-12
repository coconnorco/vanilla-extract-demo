import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StyleComposition } from './pages/examples/style-composition';
import { ConditionalStyles } from './pages/examples/conditional-styles';
import { Scoping } from './pages/examples/scoping';
import * as styles from './App.css.ts';
import { Home } from './pages/home';
import { Basic } from './pages/examples/basic';
import { styledTheme } from './themes/styled-theme.ts';
import { ThemeProvider } from 'styled-components';

function App() {
  return (
    <ThemeProvider theme={styledTheme}>
      <Router>
        <div className={styles.app}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/examples/basic" element={<Basic />} />
            <Route
              path="/examples/style-composition"
              element={<StyleComposition />}
            />
            <Route
              path="/examples/conditional-styles"
              element={<ConditionalStyles />}
            />
            <Route path="/examples/scoping" element={<Scoping />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
