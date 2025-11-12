import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';
import Counter from './components/Counter';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles />
      <Counter />
    </ThemeProvider>
  );
}

export default App;
