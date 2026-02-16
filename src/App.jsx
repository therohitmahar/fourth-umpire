import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MatchProvider } from './context/MatchContext';
import MatchSetup from './screens/MatchSetup';
import LiveScoring from './screens/LiveScoring';
import MatchHistory from './screens/MatchHistory';

function App() {
  return (
    <MatchProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MatchSetup />} />
          <Route path="/live" element={<LiveScoring />} />
          <Route path="/history" element={<MatchHistory />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </MatchProvider>
  );
}

export default App;
