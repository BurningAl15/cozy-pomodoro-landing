import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { releaseNotes154 } from '@/locales/productContent';

export default function ReleaseNotes() {
    const { t, language } = useLanguage();
    const release = releaseNotes154[language];
    const [isOpen, setIsOpen] = React.useState<boolean>(true);

    return (
        <section className="section container release-notes-section" style={{ paddingTop: 0, paddingBottom: '3rem' }}>
            <div className="reveal active" style={{ maxWidth: '650px', margin: '0 auto' }}>
                {/* v1.5.4 Section */}
                <div className="release-card">
                    <motion.div
                        className={`release-header ${isOpen ? 'active' : ''}`}
                        onClick={() => setIsOpen(!isOpen)}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                    >
                        <div className="release-title">
                            <span className="release-emoji">✨</span>
                            <span className="release-title-text">{release.title}</span>
                            <span className="version-badge primary">{t('version_badge')}</span>
                        </div>
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ChevronDown size={20} />
                        </motion.div>
                    </motion.div>

                    <AnimatePresence initial={false}>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                style={{ overflow: 'hidden' }}
                            >
                                <div className="release-content">
                                    <ul className="release-list">
                                        {release.items.map((item, i) => (
                                            <motion.li
                                                key={i}
                                                className="release-item"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.08 }}
                                            >
                                                <div className="release-item-text">
                                                    <span>{item}</span>
                                                </div>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
