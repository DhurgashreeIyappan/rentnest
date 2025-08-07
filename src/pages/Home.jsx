import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css' 

function Home() {
  return (
    <div className="home-background">
      <h1>Welcome to RentNest</h1>
      <p>Find your perfect rental property easily.</p>
      <Link to="/listings">
        <button>Browse Listings</button>
      </Link>
    </div>
  );
}

export default Home;
