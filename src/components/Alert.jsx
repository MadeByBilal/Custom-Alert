import React, { useState } from "react";
import "../styles/alert.css";
const Alert = () => {
  const [alert, setalert] = useState(false);

  function showAlert() {
    setalert(true);
  }

  function closeAlert() {
    setalert(false);
  }

  return (
    <>
      <button onClick={showAlert} className="showalert">
        Curiosity Test👀
      </button>
      {alert && (
        <>
          <div className="alert">
            <h1>i said you dont</h1>
            <button onClick={closeAlert}>close❌</button>
          </div>
        </>
      )}
    </>
  );
};

export default Alert;
