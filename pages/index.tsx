import Head from "next/head";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ReleaseNotes from "@/components/ReleaseNotes";
import BrowserExtension from "@/components/BrowserExtension";
import Features from "@/components/Features";
import ThemeStore from "@/components/ThemeStore";
import StudioApps from "@/components/StudioApps";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <Layout title={t('meta_title')} description={t('meta_desc')}>
      <Hero />
      <ReleaseNotes />
      <BrowserExtension />
      <Features />
      <ThemeStore />
      <StudioApps />
      <FAQ />
      <Footer />
    </Layout>
  );
}
