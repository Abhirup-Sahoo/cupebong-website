import React from 'react';
import { Layout } from './components/layout/Layout';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { PawFriendlyPage } from './pages/PawFriendlyPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

function PageSwitch() {
  const { path } = useRouter();

  switch (path) {
    case '/menu':
      return <MenuPage />;
    case '/our-story':
      return <OurStoryPage />;
    case '/paw-friendly':
      return <PawFriendlyPage />;
    case '/gallery':
      return <GalleryPage />;
    case '/contact':
      return <ContactPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <PageSwitch />
      </Layout>
    </RouterProvider>
  );
}
