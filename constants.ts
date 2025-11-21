import { Project, Service, NavItem } from './types';

export const NAVIGATION: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Services', href: '/services' },
];

export const PROJECTS: Project[] = [
    {
        id: '1',
        title: 'Villa Blanche',
        category: 'Residential',
        location: 'Hydra, Algiers',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2000&auto=format&fit=crop',
        description: 'A contemporary reinterpretation of the Casbah’s whitewashed aesthetics, featuring an internal courtyard and modern mashrabiya shading.',
        year: '2023'
    },
    {
        id: '2',
        title: 'Oran Bay Tower',
        category: 'Commercial',
        location: 'Oran, Algeria',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
        description: 'A 45-story glass monolith overlooking the Mediterranean, designed with seismic resilience and wind-sculpted aerodynamics.',
        year: '2024'
    },
    {
        id: '3',
        title: 'The Golden Oasis',
        category: 'Cultural',
        location: 'Timimoun, Sahara',
        image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?q=80&w=2000&auto=format&fit=crop',
        description: 'A luxury eco-resort built from compressed earth blocks, seamlessly blending into the red dunes of the Algerian desert.',
        year: '2022'
    },
    {
        id: '4',
        title: 'Constantine Arts Center',
        category: 'Cultural',
        location: 'Constantine, Algeria',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2000&auto=format&fit=crop',
        description: 'Perched on the edge of the Rhumel Gorge, this structure uses cantilevered limestone volumes to mimic the surrounding cliffs.',
        year: '2023'
    },
    {
        id: '5',
        title: 'Numidia Headquarters',
        category: 'Interior',
        location: 'Bab Ezzouar, Algiers',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop',
        description: 'An avant-garde office space for a leading energy firm, utilizing local marble and smart-glass technology.',
        year: '2021'
    },
    {
        id: '6',
        title: 'Zighoud Penthouse',
        category: 'Residential',
        location: 'Algiers Centre',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
        description: 'Renovation of a French colonial era apartment, fusing Haussmannian elegance with minimalist Berber textures.',
        year: '2024'
    }
];

export const COMPANY_DETAILS = {
    address: "18 Boulevard Sidi Yahia, Hydra, Algiers, Algeria",
    email: "contact@zenith-dz.com",
    phone: "+213 (0) 21 55 99 00"
};