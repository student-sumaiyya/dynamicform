export interface FieldOption {
  label: string;
  value: string | number;
}

export interface FieldSchema {
  id: string;
  type: 'text' | 'email' | 'select' | 'textarea' | 'checkbox';
  label: string;
  required?: boolean;
  placeholder?: string;
  description?: string; // Helper text for accessibility
  pattern?: string; // Regex for validation
  errorMessage?: string; // Custom error message
  options?: FieldOption[]; // Static options
  dataSource?: string; // URL for async options fetching
}

export interface FormSchema {
  title: string;
  fields: FieldSchema[];
}