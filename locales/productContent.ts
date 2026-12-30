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

export const releaseNotes155: Record<SiteLocale, { title: string; items: string[] }> = {
    en: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "Music resumes where you left off after closing the app. You can also start it over.",
            "Pick a scene and a rhythm to get started. Settings are easier to read.",
            "Report problems or suggest ideas in Settings.",
            "Fixes for the timer, alarm and ambient sounds.",
        ],
    },
    es: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "La música sigue donde la dejaste al cerrar la app. También puedes reiniciarla.",
            "Elige una escena y un ritmo para empezar. Los ajustes son más fáciles de leer.",
            "Puedes informar de problemas o proponer ideas desde Ajustes.",
            "Correcciones del temporizador, la alarma y los sonidos ambientales.",
        ],
    },
    fr: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "La musique reprend où vous l’aviez laissée, même après la fermeture de l’app. Vous pouvez aussi la relancer.",
            "Choisissez une scène et un rythme pour commencer. Les réglages sont plus lisibles.",
            "Signalez un problème ou proposez une idée dans les réglages.",
            "Corrections du minuteur, de l’alarme et des sons d’ambiance.",
        ],
    },
    de: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "Die Musik läuft nach dem Schließen an derselben Stelle weiter. Du kannst sie auch neu starten.",
            "Wähle eine Szene und einen Rhythmus zum Starten. Die Einstellungen sind übersichtlicher.",
            "Melde Probleme oder schlage Ideen in den Einstellungen vor.",
            "Fehler bei Timer, Alarm und Umgebungsgeräuschen behoben.",
        ],
    },
    it: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "La musica riprende da dove eri rimasto anche dopo la chiusura dell’app. Puoi anche riavviarla.",
            "Scegli una scena e un ritmo per iniziare. Le impostazioni sono più leggibili.",
            "Segnala problemi o proponi idee nelle impostazioni.",
            "Correzioni per timer, sveglia e suoni ambientali.",
        ],
    },
    pt: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "A música continua de onde parou após fechar o app. Você também pode reiniciá-la.",
            "Escolha uma cena e um ritmo para começar. Os ajustes ficaram mais claros.",
            "Relate problemas ou sugira ideias nos ajustes.",
            "Correções no temporizador, alarme e sons ambientes.",
        ],
    },
    ja: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "アプリを閉じても続きから音楽を再生できます。最初からの再生も選べます。",
            "シーンとリズムを選ぶだけで始められます。設定も見やすくなりました。",
            "設定から問題の報告やアイデアの提案ができます。",
            "タイマー、アラーム、環境音の不具合を修正しました。",
        ],
    },
    ko: {
        title: 'Cozy Pomodoro 1.5.5',
        items: [
            "앱을 닫아도 음악이 멈춘 곳부터 이어집니다. 처음부터 다시 들을 수도 있습니다.",
            "장면과 리듬을 선택해 바로 시작하세요. 설정도 더 읽기 쉬워졌습니다.",
            "설정에서 문제를 신고하거나 아이디어를 제안할 수 있습니다.",
            "타이머, 알람 및 환경음 오류를 수정했습니다.",
        ],
    },
};
