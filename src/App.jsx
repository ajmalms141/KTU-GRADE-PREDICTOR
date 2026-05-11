import React, { useState } from 'react';
import TargetCalculator from './components/TargetCalculator';
import SGPAPredictor from './components/SGPAPredictor';
import Donate from './components/Donate';

function App() {
  const [hasResult, setHasResult] = useState(false);

  return (
    <>
      <div className="gradient-bg"></div>
      
      <div className="app-container">
        <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="title">KTU Grade Predictor</h1>
          <p className="subtitle">Calculate your target end-sem marks and predict your SGPA</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '800px', alignItems: 'center' }}>
          <TargetCalculator onCalculate={() => setHasResult(true)} />
          <SGPAPredictor onCalculate={() => setHasResult(true)} />
          <Donate show={hasResult} />
        </div>
      </div>
    </>
  );
}

export default App;
