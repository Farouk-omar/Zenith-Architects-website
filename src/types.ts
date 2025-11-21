import React from 'react';

export interface Project {
    id: string;
    title: string;
    category: 'Residential' | 'Commercial' | 'Cultural' | 'Interior';
    location: string;
    image: string;
    description: string;
    year: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface NavItem {
    label: string;
    href: string;
}