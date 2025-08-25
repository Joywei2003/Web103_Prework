// This component should contain the content creator's information (name, url, description, and imageURL (optional)) so it can be displayed on the main page
import React from 'react';
import { Link } from 'react-router-dom';
import './creator.css';

const Creator = ({ creator }) => {
  
  const dynamicStyle = {
    backgroundImage: creator.imageURL ? `url(${creator.imageURL})` : 'none',
  };

  return (
    <div className="creator">
      <div className="creator-card-info">
        <div className="creator-header">
          <h2 className='creator-name'>{creator.name}</h2>
          <Link className='link edit-link' to={`/edit/${creator.id}`}>Edit</Link>
        </div>
      </div>
      <div className="creator-card" style={dynamicStyle}>
        <div className="creator-description">
          {creator.description}
        </div>
        <div className="action-buttons">
          <a className='link vist-link' href={creator.url} target="_blank" rel="noopener noreferrer">Visit</a>
            <Link className='link details-link'to={`/${creator.id}`}>View Details</Link>
        </div>
      </div>
    </div>
    
  );
};

export default Creator;
