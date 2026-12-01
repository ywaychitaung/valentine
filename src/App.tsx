import { useEffect, useState } from 'react'
import { Atmosphere } from './components/Atmosphere'
import { AskScene } from './components/AskScene'
import { AcceptedScene } from './components/AcceptedScene'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { translations, type Language } from './i18n'

export default function App() {
    const [accepted, setAccepted] = useState(false)
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('preferred-language')
        return saved === 'en' || saved === 'zh' ? saved : 'my'
    })
    const t = translations[language]

    const changeLanguage = (next: Language) => {
        localStorage.setItem('preferred-language', next)
        setLanguage(next)
    }

    useEffect(() => {
        document.documentElement.lang = language
        document.title = t.title
    }, [language, t])

    return (
        <main className="relative min-h-svh overflow-hidden bg-[linear-gradient(165deg,#fff8f7_0%,#f8e9ec_42%,#f3d5dc_100%)]">
            <Atmosphere />
            <LanguageSwitcher language={language} onChange={changeLanguage} />
            {accepted ? (
                <AcceptedScene t={t} />
            ) : (
                <AskScene t={t} onAccept={() => setAccepted(true)} />
            )}
            <footer className="absolute bottom-0 right-0 z-10 px-6 py-5 text-base tracking-wide text-wine/60">
                {t.author}
            </footer>
        </main>
    )
}
