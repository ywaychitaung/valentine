export const translations = {
    en: {
        author: 'Yway Chit Aung',
        title: 'Valentine',
        eyebrow: 'Valentine',
        question: 'Will you be my valentine?',
        subtitle: 'A quiet little question, waiting for a yes.',
        yes: 'Yes',
        no: 'No',
        acceptedEyebrow: 'Forever yours',
        acceptedTitle: 'Yay — love you too',
        acceptedSubtitle:
            'The softest yes. The brightest day. You made this moment bloom.'
    },
    my: {
        author: 'ရွေးချစ်အောင်',
        title: 'ချစ်သူများနေ့',
        eyebrow: 'ချစ်သူများနေ့',
        question: 'ကိုယ့်ရဲ့ ချစ်သူ ဖြစ်ပေးမလား။',
        subtitle: '“အင်း” ဆိုတဲ့ အဖြေကို စောင့်နေတဲ့ မေးခွန်းလေးတစ်ခုပါ။',
        yes: 'ဖြစ်မယ်',
        no: 'မဖြစ်ဘူး',
        acceptedEyebrow: 'ထာဝရ မင်းအတွက်ပါ',
        acceptedTitle: 'ဝမ်းသာလိုက်တာ၊ ကိုယ်လည်း ချစ်တယ်',
        acceptedSubtitle:
            'အနူးညံ့ဆုံး အဖြေ၊ အတောက်ပဆုံး နေ့လေးပါ။ မင်းကြောင့် ဒီအချိန်လေး ပိုလှသွားပြီ။'
    },
    zh: {
        author: 'Yway Chit Aung',
        title: '情人节',
        eyebrow: '情人节',
        question: '你愿意做我的情人吗？',
        subtitle: '一个悄悄的小问题，等你说愿意。',
        yes: '愿意',
        no: '不愿意',
        acceptedEyebrow: '永远属于你',
        acceptedTitle: '太好啦，我也爱你',
        acceptedSubtitle:
            '最温柔的答应，最明亮的一天。因为有你，这一刻像花一样绽放。'
    }
}

export type Language = keyof typeof translations
export type Translation = (typeof translations)['en']
