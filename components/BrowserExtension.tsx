import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { EDGE_ADDON_URL, extensionContent } from '@/locales/extensionContent';

const badgeStyle: React.CSSProperties = { height: 'auto', padding: '10px 18px', margin: 0, fontSize: '0.85rem', textTransform: 'none', textAlign: 'center' };

export default function BrowserExtension() {
    const { language } = useLanguage();
    const copy = extensionContent[language];

    return (
        <section id="browser" className="section container" style={{ paddingTop: 0, paddingBottom: '3rem' }}>
            <div className="release-card" style={{ maxWidth: '650px', margin: '0 auto', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/assets/browser-extension.webp"
                    alt={copy.title}
                    width={960}
                    height={600}
                    loading="lazy"
                    style={{ display: 'block', width: '100%', height: 'auto' }}
                />
                <div style={{ padding: '24px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{copy.title}</h2>
                    <p style={{ marginBottom: '16px' }}>{copy.text}</p>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                    {EDGE_ADDON_URL ? (
                        <a href={EDGE_ADDON_URL} target="_blank" rel="noopener noreferrer" className="version-badge primary" style={badgeStyle}>{copy.cta}</a>
                    ) : (
                        <span className="version-badge primary" style={badgeStyle}>{copy.soon}</span>
                    )}
                    </div>
                    <p style={{ marginTop: '12px', fontSize: '0.9rem', opacity: 0.8 }}>{copy.more}</p>
                </div>
            </div>
        </section>
    );
}
