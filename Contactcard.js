import React, { useState } from 'react';

const ContactCard = ({ name, email }) => {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => setIsLiked(!isLiked);

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p>{email}</p>
      <p>Status: <strong>{isLiked ? 'Liked ❤️' : 'Not Liked'}</strong></p>
      <button onClick={toggleLike}>
        {isLiked ? 'Unlike' : 'Like'}
      </button>
    </div>
  );
};

const cardStyle = {
  border: '1px solid #ccc',
  padding: '1rem',
  margin: '10px',
  borderRadius: '8px',
  width: '200px',
  textAlign: 'center'
};

export default ContactCard;