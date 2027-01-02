import React, { useState } from "react";
import './../styles/App.css';

const Modal = ({ show, onClose, children }) => {
  if (!show) return null;

  return (
    <div className="model-overlay">
      <div className="model-content" role="dialog" aria-modal="true">
        {children}
        <button type="button" className="model-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setShow(true)}>
        Show Modal
      </button>
      <Modal show={show} onClose={() => setShow(false)}>
        <p className="model-p">This is the modal content.</p>
      </Modal>
    </div>
  );
};

export default App;