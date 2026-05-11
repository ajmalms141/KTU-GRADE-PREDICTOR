import React, { useState, useEffect } from 'react';
import { Target } from 'lucide-react';

const GRADES = [
  { grade: 'S', minPercentage: 90, point: 10, color: '#ff2a85' },
  { grade: 'A+', minPercentage: 85, point: 9, color: '#9b51e0' },
  { grade: 'A', minPercentage: 80, point: 8.5, color: '#0071e3' },
  { grade: 'B+', minPercentage: 75, point: 8, color: '#00c7b5' },
  { grade: 'B', minPercentage: 70, point: 7.5, color: '#f5a623' },
  { grade: 'C+', minPercentage: 65, point: 7, color: '#f8e71c' },
  { grade: 'C', minPercentage: 60, point: 6.5, color: '#7ed321' },
  { grade: 'D', minPercentage: 55, point: 6, color: '#8b572a' },
  { grade: 'P (Pass)', minPercentage: 50, point: 5.5, color: '#417505' },
];

export default function TargetCalculator({ onCalculate }) {
  const [internal, setInternal] = useState('');
  const [maxInternal, setMaxInternal] = useState('40');
  const [maxExternal, setMaxExternal] = useState('60');

  useEffect(() => {
    if (internal !== '' && onCalculate) {
      onCalculate();
    }
  }, [internal, maxInternal, maxExternal, onCalculate]);

  const calculateRequired = (minPercentage) => {
    if (internal === '') return '-';
    const intMarks = parseFloat(internal);
    const mInt = parseFloat(maxInternal) || 40;
    const mExt = parseFloat(maxExternal) || 60;
    
    if (isNaN(intMarks) || intMarks < 0 || intMarks > mInt) return 'Invalid';
    
    const totalMax = mInt + mExt;
    const targetTotalMarks = (minPercentage / 100) * totalMax;
    
    let required = targetTotalMarks - intMarks;
    
    // KTU 2024 Scheme: Minimum 40% required in External
    const minExternalPass = 0.4 * mExt;
    if (required < minExternalPass) {
      required = minExternalPass;
    }
    
    if (required > mExt) return 'Impossible';
    
    // Check if the overall total (internal + external) meets 50% of totalMax
    const minOverallPass = 0.5 * totalMax;
    if ((intMarks + required) < minOverallPass) {
      required = minOverallPass - intMarks;
      if (required > mExt) return 'Impossible';
    }

    return required.toFixed(1);
  };

  return (
    <div className="glass-card animate-fade-in stagger-1">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Target size={28} color="var(--accent-pink)" />
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Grade Target Calculator</h2>
      </div>
      
      <div className="max-marks-container">
        <div className="input-group">
          <label>Max Internal</label>
          <input 
            type="number" 
            min="0" 
            value={maxInternal}
            onChange={(e) => setMaxInternal(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Max External</label>
          <input 
            type="number" 
            min="0" 
            value={maxExternal}
            onChange={(e) => setMaxExternal(e.target.value)}
          />
        </div>
      </div>

      <div className="input-group">
        <label>Enter Internal Marks (Out of {maxInternal || '40'})</label>
        <input 
          type="number" 
          min="0" 
          max={maxInternal || 40} 
          step="0.5"
          value={internal}
          onChange={(e) => setInternal(e.target.value)}
          placeholder="e.g. 35"
        />
      </div>

      <table className="grade-table">
        <thead>
          <tr>
            <th>Grade</th>
            <th>Required External (Out of {maxExternal || '60'})</th>
          </tr>
        </thead>
        <tbody>
          {GRADES.map((g) => (
            <tr key={g.grade}>
              <td style={{ fontWeight: '600', color: g.color }}>{g.grade}</td>
              <td style={{ 
                color: calculateRequired(g.minPercentage) === 'Impossible' ? 'var(--text-secondary)' : 'white',
                fontWeight: calculateRequired(g.minPercentage) !== 'Impossible' && calculateRequired(g.minPercentage) !== '-' ? '600' : '400'
              }}>
                {calculateRequired(g.minPercentage)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
        * Minimum {(parseFloat(maxExternal) * 0.4).toFixed(1)} marks (40%) required in External Exam to pass.
      </div>
    </div>
  );
}
