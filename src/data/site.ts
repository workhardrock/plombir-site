// Данные, которые не зависят от языка. Тексты — в src/i18n/ru.ts и en.ts.

export const contacts = {
  email: 'info@plombir.events', // сюда идут все заявки: демо, букинг, заказ мероприятий
  phone: '+7 999 164 14 29',
  partnersPhone: '+7 906 122 16 99',
  ticketsEmail: 'info@plombir.events',
  telegram: 'https://t.me/PLMBR',
  instagram: 'https://instagram.com/plmbr',
  inn: '165714390934',
  company: 'PLOMBIR PROMO GROUP',
};

export const phuketEmail = 'plombirparty@gmail.com';

export const music = {
  beatport: 'https://www.beatport.com/label/plombir-music/109879',
  spotify: 'https://open.spotify.com/album/1IBW3itjDsGsphtB9zVJnS',
  soundcloud: 'https://on.soundcloud.com/zSMDQAUNBZCrsawT7',
  youtube: 'https://www.youtube.com/channel/UCMsH7U8Q8rLettJr1PEfyDA/about',
};

// Страницы, которые остаются на Tilda (отдаются через прокси, см. DEPLOY.md)
export const tilda = {
  events: '/events',
  shop: '/shop',
  press: '/smionas',
  phuket: '/phuket',
};

export const legalHrefs = ['/offerta', '/policy', '/soglashenye', '/oplata_bank_kartoy', '/vozvrat', '/vozvratbileta'];

// Ближайшие события. start — для обратного отсчёта, с часовым поясом площадки.
export const upcoming: { start?: string; date: string; poster: string; tickets: string; widget?: string; detailsHref?: string }[] = [
  { date: '08.01', start: '2027-01-08T19:00:00+07:00', poster: '/img/akbal.webp', tickets: 'https://kazan.qtickets.events/286339-plombir-robbie-akbal-banana-beach-phuket', detailsHref: '/phuket' },
  { date: '10.04', poster: '/img/ev-gravity.webp', tickets: 'https://voroh.ru/event/1047160/', detailsHref: '/space' },
];

// Анонсы следующего сезона; tickets — ранний доступ, без него показываем «Билеты скоро»
export const soon = [
  { date: '21.05', tickets: 'https://voroh.ru/event/1044425/' },
  { date: '19.06', tickets: 'https://voroh.ru/event/1044423/' },
  { date: '24.07', tickets: 'https://voroh.ru/event/1044421/' },
  { date: '21.08' },
];

// preview — отрывок трека в public/audio (mp3, 30–60 секунд). Без него кнопка не показывается.
// url — страница релиза на Beatport; preorder — дата выхода, пока релиз на предзаказе
export const releases: { cat: string; artist: string; track: string; cover: string; preview?: string; url?: string; preorder?: string }[] = [
  { cat: 'PLMBR067', artist: 'Yassen ft. Kit Kayo', track: 'Fat Booty', cover: '/img/pl067.webp', preview: '/audio/pl067.mp3', url: 'https://www.beatport.com/release/fat-booty-ft-kit-kayo/7684118', preorder: '27.11' },
  { cat: 'PLMBR066', artist: 'Volobotti, Gar1sson', track: 'Different', cover: '/img/pl066.webp', preview: '/audio/pl066.mp3' },
  { cat: 'PLMBR065', artist: 'Space Food', track: '1000 Desires', cover: '/img/pl065.webp', preview: '/audio/pl065.mp3' },
];

export const artists = [
  { name: 'Anton Make', ig: 'https://www.instagram.com/antonmake/', photo: '/img/ar-antonmake.webp' },
  { name: 'Disharino', ig: 'https://www.instagram.com/disharino/', photo: '/img/ar-disharino.webp' },
  { name: 'Fanky', ig: 'https://www.instagram.com/djfankystyle/', photo: '/img/ar-fanky.webp' },
  { name: 'Maydellin', ig: 'https://www.instagram.com/mmaydellin/', photo: '/img/ar-maydellin.webp' },
];

export const cases = [
  { guests: '1580', year: '2024' },
  { guests: '1340', year: '2024', venue: 'White Place' },
  { guests: '1200', year: '2024', venue: 'Ak&nbsp;Bars Retro Cars' },
];

// Артисты, игравшие на событиях PLOMBIR (по архиву событий).
export const playedHere = [
  'Robbie Akbal', 'D-Nox', 'LI|LU', 'Zuma Dionys', 'Andre P', 'Gleb Filipchenkow',
  'Para Noir', 'Fairtone', 'Acrobat', 'Anton Make', 'Dinamica', 'Agraba', 'Holymolly',
];

// Видео в блоке «Ночная культура»: mp4 без звука в public/video.
// square — для компьютера, vertical — для телефона. null — вместо видео показывается фото.
export const introVideo: { square: string; vertical: string; poster: string } | null = {
  square: '/video/intro-sq.mp4',
  vertical: '/video/intro-v.mp4',
  poster: '/img/intro-poster.jpg',
};
