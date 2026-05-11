import React, { useState, useEffect } from 'react';
import { Calculator, Plus, Trash2, RefreshCcw } from 'lucide-react';

const GRADE_POINTS = {
  'S': 10,
  'A+': 9,
  'A': 8.5,
  'B+': 8,
  'B': 7.5,
  'C+': 7,
  'C': 6.5,
  'D': 6,
  'P': 5.5,
  'F': 0
};

const STANDARD_GRADES = ['S', 'A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'P', 'F'];
const PASS_FAIL_GRADES = ['Pass', 'Fail'];

const SLOTS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'S1/S2', 'Other'];

export default function SGPAPredictor({ onCalculate }) {
  const [subjects, setSubjects] = useState([
    { id: 1, slot: 'A', name: '', credits: 3, grade: 'S' },
    { id: 2, slot: 'B', name: '', credits: 4, grade: 'A' },
    { id: 3, slot: 'C', name: '', credits: 3, grade: 'B+' },
  ]);

  useEffect(() => {
    if (onCalculate) {
      onCalculate();
    }
  }, [subjects, onCalculate]);

  const addSubject = () => {
    const newId = subjects.length > 0 ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
    setSubjects([...subjects, { id: newId, slot: 'A', name: '', credits: 3, grade: 'S' }]);
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(sub => {
      if (sub.id === id) {
        const newSub = { ...sub, [field]: value };
        // If slot becomes 'I', reset grade to 'Pass'
        if (field === 'slot' && value === 'I' && !PASS_FAIL_GRADES.includes(newSub.grade)) {
          newSub.grade = 'Pass';
        }
        // If slot changes from 'I' to something else, reset grade to 'S'
        if (field === 'slot' && sub.slot === 'I' && value !== 'I') {
          newSub.grade = 'S';
        }
        return newSub;
      }
      return sub;
    }));
  };

  const calculateSGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    for (const sub of subjects) {
      const c = parseFloat(sub.credits) || 0;
      
      // Slot 'I' is Pass/Fail, so it does not count towards SGPA
      if (sub.slot === 'I') {
        continue;
      }
      
      if (c > 0 && GRADE_POINTS[sub.grade] !== undefined) {
        totalCredits += c;
        totalPoints += (GRADE_POINTS[sub.grade] * c);
      }
    }

    if (totalCredits === 0) return '0.00';
    return (totalPoints / totalCredits).toFixed(2);
  };

  const reset = () => {
    setSubjects([
      { id: 1, slot: 'A', name: '', credits: 3, grade: 'S' },
      { id: 2, slot: 'B', name: '', credits: 4, grade: 'A' },
      { id: 3, slot: 'C', name: '', credits: 3, grade: 'B+' },
    ]);
  };

  return (
    <div className="glass-card animate-fade-in stagger-2">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Calculator size={28} color="var(--accent-blue)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>SGPA Calculator</h2>
        </div>
        <button 
          onClick={reset}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <RefreshCcw size={16} /> Reset
        </button>
      </div>

      <div className="animate-fade-in">
        <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
          {subjects.map((sub) => (
            <div key={sub.id} className="subject-row animate-fade-in" style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
              gap: '1rem', 
              padding: '1rem', 
              background: 'rgba(0,0,0,0.2)', 
              borderRadius: '12px',
              border: '1px solid var(--glass-border)',
              position: 'relative'
            }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Slot</label>
                <select 
                  value={sub.slot} 
                  onChange={(e) => updateSubject(sub.id, 'slot', e.target.value)}
                  style={{ padding: '0.75rem', width: '100%', background: 'var(--bg-card)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                >
                  {SLOTS.map(slot => <option key={slot} value={slot} style={{ background: '#1a1a1a', color: 'white' }}>{slot}</option>)}
                </select>
              </div>

              <div className="input-group" style={{ marginBottom: 0, gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.75rem' }}>Subject Name (Optional)</label>
                <input 
                  type="text" 
                  value={sub.name}
                  onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                  placeholder="e.g. Maths"
                  style={{ padding: '0.75rem', width: '100%' }}
                />
              </div>

              <div className="input-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Credits</label>
                <input 
                  type="number" 
                  min="0" 
                  max="10"
                  step="0.5"
                  value={sub.credits}
                  onChange={(e) => updateSubject(sub.id, 'credits', e.target.value)}
                  style={{ padding: '0.75rem', width: '100%' }}
                />
              </div>

              <div className="input-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Grade</label>
                <select 
                  value={sub.grade} 
                  onChange={(e) => updateSubject(sub.id, 'grade', e.target.value)}
                  style={{ padding: '0.75rem', width: '100%', background: 'var(--bg-card)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                >
                  {sub.slot === 'I' 
                    ? PASS_FAIL_GRADES.map(g => <option key={g} value={g} style={{ background: '#1a1a1a', color: 'white' }}>{g}</option>)
                    : STANDARD_GRADES.map(g => <option key={g} value={g} style={{ background: '#1a1a1a', color: 'white' }}>{g}</option>)
                  }
                </select>
              </div>

              <button 
                onClick={() => removeSubject(sub.id)}
                style={{ 
                  position: 'absolute', 
                  top: '-10px', 
                  right: '-10px', 
                  background: 'var(--accent-pink)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '50%', 
                  width: '24px', 
                  height: '24px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(255, 42, 133, 0.3)'
                }}
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>

        <button 
          onClick={addSubject}
          className="secondary-btn" 
          style={{ width: '100%', marginBottom: '2rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
        >
          <Plus size={18} /> Add Subject
        </button>

        <div className="sgpa-result">
          <h3>Calculated SGPA</h3>
          <div className="score">{calculateSGPA()}</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            * Pass/Fail courses (Slot I) do not contribute to SGPA credits.
          </p>
        </div>
      </div>
    </div>
  );
}
