import React, { ReactNode } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import RadioWidget from './RadioWidget';
import ScrollReveal from './ScrollReveal';

interface Props {
    children: ReactNode;
    title?: string;
    description?: string;
}

const OG_IMAGE = 'https://cozy-pomodoro-landing.vercel.app/assets/og-image.jpg';
const SITE_URL = 'https://cozy-pomodoro-landing.vercel.app';

const SOFTWARE_APP_JSON_LD = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Cozy Pomodoro: Focus Timer',
    softwareVersion: '1.5.5',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'iOS, Android',
    url: SITE_URL,
    image: OG_IMAGE,
    sameAs: [
        'https://apps.apple.com/app/id6759178972',
        'https://play.google.com/store/apps/details?id=com.fatcatgamestudio.cozypomodoro',
    ],
    description:
        'A cozy Pomodoro focus timer with Lo-Fi music, independent ambient rain & fireplace mixer, aesthetic anime themes, home screen widgets, and Lock Screen Live Activities. No ads.',
    offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
    },
    featureList: [
        'Pomodoro focus and break timer',
        'Dual audio mixer: Lo-Fi music + independent ambient soundscapes',
        'Aesthetic Anime Lo-Fi & cozy landscape themes',
        'Home screen widgets and iOS Lock Screen Live Activities',
        'Cloud sync across devices and zero ads',
    ],
};

export default function Layout({
    children,
    title = 'Cozy Pomodoro: Focus Timer, Lo-Fi Music & Widgets',
    description = 'Stay focused with Cozy Pomodoro: calm study timer, Lo-Fi music + ambient rain mixer, aesthetic anime themes, Live Activities, and zero ads.',
}: Props) {
    const router = useRouter();
    const cleanPath = (router.asPath || '/').split('?')[0].split('#')[0];
    const canonicalUrl = cleanPath === '/' ? SITE_URL : `${SITE_URL}${cleanPath}`;

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta
                    name="keywords"
                    content="pomodoro timer, focus timer, study timer, lofi music, ambient rain, aesthetic pomodoro, anime lofi scenes, live activities, home screen widgets, no ads, cozy pomodoro"
                />
                <meta name="robots" content="index, follow" />
                <meta name="theme-color" content="#141B2D" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.png" />
                <link rel="canonical" href={canonicalUrl} />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:image" content={OG_IMAGE} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:site_name" content="Cozy Pomodoro" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content={OG_IMAGE} />

                {/* Structured Data (SEO / ASO App Discovery) */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(SOFTWARE_APP_JSON_LD),
                    }}
                />
            </Head>
            <ScrollReveal />
            <main>{children}</main>
            <RadioWidget />
        </>
    );
}
