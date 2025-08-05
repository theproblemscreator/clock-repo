// Profile.js
import React from 'react';

const Profile = () => {
  console.log('Profile component rendered!');
  return (
    <div style={{padding: '1rem', border: '1px solid #ddd', margin: '1rem' }}>
      <h3>👤 Profile Section</h3>
      <p>Name: Ajay</p>
      <p>Role: Developer</p>
    </div>
  );
};

export default React.memo(Profile); // Also memoized (optional)
