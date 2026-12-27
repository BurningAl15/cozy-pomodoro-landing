import type { SiteLocale } from './productContent';

/** Paste the public Edge Add-ons listing URL here once it is live. While null, the page says "coming soon". */
export const EDGE_ADDON_URL: string | null = null;

interface ExtensionCopy {
    title: string;
    text: string;
    soon: string;
    cta: string;
    more: string;
}

export const extensionContent: Record<SiteLocale, ExtensionCopy> = {
    en: { title: 'Cozy Pomodoro in your browser', text: 'A focus timer with rain sound and three illustrated scenes. No account needed.', soon: 'Coming soon to Microsoft Edge', cta: 'Get it for Microsoft Edge', more: 'More browsers to follow.' },
    es: { title: 'Cozy Pomodoro en tu navegador', text: 'Un temporizador con sonido de lluvia y tres escenas ilustradas. Sin crear cuenta.', soon: 'Muy pronto en Microsoft Edge', cta: 'Obtener para Microsoft Edge', more: 'Después llegará a más navegadores.' },
    fr: { title: 'Cozy Pomodoro dans votre navigateur', text: 'Un minuteur avec le son de la pluie et trois scènes illustrées. Sans compte.', soon: 'Bientôt sur Microsoft Edge', cta: 'Obtenir pour Microsoft Edge', more: 'D’autres navigateurs suivront.' },
    de: { title: 'Cozy Pomodoro im Browser', text: 'Ein Fokus-Timer mit Regengeräuschen und drei illustrierten Szenen. Ohne Konto.', soon: 'Demnächst für Microsoft Edge', cta: 'Für Microsoft Edge holen', more: 'Weitere Browser folgen.' },
    it: { title: 'Cozy Pomodoro nel tuo browser', text: 'Un timer con il suono della pioggia e tre scene illustrate. Senza account.', soon: 'Presto su Microsoft Edge', cta: 'Scarica per Microsoft Edge', more: 'Seguiranno altri browser.' },
    pt: { title: 'Cozy Pomodoro no seu navegador', text: 'Um timer com som de chuva e três cenas ilustradas. Sem criar conta.', soon: 'Em breve no Microsoft Edge', cta: 'Obter para o Microsoft Edge', more: 'Depois chegará a outros navegadores.' },
    ja: { title: 'ブラウザで使えるCozy Pomodoro', text: '雨の音と3つのイラストシーンを楽しめる集中タイマー。アカウント不要。', soon: 'Microsoft Edge版は近日公開', cta: 'Microsoft Edge版を入手', more: 'ほかのブラウザにも順次対応予定です。' },
    ko: { title: '브라우저에서 만나는 Cozy Pomodoro', text: '빗소리와 세 가지 일러스트 장면이 있는 집중 타이머. 계정이 필요 없습니다.', soon: 'Microsoft Edge 버전 곧 출시', cta: 'Microsoft Edge용 받기', more: '다른 브라우저도 이어서 지원할 예정입니다.' },
};
