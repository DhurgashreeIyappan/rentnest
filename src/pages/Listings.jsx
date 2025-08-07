import React from 'react';
import { Link } from 'react-router-dom';

function Listings() {
  const dummyProperties = [
    { id: 1, title: "2BHK Apartment in New York", price: 1200 },
    { id: 2, title: "Studio in San Francisco", price: 900 },
  ];

  return (
    <div className="page-container">
      <h2>Available Properties</h2>
      <ul className="property-list">
        {dummyProperties.map((property) => (
          <li key={property.id}>
            <Link to={`/property/${property.id}`}>
              <strong>{property.title}</strong>
            </Link>
            <p>${property.price}/month</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Listings;
