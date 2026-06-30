Build a modern, professional, SEO-optimized corporate website for "Mahalaxmi Electrical Industry", a Delhi-based company specializing in Electrical Motors and Pumps and serving customers across India for more than 30 years.

Tech Stack:

* React.js (latest stable version)
* React Router DOM for routing
* Tailwind CSS for styling
* Vite for build tooling
* Framer Motion for animations
* React Icons / Lucide React for icons

Website Goal:
Create a professional industrial/corporate website that establishes trust, showcases products and services, generates enquiries, and improves online visibility.

Pages Required:

1. Home Page



2. About Us Page



3. Products Page



4. Services Page


5. Contact Page


6. Blog Page


7. Enquiry Form Page


8. Enquiry Management Table Page (Admin Dashboard)



Design Requirements:

* Modern industrial corporate theme
* Clean minimalist UI
* Premium professional appearance
* Responsive design (Mobile, Tablet, Desktop)
* Consistent color palette:

  * Primary: white 
  * Secondary: Electric Blue
  * Accent: black 
  * Neutral grays and white
* Smooth animations
* High accessibility standards
* Fast loading performance

React Architecture:

* Feature-based folder structure
* Reusable component architecture
* Custom hooks where necessary
* Shared layout system
* Error boundaries
* Context API only if needed
* Type-safe component patterns

Performance Optimizations:

1. Code Splitting

* Use React.lazy()
* Dynamic imports for all pages
* Route-based splitting

2. Lazy Loading

* Lazy load images
* Lazy load heavy components
* Lazy load blog content

3. Memoization

* React.memo for reusable UI components
* useMemo for expensive filtering/searching
* useCallback for event handlers

4. Tree Shaking

* Import only required libraries/modules
* Optimize bundle size

5. Virtual DOM Optimization

* Proper component hierarchy
* Avoid unnecessary re-renders

6. Reconciliation Optimization

* Stable component structure
* Efficient state management

7. Keys

* Proper unique keys for all lists and tables

8. React Fiber & Concurrent Features

* Use React 18 createRoot()
* Use useTransition where appropriate
* Use Suspense for lazy loaded routes

9. Hydration Ready Structure

* Organize code so future migration to Next.js SSR is easy

SEO Requirements:

* SEO-friendly URLs
* Meta titles
* Meta descriptions
* Open Graph tags
* Structured data support
* Sitemap-ready architecture
* Blog SEO optimization

Accessibility:

* Semantic HTML
* ARIA labels
* Keyboard navigation
* Color contrast compliance
* Screen reader compatibility

Folder Structure:

src/
├── components/
│   ├── common/
│   ├── layout/
│   ├── forms/
│   └── ui/
├── pages/
│   ├── Home/
│   ├── About/
│   ├── Products/
│   ├── Services/
│   ├── Contact/
│   ├── Blog/
│   ├── EnquiryForm/
│   └── Admin/
├── hooks/
├── routes/
├── assets/
├── data/
├── utils/
├── services/
├── context/
└── App.jsx

Deliverables:

* Complete React + Tailwind project structure
* Responsive UI components
* Routing implementation
* Sample product data
* Sample blog data
* SEO-ready setup
* Production-ready architecture
* Clean and maintainable codebase suitable for a professional industrial company website.
