import React, { useState } from 'react';

function ChildComponent({ showMess, show }) {
  return (
    <button onClick={showMess}>
      {!show && 'Show Me' ? ' Show Me' : 'Hide Me'}
    </button>
  );
}

function App() {
  const [msg, setMsg] = useState('');
  const [show, setHide] = useState(false);

  function showMess() {
    setMsg('Hello Rajan');
    setHide((prev) => (prev ? false : true));
  }

  return (
    <>
      <p>{show && msg ? msg : ''}</p>
      <ChildComponent showMess={showMess} show={show} />
    </>
  );
}

export default App;
