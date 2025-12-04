import React from 'react';

interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const FormSection: React.FC<FormSectionProps> = ({ title, description, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-1 font-thai">{title}</h3>
      {description && <p className="text-sm text-slate-500 mb-4 font-thai">{description}</p>}
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};