// src/App.jsx
import React, { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// components
import Header from './components/header.jsx';

// pages
import AddAnimePage from './pages/AddAnimePage';
import MainPage from './pages/MainPage';
import AnimeDetailsPage from './pages/AnimeDetailsPage.jsx';
import EditAnimePage from './pages/EditAnimePage.jsx';


function App() {
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = React.useState(0);

  React.useEffect(() => {
    // Update header height after component mount
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []); // Empty dependency array ensures the effect runs only once after initial render

  return (
    <Router>
      <Header ref={headerRef}/>
      <Routes>
        <Route path="/" element={<MainPage headerHeightRef={headerHeight}/>} />
        <Route path="/add" element={<AddAnimePage />} />
        <Route path="/anime/:id" element={<AnimeDetailsPage />} />
        <Route path="/edit/:id" element={<EditAnimePage />} />

      </Routes>
    </Router>
  );
}

export default App;