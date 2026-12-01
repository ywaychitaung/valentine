import type { Language } from '../i18n'

const options: { value: Language; label: string; name: string }[] = [
    { value: 'my', label: 'မြန်မာ', name: 'မြန်မာ' },
    { value: 'en', label: 'EN', name: 'English' },
    { value: 'zh', label: '中文', name: '中文' }
]

type LanguageSwitcherProps = {
    language: Language
    onChange: (language: Language) => void
}

export function LanguageSwitcher({
    language,
    onChange
}: LanguageSwitcherProps) {
    return (
        <div
            role="group"
            aria-label="Language"
            className="absolute right-4 top-4 z-30 flex gap-1 rounded-full border border-rose/25 bg-blush/70 p-1 backdrop-blur-sm md:right-6 md:top-6"
        >
            {options.map(option => (
                <button
                    key={option.value}
                    type="button"
                    lang={option.value}
                    aria-label={option.name}
                    aria-pressed={language === option.value}
                    onClick={() => onChange(option.value)}
                    className="rounded-full px-3 py-1 text-xs font-medium leading-6 text-rose-deep transition hover:bg-petal/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose aria-pressed:bg-wine aria-pressed:text-blush"
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}
