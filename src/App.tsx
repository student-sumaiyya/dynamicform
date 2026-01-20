import { useState } from 'react';
import './App.css'
import { DynamicForm } from './DynamicForm'
import type { FormSchema } from './types';

const userProfileSchema: FormSchema = {
  title: "User Registration Workflow",
  fields: [
    {
      id: "fullName",
      type: "text",
      label: "Full Name",
      required: true,
      placeholder: "Jane Doe",
      description: "Please enter your legal name as it appears on your ID."
    },
    {
      id: "email",
      type: "email",
      label: "Email Address",
      required: true,
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
      errorMessage: "Please enter a valid email address."
    },
    {
      id: "role",
      type: "select",
      label: "Job Role",
      required: true,
      // Simulating async data source
      dataSource: "/api/roles", 
      description: "Select your primary role. Options are loaded asynchronously."
    },
    {
      id: "bio",
      type: "textarea",
      label: "Biography",
      required: false,
      placeholder: "Tell us a little about yourself..."
    }
  ]
}

function App() {
  const [submittedData, setSubmittedData] = useState<Record<string, any> | null>(null);
  const [formKey, setFormKey] = useState(0);

  const handleFormSubmit = (data: Record<string, any>) => {
    console.log("Form Submitted:", data);
    setSubmittedData(data);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormKey(prev => prev + 1);
  };

  return (
    <div className="app-container" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      {!submittedData ? (
        <DynamicForm key={formKey} schema={userProfileSchema} onSubmit={handleFormSubmit} />
      ) : (
        <div className="submission-result" style={{ 
          padding: '2rem', 
          backgroundColor: '#ffffff', 
          borderRadius: '8px', 
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          borderTop: '4px solid #3182ce'
        }}>
          <h2 style={{ marginTop: 0, color: '#2d3748', marginBottom: '1.5rem' }}>Submission Successful</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {Object.entries(submittedData).map(([key, value]) => (
              <div key={key} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.875rem', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  {userProfileSchema.fields.find(f => f.id === key)?.label || key}
                </div>
                <div style={{ fontSize: '1.125rem', color: '#1a202c', fontWeight: 500 }}>
                  {String(value)}
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={handleReset}
            className="submit-button"
            style={{ marginTop: '2rem', width: 'auto' }}
          >
            Submit Another Response
          </button>
        </div>
      )}
    </div>
  )
}

export default App
