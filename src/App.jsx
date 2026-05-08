import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Explain from './pages/Explain';
import Summarize from './pages/Summarize';
import Quiz from './pages/Quiz';
import Chat from './pages/Chat';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  useKeyboardShortcuts();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="explain" element={<Explain />} />
          <Route path="summarize" element={<Summarize />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="chat" element={<Chat />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
