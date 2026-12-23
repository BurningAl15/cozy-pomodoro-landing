export type SiteLocale = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ja' | 'ko';

export const priceDisclosure: Record<SiteLocale, string> = {
    en: 'Optional individual themes, packs & Cozy Pass — check local pricing in the App Store or Google Play.',
    es: 'Temas individuales, packs y Cozy Pass opcional — consulta los precios locales en App Store o Google Play.',
    fr: 'Thèmes individuels, packs et Cozy Pass en option — consultez les prix locaux sur l’App Store ou Google Play.',
    de: 'Optionale Einzel-Themes, Pakete & Cozy Pass — lokale Preise im App Store oder bei Google Play ansehen.',
    it: 'Temi singoli, pacchetti e Cozy Pass opzionale — controlla i prezzi locali su App Store o Google Play.',
    pt: 'Temas individuais, pacotes e Cozy Pass opcional — consulte os preços locais na App Store ou no Google Play.',
    ja: '個別のテーマ・パックと任意のCozy Passをご用意。地域別の価格はApp StoreまたはGoogle Playでご確認ください。',
    ko: '개별 테마, 팩 및 선택형 Cozy Pass 제공 — 지역별 가격은 App Store 또는 Google Play에서 확인하세요.',
};

export const releaseNotes154: Record<SiteLocale, { title: string; items: string[] }> = {
    en: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'New Anime Lo-Fi collection: Tokyo Midnight, Kyoto Cafe, Starry Train & Rainy Bookshop — available individually, as a pack, or with optional Cozy Pass.',
            'Available across iOS, Android & macOS with cloud sync, Lock Screen Live Activities, and home screen widgets.',
            'Full support for 8 languages: English, Spanish, French, German, Italian, Portuguese, Japanese & Korean.',
            'Dual audio mixer (Lo-Fi radio + independent ambient rain, fireplace & wind) plus a 3-day free trial on your chosen premium theme.',
        ],
    },
    es: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'Nueva colección Anime Lo-Fi: Tokyo Midnight, Kyoto Cafe, Starry Train y Rainy Bookshop — disponible individualmente, en pack o con Cozy Pass opcional.',
            'Disponible en iOS, Android y macOS con sincronización en la nube, Live Activities en pantalla bloqueada y widgets.',
            'Soporte completo en 8 idiomas: español, inglés, francés, alemán, italiano, portugués, japonés y coreano.',
            'Mezclador de audio dual (radio Lo-Fi + lluvia, chimenea y viento independientes) y prueba gratis de 3 días en el tema premium que elijas.',
        ],
    },
    fr: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'Nouvelle collection Anime Lo-Fi : Tokyo Midnight, Kyoto Cafe, Starry Train et Rainy Bookshop — disponible à l’unité, en pack ou avec Cozy Pass en option.',
            'Disponible sur iOS, Android et macOS avec synchronisation cloud, Live Activities sur l’écran verrouillé et widgets.',
            'Prise en charge complète de 8 langues : français, anglais, espagnol, allemand, italien, portugais, japonais et coréen.',
            'Mixeur audio double (radio Lo-Fi + pluie, cheminée et vent indépendants) et essai gratuit de 3 jours sur un thème premium.',
        ],
    },
    de: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'Neue Anime-Lo-Fi-Kollektion: Tokyo Midnight, Kyoto Cafe, Starry Train & Rainy Bookshop — einzeln, im Paket oder mit optionalem Cozy Pass.',
            'Verfügbar für iOS, Android & macOS mit Cloud-Sync, Sperrbildschirm-Live-Activities und Startbildschirm-Widgets.',
            'Volle Unterstützung für 8 Sprachen: Deutsch, Englisch, Spanisch, Französisch, Italienisch, Portugiesisch, Japanisch & Koreanisch.',
            'Dual-Audiomixer (Lo-Fi-Radio + unabhängiger Regen, Kamin & Wind) sowie 3 Tage kostenloser Test für dein Wunsch-Theme.',
        ],
    },
    it: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'Nuova collezione Anime Lo-Fi: Tokyo Midnight, Kyoto Cafe, Starry Train e Rainy Bookshop — disponibile singolarmente, in pacchetto o con Cozy Pass opzionale.',
            'Disponibile su iOS, Android e macOS con sincronizzazione cloud, Live Activities su schermata di blocco e widget.',
            'Supporto completo per 8 lingue: italiano, inglese, spagnolo, francese, tedesco, portoghese, giapponese e coreano.',
            'Mixer audio doppio (radio Lo-Fi + pioggia, camino e vento indipendenti) e prova gratuita di 3 giorni su un tema premium.',
        ],
    },
    pt: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            'Nova coleção Anime Lo-Fi: Tokyo Midnight, Kyoto Cafe, Starry Train e Rainy Bookshop — disponível individualmente, em pacote ou com Cozy Pass opcional.',
            'Disponível para iOS, Android e macOS com sincronização na nuvem, Live Activities na tela bloqueada e widgets.',
            'Suporte completo a 8 idiomas: português, inglês, espanhol, francês, alemão, italiano, japonês e coreano.',
            'Mixer de áudio duplo (rádio Lo-Fi + chuva, lareira e vento independentes) e teste grátis de 3 dias no tema premium que escolher.',
        ],
    },
    ja: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            '新コレクション「Anime Lo-Fi」登場：Tokyo Midnight、Kyoto Cafe、Starry Train、Rainy Bookshop（個別購入・パック・任意のCozy Pass対応）。',
            'iOS、Android、macOSに対応。クラウド同期、ロック画面のLive Activities、ホーム画面ウィジェットを搭載。',
            '8言語に完全対応：日本語、英語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語、韓国語。',
            'デュアルオーディオミキサー（Lo-Fiラジオ＋雨・暖炉・風の環境音）とプレミアムテーマ3日間無料体験。',
        ],
    },
    ko: {
        title: 'Cozy Pomodoro 1.5.4',
        items: [
            '신규 Anime Lo-Fi 컬렉션: Tokyo Midnight, Kyoto Cafe, Starry Train, Rainy Bookshop — 개별 구매, 팩 또는 선택형 Cozy Pass로 이용 가능.',
            'iOS, Android 및 macOS 지원 — 클라우드 동기화, 잠금 화면 Live Activities, 홈 화면 위젯 제공.',
            '8개 언어 완벽 지원: 한국어, 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어, 일본어.',
            '듀얼 오디오 믹서(Lo-Fi 라디오 + 독립적인 빗소리·벽난로·바람 소리) 및 프리미엄 테마 3일 무료 체험.',
        ],
    },
};

export const releaseNotes150 = releaseNotes154;
