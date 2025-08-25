import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ShowCreators from './pages/ShowCreators';
import AddCreator from './pages/AddCreator';
import EditCreator from './pages/EditCreator';
import ViewCreator from './pages/ViewCreator';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <nav>
            <Link className='nav-link left' to="/">Home</Link>
            <Link className='nav-link right' to="/new">Add Creator</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<ShowCreators />} />
            <Route path="/new" element={<AddCreator />} />
            <Route path="/edit/:id" element={<EditCreator />} />
            <Route path="/:id" element={<ViewCreator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
