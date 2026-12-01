export interface NavigationItem { label: string; href: string }
export interface Contact { label: string; value: string; href: string }

export const site = {
  title: 'SIGACHEV. — разработка сайтов и веб-приложений',
  description: 'Независимый веб-разработчик. Создание сайтов, вёрстка по Figma, веб-приложения и интеграция API.',
  intro: 'Работаю с интерфейсами и серверной логикой. Помогаю превратить требования в понятный, быстрый и аккуратный цифровой продукт.',
  about: 'Независимый веб-разработчик. Проектирую и реализую сайты и веб-приложения, уделяя внимание деталям интерфейса, качеству кода и удобству дальнейшей поддержки.',
  experience: 'Информация о коммерческом опыте будет добавлена после подтверждения владельцем портфолио.'
} as const

export const navigation: NavigationItem[] = [
  { label: 'Услуги', href: '#services' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Процесс', href: '#workflow' }
]

export const contacts: Contact[] = [
  { label: 'Telegram', value: '@Puzanovich', href: 'https://t.me/Puzanovich' },
  { label: 'Email', value: 'sergey7690@mail.ru', href: 'mailto:sergey7690@mail.ru' }
]
