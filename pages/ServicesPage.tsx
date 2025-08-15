import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Page, PublicRoute, CatalogItem } from '../types';
import { motion } from 'framer-motion';
import { ShieldCheckIcon } from '../components/icons/InterfaceIcons';

const CATALOG_KEY = 'nexuspro_catalog';

interface ServicesPageProps {
  onNavigate: (page: Page | PublicRoute | string, payload?: any) => void;
}

const MotionDiv = motion.div as any;

const ServiceCard = ({ service, onNavigate }) => (
    <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
        className="h-full"
    >
        <Card className="h-full flex flex-col">
            <div className="flex items-center mb-3">
                <div className="p-3 rounded-lg bg-[var(--accent-color)]/10 mr-4">
                    {/* In a real app, you might map category to an icon */}
                    <ShieldCheckIcon className="h-6 w-6 text-[var(--accent-color)]" />
                </div>
                <h3 className="text-xl font-bold">{service.name}</h3>
            </div>
            <p className="text-[var(--muted-foreground)] flex-grow">{service.shortDescription}</p>
            <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row gap-2">
                <button
                    onClick={() => onNavigate(`service-detail/${service.slug}`)}
                    className="w-full px-4 py-2 text-sm font-semibold text-[var(--accent-color)] bg-[var(--accent-color)]/10 rounded-md hover:bg-[var(--accent-color)]/20"
                >
                    Ver Detalles
                </button>
                 <button
                    onClick={() => onNavigate('checkout', { item: service, itemType: 'service' })}
                    className="w-full px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] bg-[var(--primary)] rounded-md hover:opacity-90"
                >
                    Contratar
                </button>
            </div>
        </Card>
    </MotionDiv>
);


const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
    const [servicesByCategory, setServicesByCategory] = useState({});

    useEffect(() => {
        const catalogData = localStorage.getItem(CATALOG_KEY);
        if (catalogData) {
            const allItems: CatalogItem[] = JSON.parse(catalogData);
            const services = allItems.filter(item => item.type === 'service' && item.status === 'active');
            
            const groupedServices = services.reduce((acc, service) => {
                (acc[service.category] = acc[service.category] || []).push(service);
                return acc;
            }, {});
            setServicesByCategory(groupedServices);
        }
    }, []);

    return (
        <div className="space-y-8 py-8 px-4 max-w-7xl mx-auto">
            <header>
                <h1 className="text-4xl font-bold font-serif">Nuestros Servicios Legales</h1>
                <p className="text-[var(--muted-foreground)] mt-2 text-lg">Ofrecemos asesoría y representación experta en una amplia gama de áreas legales para proteger sus intereses.</p>
            </header>

            {Object.entries(servicesByCategory).map(([category, services]: [string, any[]]) => (
                <section key={category}>
                    <h2 className="text-2xl font-bold border-b-2 border-[var(--accent-color)] pb-2 mb-6">{category}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map(service => (
                            <ServiceCard key={service.id} service={service} onNavigate={onNavigate} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default ServicesPage;
