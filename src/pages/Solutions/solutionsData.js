export const solutionPages = [
  {
    slug: 'easysoft-erp',
    title: 'Easysoft ERP',
    subtitle: 'Enterprise Resource Planning',
    hero:
      'Our flagship enterprise resource planning system built for complex business operations. Manage inventory, sales, accounting, and customer relationships in one unified platform.',
    features: [
      'Complete inventory management with multi-location support',
      'Point of sale & order processing',
      'Integrated accounting & financial reporting',
      'Customer relationship management (CRM)',
    ],
    stats: ['10,000+ Active Users', '1M+ Transactions/Day', '99.9% Uptime'],
  },
  {
    slug: 'web-app-development',
    title: 'Web & App Development',
    subtitle: 'Digital Experiences',
    hero:
      'Custom websites, mobile applications, and e-commerce solutions designed to enhance your digital presence and drive customer engagement.',
    features: [
      'Custom web application development',
      'Mobile apps for iOS & Android',
      'E-commerce platform development',
      'API integrations & automation',
    ],
    stats: ['500+ Projects Delivered', '25+ Technologies', '98% Client Satisfaction'],
  },
  {
    slug: 'marketing-services',
    title: 'Marketing Services',
    subtitle: 'Growth & Visibility',
    hero:
      'Strategic digital marketing including SEO, SEM, social media management, and content creation to grow your brand visibility and drive conversions.',
    features: [
      'Search Engine Optimization (SEO)',
      'Pay-per-click advertising (SEM)',
      'Social media management',
      'Content marketing & copywriting',
    ],
    stats: ['150% Avg. Traffic Increase', '1,000+ Campaigns Managed', '3x ROI Improvement'],
  },
  {
    slug: 'cad-design',
    title: 'CAD Design',
    subtitle: '3D Design and Rendering',
    hero:
      'Professional computer-aided design services for product visualization, technical drawings, and manufacturing specifications.',
    features: [
      '3D product modeling & rendering',
      'Technical drawings & blueprints',
      'Manufacturing specifications',
      'Product visualization',
    ],
    stats: ['5,000+ Designs Created', '15+ Industries Served', '48hrs Turnaround Time'],
  },
  {
    slug: 'back-office-services',
    title: 'Back Office Services',
    subtitle: 'Operational Excellence',
    hero:
      'Comprehensive support including accounting, bookkeeping, sales administration, and operational management to streamline your business.',
    features: [
      'Full-service accounting & bookkeeping',
      'Payroll processing',
      'Sales administration',
      'Data entry & management',
    ],
    stats: ['500+ Hours Saved/Month', '40% Cost Reduction', '99.9% Accuracy Rate'],
  },
]

export const findSolutionBySlug = (slug) => solutionPages.find((item) => item.slug === slug)
