import React, { useState, useEffect } from 'react';

function App() {
  const [text, setText] = useState(''); // input value ka state

  // Jab bhi text change ho, useEffect chalega
  useEffect(() => {
    console.log(`Text changed: ${text}`);
  }, [text]);

  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial',
      textAlign: 'center',
      backgroundColor: '#363535',
      minHeight: '100vh'
    }}>
      <h1>✏️ Live Character Counter</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={{
          padding: '12px 20px',
          width: '300px',
          fontSize: '18px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          marginTop: '20px',
        }}
      />
      <h2 style={{ marginTop: '20px' }}>
        📊 Character Count: {text.length}
      </h2>
    </div>
  );
}

export default App;
