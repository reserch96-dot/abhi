
import React from 'react';

export interface LeadFormData {
  fullName: string;
  phoneNumber: string;
  interest: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  link: string;
  buttonText: string;
  colorClass: string;
}
