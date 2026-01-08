import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

function App() {
  const [employeeInfo, setEmployeeInfo] = useState({
    name: '',
    email: '',
    position: '',
    startDate: '',
  });
  const [templates, setTemplates] = useState([]);
  const [clauses, setClauses] = useState([]);
  const [selectedTemplates, setSelectedTemplates] = useState([]);
  const [selectedClauses, setSelectedClauses] = useState([]);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    fetchTemplates();
    fetchClauses();
    fetchHistory();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await axios.get(`${API_URL}/templates`);
      setTemplates(response.data);
    } catch (err) {
      setError('Failed to load templates');
    }
  };

  const fetchClauses = async () => {
    try {
      const response = await axios.get(`${API_URL}/clauses`);
      setClauses(response.data);
    } catch (err) {
      setError('Failed to load clauses');
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/history`);
      setHistory(response.data);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  const handleTemplateToggle = (templateId) => {
    setSelectedTemplates(prev =>
      prev.includes(templateId)
        ? prev.filter(id => id !== templateId)
        : [...prev, templateId]
    );
  };

  const handleClauseToggle = (clauseId) => {
    setSelectedClauses(prev =>
      prev.includes(clauseId)
        ? prev.filter(id => id !== clauseId)
        : [...prev, clauseId]
    );
  };

  const handlePreview = async () => {
    if (!employeeInfo.name || !employeeInfo.email || !employeeInfo.position) {
      setError('Please fill in all employee information fields');
      return;
    }

    if (selectedTemplates.length === 0 && selectedClauses.length === 0) {
      setError('Please select at least one template or clause');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${API_URL}/documents/preview`, {
        employeeInfo,
        selectedTemplates,
        selectedClauses,
      });
      setPreview(response.data.content);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate preview');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!employeeInfo.name || !employeeInfo.email || !employeeInfo.position) {
      setError('Please fill in all employee information fields');
      return;
    }

    if (selectedTemplates.length === 0 && selectedClauses.length === 0) {
      setError('Please select at least one template or clause');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(
        `${API_URL}/documents/generate`,
        {
          employeeInfo,
          selectedTemplates,
          selectedClauses,
          generatedBy: 'HR Team',
        },
        {
          responseType: 'blob',
        }
      );

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `onboarding-${employeeInfo.name.replace(/\s+/g, '-')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      setSuccess('Document generated and downloaded successfully!');
      fetchHistory(); // Refresh history
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate document');
    } finally {
      setLoading(false);
    }
  };

  // Group templates and clauses by category
  const groupByCategory = (items) => {
    const grouped = {};
    items.forEach(item => {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });
    return grouped;
  };

  const templatesByCategory = groupByCategory(templates);
  const clausesByCategory = groupByCategory(clauses);

  return (
    <div className="container">
      <div className="header">
        <h1>HR Onboarding Document Generator</h1>
        <p>Create customized onboarding documents for new employees</p>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {/* Employee Information Form */}
      <div className="form-section">
        <h2>Employee Information</h2>
        <div className="form-group">
          <label>Employee Name *</label>
          <input
            type="text"
            value={employeeInfo.name}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, name: e.target.value })}
            placeholder="John Doe"
          />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            value={employeeInfo.email}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, email: e.target.value })}
            placeholder="john.doe@company.com"
          />
        </div>
        <div className="form-group">
          <label>Position *</label>
          <input
            type="text"
            value={employeeInfo.position}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, position: e.target.value })}
            placeholder="Software Engineer"
          />
        </div>
        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            value={employeeInfo.startDate}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, startDate: e.target.value })}
          />
        </div>
      </div>

      {/* Templates Selection */}
      <div className="form-section">
        <h2>Select Templates</h2>
        {Object.entries(templatesByCategory).map(([category, items]) => {
          if (items.length === 0) return null;
          return (
            <div key={category}>
              <h3 style={{ marginTop: '15px', marginBottom: '10px', color: '#555' }}>
                {category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h3>
              <div className="checkbox-group">
                {items.map(template => (
                  <div
                    key={template._id}
                    className="checkbox-item"
                    onClick={() => handleTemplateToggle(template._id)}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTemplates.includes(template._id)}
                      onChange={() => handleTemplateToggle(template._id)}
                    />
                    <label>
                      <strong>{template.name}</strong>
                      {template.description && (
                        <div className="description">{template.description}</div>
                      )}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Clauses Selection */}
      <div className="form-section">
        <h2>Select Additional Clauses</h2>
        {Object.entries(clausesByCategory).map(([category, items]) => {
          if (items.length === 0) return null;
          return (
            <div key={category}>
              <h3 style={{ marginTop: '15px', marginBottom: '10px', color: '#555' }}>
                {category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h3>
              <div className="checkbox-group">
                {items.map(clause => (
                  <div
                    key={clause._id}
                    className="checkbox-item"
                    onClick={() => handleClauseToggle(clause._id)}
                  >
                    <input
                      type="checkbox"
                      checked={selectedClauses.includes(clause._id)}
                      onChange={() => handleClauseToggle(clause._id)}
                    />
                    <label>
                      <strong>{clause.title}</strong>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="form-section">
        <button className="btn btn-primary" onClick={handlePreview} disabled={loading}>
          {loading ? 'Generating...' : 'Preview Document'}
        </button>
        <button className="btn btn-success" onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate & Download PDF'}
        </button>
        <button className="btn btn-secondary" onClick={() => setShowHistory(!showHistory)}>
          {showHistory ? 'Hide' : 'Show'} History
        </button>
      </div>

      {/* Preview Section */}
      {preview && (
        <div className="preview-section">
          <h2>Document Preview</h2>
          <div className="preview-content">{preview}</div>
        </div>
      )}

      {/* History Section */}
      {showHistory && (
        <div className="history-section">
          <h2>Document Generation History</h2>
          {history.length === 0 ? (
            <p>No documents generated yet.</p>
          ) : (
            history.map(item => (
              <div key={item._id} className="history-item">
                <h3>{item.employeeName}</h3>
                <p><strong>Email:</strong> {item.employeeEmail}</p>
                <p><strong>Position:</strong> {item.employeePosition}</p>
                <p><strong>Generated:</strong> {new Date(item.generatedAt).toLocaleString()}</p>
                <p><strong>By:</strong> {item.generatedBy}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;

