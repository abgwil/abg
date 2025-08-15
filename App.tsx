import React, { useState, useMemo, useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import PublicLayout from './components/layout/PublicLayout';
import EditorLayout from './components/layout/EditorLayout';

// Main App Pages
import DashboardPage from './pages/DashboardPage';
import CrmPage from './pages/CrmPage';
import AutomationsPage from './pages/AutomationsPage';
import ChatbotsPage from './pages/ChatbotsPage';
import PublisherPage from './pages/PublisherPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import VrArLabPage from './pages/VrArLabPage';
import SitesPage from './pages/SitesPage';
import FinancialsPage from './pages/FinancialsPage';
import DatabasePage from './pages/DatabasePage';
import SiteEditorPage from './pages/SiteEditorPage';
import CourseEditorPage from './pages/CourseEditorPage';
import ManageCoursesPage from './pages/ManageCoursesPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import AssistantsPage from './pages/AssistantsPage';
import ProjectsPage from './pages/ProjectsPage';
import ClientCasesPage from './pages/ClientCasesPage';
import CreditsPage from './pages/CreditsPage';
import ContentStudioPage from './pages/ContentStudioPage';
import SalesPage from './pages/SalesPage';
import MediaPage from './pages/MediaPage';
import { DocumentsPage } from './pages/DocumentsPage';
import CampaignsPage from './pages/CampaignsPage';
import ConversationsPage from './pages/ConversationsPage';
import CalendarPage from './pages/CalendarPage';
import FormsPage from './pages/FormsPage';
import FormEditorPage from './pages/FormEditorPage';
import FormSubmissionsPage from './pages/FormSubmissionsPage';
import CatalogPage from './pages/CatalogPage';
import WebsiteEditorPage from './pages/WebsiteEditorPage';
import UsersPage from './pages/UsersPage';
import AffiliatesPage from './pages/AffiliatesPage';
import GamesPage from './pages/GamesPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ForumPage from './pages/ForumPage';
import CheckoutPage from './pages/CheckoutPage';
import ProductsPage from './pages/ProductsPage';
import MyCoursesPage from './pages/MyCoursesPage';
import MyPurchasesPage from './pages/MyPurchasesPage';


// Public Pages
import HomePage from './pages/HomePage';
import PlansPage from './pages/PlansPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import ContactPage from './pages/ContactPage';
import EbooksPage from './pages/EbooksPage';
import RewardsPage from './pages/RewardsPage';
import ConsultationsPage from './pages/ConsultationsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import { CreditProvider } from './context/CreditContext';
import { TokenProvider } from './context/TokenContext';
import { UserRole, CatalogItem, Product, Service, Course, Page, PublicRoute, Branch, LegalService, Appointment } from './types';
import { legalServices } from './data/servicesData';

const branches: Branch[] = [
  { id: 'main', name: 'Oficina Principal Ibarra' },
  { id: 'secondary', name: 'Sucursal Quito' },
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(window.location.hash.replace('#/', '') || 'home');
  const [currentBranch, setCurrentBranch] = useState<Branch>(branches[0]);
  const [navigationPayload, setNavigationPayload] = useState<any>(null);
  const [userRole, setUserRole] = useState<UserRole>('client');

  const publicRoutes = ['home', 'plans', 'login', 'register', 'contact', 'services', 'service-detail', 'blog', 'blog-post', 'checkout', 'catalogo', 'ebooks', 'courses', 'course-detail', 'forum', 'games', 'calendar', 'consultas', 'privacy-policy', 'terms-of-service'];
  const clientRoutes = ['dashboard', 'documents', 'projects', 'calendar', 'my-courses', 'my-purchases', 'credits', 'settings', 'services', 'courses', 'catalogo', 'checkout', 'plans', 'games', 'forum', 'contact', 'affiliates', 'course-detail'];
  const adminRoutes = [
      'dashboard', 'crm', 'users', 'conversations', 'calendar', 'sales',
      'automations', 'chatbots', 'publisher', 'content-studio', 'campaigns',
      'sites', 'forms', 'media', 'database', 'products',
      'documents', 'analytics', 'financials', 'projects', 'credits', 'affiliates', 'settings', 
      'form-editor', 'form-submissions', 'site-editor', 'course-editor', 'website-editor', 'vrar'
  ];

  // --- ONE-TIME DATA MIGRATION TO UNIFIED CATALOG ---
  useEffect(() => {
    const migrationKey = 'nexuspro_catalog_migrated_v7'; // Bumped version for new migration
    const hasMigrated = localStorage.getItem(migrationKey);

    if (!hasMigrated) {
        console.log("Performing one-time data migration to unified catalog...");
        let unifiedCatalog: CatalogItem[] = JSON.parse(localStorage.getItem('nexuspro_catalog') || '[]');

        // 1. Migrate Products & Services from OLD DatabasePage format
        const dbCollections = JSON.parse(localStorage.getItem('nexuspro_database_collections') || '[]');
        const productsCollection = dbCollections.find(c => c.id === 'products');
        if (productsCollection) {
            productsCollection.data.forEach((p: Product) => {
                if (!unifiedCatalog.some(item => item.id === p.id)) {
                    const isEbook = p.category?.toLowerCase() === 'libros';
                    unifiedCatalog.push({
                        id: p.id,
                        type: isEbook ? 'ebook' : 'product',
                        name: p.name,
                        description: p.description,
                        price: p.price,
                        status: p.status,
                        category: p.category,
                        imageUrl: p.imageUrl,
                        stock: p.stock,
                    });
                }
            });
        }
        const servicesCollection = dbCollections.find(c => c.id === 'services');
        if (servicesCollection) {
            servicesCollection.data.forEach((s: Service) => {
                if (!unifiedCatalog.some(item => item.id === s.id)) {
                    unifiedCatalog.push({
                        id: s.id,
                        type: 'service',
                        name: s.name,
                        description: s.description,
                        price: s.price,
                        status: s.status,
                        category: 'Servicios',
                        imageUrl: s.imageUrl,
                        duration: s.duration,
                        color: s.color,
                    });
                }
            });
        }
        
        // 2. Migrate Courses from ManageCoursesPage
        const courses = JSON.parse(localStorage.getItem('nexuspro_courses') || '[]');
        courses.forEach((c: Course) => {
            if (!unifiedCatalog.some(item => item.id === c.id)) { // Avoid duplicates if already in DB
                unifiedCatalog.push({
                    id: c.id,
                    type: 'course',
                    name: c.title,
                    description: c.description,
                    price: c.price,
                    status: 'active', // Default status
                    category: 'Cursos',
                    imageUrl: c.imageUrl,
                    modules: c.modules,
                });
            }
        });

        // 3. Migrate from hardcoded legalServices data
        legalServices.forEach((s: LegalService) => {
            if (!unifiedCatalog.some(item => item.id === s.id)) {
                 unifiedCatalog.push({
                    id: s.id,
                    type: 'service',
                    name: s.title,
                    slug: s.slug,
                    description: s.shortDescription,
                    shortDescription: s.shortDescription,
                    longDescription: s.longDescription,
                    keyPoints: s.keyPoints,
                    price: s.price,
                    status: 'active',
                    category: s.category,
                    imageUrl: 'https://images.unsplash.com/photo-1589216532372-1c2a36790039?q=80&w=800', // Placeholder image
                });
            }
        });
        
        // --- ADD SAMPLE COURSE WITH MODULES ---
        const sampleCourse: CatalogItem = {
            id: 'sample_course_1',
            type: 'course',
            name: 'Curso de Introducción al Derecho Digital',
            description: 'Aprende los fundamentos del derecho en el entorno digital, incluyendo propiedad intelectual, privacidad de datos y ciberseguridad.',
            price: 79.99,
            status: 'active',
            category: 'Cursos',
            imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800',
            modules: [
                {
                    id: 'mod_1',
                    title: 'Módulo 1: Fundamentos',
                    lessons: [
                        { id: 'les_1_1', title: '¿Qué es el Derecho Digital?', type: 'video', content: 'https://youtube.com/embed/...' },
                        { id: 'les_1_2', title: 'Conceptos Clave de Privacidad', type: 'text', content: 'La privacidad de datos se refiere a...' },
                        { id: 'les_1_3', title: 'Introducción a la Propiedad Intelectual', type: 'pdf', content: '/docs/pi.pdf' }
                    ]
                },
                {
                    id: 'mod_2',
                    title: 'Módulo 2: Ciberseguridad y Delitos Informáticos',
                    lessons: [
                        { id: 'les_2_1', title: 'Tipos de Delitos Informáticos', type: 'video', content: 'https://youtube.com/embed/...' },
                        { id: 'les_2_2', title: 'Marco Legal en Ecuador', type: 'text', content: 'La legislación ecuatoriana contempla...' }
                    ]
                }
            ]
        };
        if (!unifiedCatalog.some(item => item.id === sampleCourse.id)) {
            unifiedCatalog.push(sampleCourse);
        }

        // --- ADD SAMPLE MASTERCLASS ---
        const sampleMasterclass: CatalogItem = {
            id: 'masterclass_1',
            type: 'masterclass',
            name: 'Masterclass: Defensa en Flagrancia',
            description: 'Aprende las estrategias clave para actuar de manera efectiva durante una detención en flagrancia. Video grabado con recursos descargables.',
            price: 29.99,
            status: 'active',
            category: 'Cursos',
            imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800',
            modules: [
                {
                    id: 'mc_mod_1',
                    title: 'Contenido de la Masterclass',
                    lessons: [
                        { id: 'mc_les_1_1', title: 'Video Principal', type: 'video', content: 'https://youtube.com/embed/...' },
                        { id: 'mc_les_1_2', title: 'Guía Rápida (PDF)', type: 'pdf', content: '/docs/guia-flagrancia.pdf' },
                        { id: 'mc_les_1_3', title: 'Checklist de Actuación', type: 'pdf', content: '/docs/checklist-flagrancia.pdf' }
                    ]
                }
            ]
        };
        if (!unifiedCatalog.some(item => item.id === sampleMasterclass.id)) {
            unifiedCatalog.push(sampleMasterclass);
        }

        // --- ADD NEW SAMPLE DATA AS PER REQUEST ---
        const sampleConsultations: CatalogItem[] = [
            {
                id: "consulta-civil-rapida",
                type: 'consulta',
                name: "Consulta Rápida Civil",
                description: "Asesoría inmediata sobre temas civiles como deudas, arrendamientos, e incumplimientos contractuales.",
                category: "Derecho Civil",
                price: 25.00,
                status: 'active',
                isFeatured: false,
                imageUrl: 'https://images.unsplash.com/photo-1505664194779-8beace7a2044?q=80&w=800',
                durationText: "30 minutos",
                attention: {
                    modalities: ["chat", "videollamada", "correo"],
                    canSchedule: true,
                }
            },
            {
                id: "consulta-penal-emergencia",
                type: 'consulta',
                name: "Consulta Penal de Emergencia",
                description: "Atención legal prioritaria en casos de flagrancia, detención, y otros delitos penales urgentes que requieren acción inmediata.",
                category: "Derecho Penal",
                price: 40.00,
                status: 'active',
                isFeatured: true,
                imageUrl: 'https://images.unsplash.com/photo-1605499242522-f4a813837059?q=80&w=800',
                durationText: "45 minutos",
                attention: {
                    modalities: ["videollamada", "presencial"],
                    canSchedule: true,
                }
            }
        ];
        
        const sampleEbook: CatalogItem = {
            id: 'ebook-autodefensa-legal',
            type: 'ebook',
            name: 'Guía de Autodefensa Legal Urbana',
            description: 'Un manual práctico con estrategias y conocimientos esenciales para navegar situaciones legales comunes en el entorno urbano.',
            price: 14.99,
            status: 'active',
            category: 'Libros',
            imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800'
        };

        const sampleProduct: CatalogItem = {
             id: 'producto-kit-legal',
             type: 'product',
             name: 'Kit de Primeros Auxilios Legales',
             description: 'Una caja con documentos y guías esenciales pre-impresos para enfrentar emergencias legales inesperadas.',
             price: 35.00,
             status: 'active',
             category: 'Productos Físicos',
             imageUrl: 'https://images.unsplash.com/photo-1586528116311-06924297d266?q=80&w=800',
             stock: 50
        };

        [...sampleConsultations, sampleEbook, sampleProduct].forEach(item => {
             if (!unifiedCatalog.some(existing => existing.id === item.id)) {
                unifiedCatalog.push(item);
            }
        });

        // 4. Save the new unified catalog
        localStorage.setItem('nexuspro_catalog', JSON.stringify(unifiedCatalog));
        
        // --- ADD SAMPLE APPOINTMENTS ---
        const sampleAppointments: Appointment[] = [
            {
                id: 'appt_1',
                contactName: 'Juan Pérez',
                serviceId: 'penal',
                dateTime: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
                status: 'confirmed',
                modality: 'virtual'
            },
            {
                id: 'appt_2',
                contactName: 'María Gómez',
                serviceId: 'civil',
                dateTime: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
                status: 'pending',
                modality: 'presencial'
            }
        ];
        localStorage.setItem('nexuspro_appointments', JSON.stringify(sampleAppointments));
        
        // --- ADD SAMPLE PURCHASES AND PROGRESS FOR THE COURSE ---
        let userPurchases = JSON.parse(localStorage.getItem('user_purchases') || '[]');
        const itemsToPurchase = [sampleCourse, sampleEbook, sampleMasterclass];
        let purchasesUpdated = false;

        itemsToPurchase.forEach(item => {
            if (item && !userPurchases.some(p => p.itemId === item.id)) {
                userPurchases.push({
                    id: `purchase_${item.id}_${Date.now()}`,
                    itemId: item.id,
                    itemType: item.type,
                    itemName: item.name,
                    amount: item.price,
                    purchaseDate: new Date().toISOString(),
                    paymentMethod: 'Card',
                });
                purchasesUpdated = true;
            }
        });
        
        if (purchasesUpdated) {
            localStorage.setItem('user_purchases', JSON.stringify(userPurchases));
        }


        const userProgress = JSON.parse(localStorage.getItem('nexuspro_user_progress') || '[]');
        if (!userProgress.some(p => p.courseId === 'sample_course_1')) {
            userProgress.push({
                userId: 'client', // Assuming a default client user
                courseId: 'sample_course_1',
                completedLessons: ['les_1_1', 'les_1_2']
            });
            localStorage.setItem('nexuspro_user_progress', JSON.stringify(userProgress));
        }
        
        // --- Initialize Orders Collection for Sales ---
        if (!localStorage.getItem('nexuspro_orders')) {
            localStorage.setItem('nexuspro_orders', JSON.stringify([]));
        }

        // 5. Mark migration as complete
        localStorage.setItem(migrationKey, 'true');
        console.log(`Migration complete. ${unifiedCatalog.length} items in unified catalog. Sample data added.`);
    }
  }, []);


  useEffect(() => {
    const handleHashChange = () => {
      const newRoute = window.location.hash.replace('#/', '') || 'home';
      setCurrentRoute(newRoute);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    const page = currentRoute.split('/')[0];
    const publicAppRoutes = ['login', 'register'];

    if (isLoggedIn && publicAppRoutes.includes(page)) {
      window.location.hash = '/dashboard';
    }
  }, [isLoggedIn, currentRoute]);

  const handleLogin = (email?: string) => {
    if (email && email.toLowerCase().startsWith('admin')) {
        setUserRole('admin');
    } else {
        setUserRole('client');
    }
    setIsLoggedIn(true);
    window.location.hash = '/dashboard';
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('client');
    window.location.hash = '/home';
  };
  
  const handleNavigate = (newPage: Page | PublicRoute | string, payload?: any) => {
    if (payload) {
      setNavigationPayload(payload);
    } else {
      setNavigationPayload(null);
    }
    window.location.hash = '/' + newPage;
  };
  
  const clearNavigationPayload = () => setNavigationPayload(null);

  const renderContent = () => {
    const [page, routeParam] = currentRoute.split('/');

    if (!isLoggedIn) {
        if (publicRoutes.includes(page)) {
            let publicComponent;
            switch (page) {
                case 'home': publicComponent = <HomePage onNavigate={handleNavigate} />; break;
                case 'plans': publicComponent = <PlansPage onNavigate={handleNavigate} />; break;
                case 'login': publicComponent = <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />; break;
                case 'register': publicComponent = <RegistrationPage onRegister={() => handleLogin()} onNavigate={handleNavigate} />; break;
                case 'contact': publicComponent = <ContactPage />; break;
                case 'checkout': publicComponent = <CheckoutPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
                case 'services': publicComponent = <ServicesPage onNavigate={handleNavigate} />; break;
                case 'service-detail': publicComponent = <ServiceDetailPage slug={routeParam} onNavigate={handleNavigate} />; break;
                case 'blog': publicComponent = <BlogPage onNavigate={handleNavigate} />; break;
                case 'blog-post': publicComponent = <BlogPostPage slug={routeParam} onNavigate={handleNavigate} />; break;
                case 'catalogo': publicComponent = <CatalogPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
                case 'ebooks': publicComponent = <EbooksPage onNavigate={handleNavigate} />; break;
                case 'consultas': publicComponent = <ConsultationsPage onNavigate={handleNavigate} />; break;
                case 'calendar': publicComponent = <CalendarPage onNavigate={handleNavigate} isLoggedIn={isLoggedIn} userRole={userRole} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
                case 'courses': publicComponent = <CoursesPage onNavigate={handleNavigate} />; break;
                case 'course-detail': publicComponent = <CourseDetailPage slug={routeParam} onNavigate={handleNavigate} isLoggedIn={isLoggedIn} learningMode={false}/>; break;
                case 'games': publicComponent = <GamesPage isLoggedIn={isLoggedIn} onNavigate={handleNavigate} />; break;
                case 'forum': publicComponent = <ForumPage />; break;
                case 'privacy-policy': publicComponent = <PrivacyPolicyPage />; break;
                case 'terms-of-service': publicComponent = <TermsOfServicePage />; break;
                default:
                    window.location.hash = '/home';
                    return <HomePage onNavigate={handleNavigate} />;
            }
            return <PublicLayout isLoggedIn={isLoggedIn} onLogout={handleLogout} onNavigate={handleNavigate}>{publicComponent}</PublicLayout>;
        } else {
             window.location.hash = '/login';
             return <PublicLayout isLoggedIn={isLoggedIn} onLogout={handleLogout} onNavigate={handleNavigate}><LoginPage onLogin={handleLogin} onNavigate={handleNavigate} /></PublicLayout>;
        }
    }

    // User is Logged In
    let mainComponent;
    let allowedRoutes = userRole === 'admin' ? adminRoutes : clientRoutes;

    if (!allowedRoutes.includes(page)) {
        window.location.hash = '/dashboard';
        return null;
    }

    switch (page) {
        // Shared but different views
        case 'dashboard':
            mainComponent = userRole === 'admin' ? <AnalyticsPage /> : <DashboardPage onNavigate={handleNavigate} />;
            break;
        case 'projects':
            mainComponent = userRole === 'admin' ? <ProjectsPage /> : <ClientCasesPage />;
            break;
        case 'documents':
            mainComponent = <DocumentsPage userRole={userRole} onNavigate={handleNavigate} />;
            break;
        case 'affiliates': mainComponent = <AffiliatesPage userRole={userRole} />; break;

        // Shared
        case 'calendar': mainComponent = <CalendarPage onNavigate={handleNavigate} isLoggedIn={isLoggedIn} userRole={userRole} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
        case 'settings': mainComponent = <SettingsPage branches={branches} />; break;
        case 'credits': mainComponent = <CreditsPage />; break;
        case 'services': mainComponent = <ServicesPage onNavigate={handleNavigate} />; break;
        case 'courses': mainComponent = <CoursesPage onNavigate={handleNavigate} />; break;
        case 'catalogo': mainComponent = <CatalogPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
        case 'checkout': mainComponent = <CheckoutPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
        case 'course-detail': mainComponent = <CourseDetailPage slug={routeParam} onNavigate={handleNavigate} isLoggedIn={isLoggedIn} learningMode={true} />; break;
        case 'games': mainComponent = <GamesPage isLoggedIn={isLoggedIn} onNavigate={handleNavigate} />; break;


        // Client Only Pages
        case 'my-courses': mainComponent = <MyCoursesPage onNavigate={handleNavigate} />; break;
        case 'my-purchases': mainComponent = <MyPurchasesPage />; break;

        // Admin Only Pages
        case 'crm': mainComponent = <CrmPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
        case 'users': mainComponent = <UsersPage />; break;
        case 'conversations': mainComponent = <ConversationsPage onNavigate={handleNavigate} navigationPayload={navigationPayload} clearNavigationPayload={clearNavigationPayload} />; break;
        case 'sales': mainComponent = <SalesPage />; break;
        case 'automations': mainComponent = <AutomationsPage />; break;
        case 'chatbots': mainComponent = <ChatbotsPage />; break;
        case 'publisher': mainComponent = <PublisherPage />; break;
        case 'content-studio': mainComponent = <ContentStudioPage />; break;
        case 'campaigns': mainComponent = <CampaignsPage onNavigate={handleNavigate} />; break;
        case 'sites': mainComponent = <SitesPage onNavigate={handleNavigate} />; break;
        case 'products': mainComponent = <ProductsPage onNavigate={handleNavigate} />; break;
        case 'forms': mainComponent = <FormsPage onNavigate={handleNavigate} />; break;
        case 'media': mainComponent = <MediaPage />; break;
        case 'database': mainComponent = <DatabasePage />; break;
        case 'analytics': mainComponent = <AnalyticsPage />; break;
        case 'financials': mainComponent = <FinancialsPage />; break;
        case 'vrar': mainComponent = <VrArLabPage />; break;

        // Editor Routes (Full screen layout)
        case 'site-editor': return <EditorLayout><SiteEditorPage siteId={routeParam} onNavigate={handleNavigate} /></EditorLayout>;
        case 'course-editor': return <EditorLayout><CourseEditorPage courseId={routeParam} onNavigate={handleNavigate} /></EditorLayout>;
        case 'form-editor': return <EditorLayout><FormEditorPage formId={routeParam} onNavigate={handleNavigate} /></EditorLayout>;
        case 'website-editor': return <EditorLayout><WebsiteEditorPage siteId={routeParam} onNavigate={handleNavigate} /></EditorLayout>;
        case 'form-submissions': return <EditorLayout><FormSubmissionsPage formId={routeParam} onNavigate={handleNavigate} /></EditorLayout>;
            
        default:
             window.location.hash = '/dashboard';
             return null;
    }

    return (
        <MainLayout
            currentPage={page as Page}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            branches={branches}
            currentBranch={currentBranch}
            setCurrentBranch={setCurrentBranch}
            userRole={userRole}
        >
            {mainComponent}
        </MainLayout>
    );
  };

  return (
    <CreditProvider>
      <TokenProvider>
        {renderContent()}
      </TokenProvider>
    </CreditProvider>
  );
};

export default App;