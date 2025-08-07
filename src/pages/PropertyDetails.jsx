import React from 'react';
import { useParams } from 'react-router-dom';

function PropertyDetails() {
  const { id } = useParams();

  return (
    <div className="page-container">
      <h2>Property Details</h2>
      <p>Details for property ID: <strong>{id}</strong></p>
      <p>This is where you'd display full property info from the backend later.</p>
    </div>
  );
}

export default PropertyDetails;
