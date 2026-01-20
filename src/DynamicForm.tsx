import React, { useState, useEffect, type FormEvent } from 'react';
import type { FormSchema, FieldSchema, FieldOption } from './types';
import './DynamicForm.css';

interface DynamicFormProps {
  schema: FormSchema;
  onSubmit: (data: Record<string, any>) => void;
}

const FieldRenderer: React.FC<{
  field: FieldSchema;
  value: any;
  error?: string;
  onChange: (id: string, value: any) => void;
}> = ({ field, value, error, onChange }) => {
  const [options, setOptions] = useState<FieldOption[]>(field.options || []);
  const [loading, setLoading] = useState(false);

  // Handle Async Data Fetching
  useEffect(() => {
    if (field.dataSource) {
      setLoading(true);
      // Simulate fetch - in production replace with actual fetch(field.dataSource)
      setTimeout(() => {
        setOptions([
          { label: 'Softwear Engineer', value: 'Softwear Engineer' },
          { label: 'Product Manager', value: 'Product Manager' },
          { label: 'Business Analyst', value: 'Business Analyst' },
          { label: 'UX Designer', value: 'UX' },
          { label: 'Other', value: 'OTHER' },
  
        ]);
        setLoading(false);
      }, 1000);
    }
  }, [field.dataSource]);

  const inputId = `field-${field.id}`;
  const errorId = `error-${field.id}`;
  const descId = `desc-${field.id}`;

  const commonProps = {
    id: inputId,
    name: field.id,
    value: value || '',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => 
      onChange(field.id, e.target.value),
    'aria-invalid': !!error,
    'aria-describedby': error ? `${errorId} ${descId}` : descId,
    required: field.required,
    className: `form-control ${error ? 'border-red-500' : 'border-gray-300'}`,
  };

  return (
    <div className="field-wrapper">
      <label htmlFor={inputId} className="field-label">
        {field.label} {field.required && <span aria-hidden="true" style={{ color: 'red' }}>*</span>}
      </label>
      
      {field.description && (
        <p id={descId} className="field-description">
          {field.description}
        </p>
      )}

      {field.type === 'select' ? (
        <select {...commonProps} disabled={loading}>
          <option value="">Select an option</option>
          {loading ? <option>Loading...</option> : options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...commonProps} rows={4} placeholder={field.placeholder} />
      ) : (
        <input 
          type={field.type} 
          placeholder={field.placeholder} 
          {...commonProps} 
        />
      )}

      {error && (
        <div id={errorId} role="alert" className="field-error">
          {error}
        </div>
      )}
    </div>
  );
};

export const DynamicForm: React.FC<DynamicFormProps> = ({ schema, onSubmit }) => {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (field: FieldSchema, value: any): string | null => {
    if (field.required && !value) {
      return `${field.label} is required`;
    }
    if (field.pattern && value) {
      const regex = new RegExp(field.pattern);
      if (!regex.test(value)) {
        return field.errorMessage || `Invalid format for ${field.label}`;
      }
    }
    return null;
  };

  const handleChange = (id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));
    // Clear error on change
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const newErrors: Record<string, string> = {};
    let isValid = true;

    schema.fields.forEach(field => {
      const error = validateField(field, formData[field.id]);
      if (error) {
        newErrors[field.id] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);

    if (isValid) {
      await onSubmit(formData);
    }
    
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="dynamic-form">
      <h2>{schema.title}</h2>
      
      {schema.fields.map(field => (
        <FieldRenderer
          key={field.id}
          field={field}
          value={formData[field.id]}
          error={errors[field.id]}
          onChange={handleChange}
        />
      ))}

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="submit-button"
        style={{ padding: '0.75rem 1.5rem' }}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Form'}
      </button>
    </form>
  );
};