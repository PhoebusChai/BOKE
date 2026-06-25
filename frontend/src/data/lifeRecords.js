import heroImage from '../assets/image/hero.jpg'

export const lifeRecords = [
  {
    id: 1,
    date: '2026-06-24',
    content:
      '傍晚在西湖边走了很长一段路，风里有桂花的预告。什么都没想，只是看水面的光一点一点暗下去。',
    location: '杭州 · 西湖',
    images: Array.from({ length: 12 }, () => heroImage),
  },
  {
    id: 2,
    date: '2026-06-18',
    content:
      '试了一家新开的咖啡馆，点了杯手冲。窗边位置刚好，雨声和人声混在一起，意外地让人专注。',
    location: '杭州',
    images: [heroImage, heroImage],
  },
  {
    id: 3,
    date: '2026-06-10',
    content:
      '整理了一下书架，翻出来几本买了很久还没读完的书。决定这周睡前至少读二十页。',
    location: '家里',
    images: [heroImage],
  },
  {
    id: 4,
    date: '2026-06-03',
    content:
      '早起看了日出，云层很厚，只漏出一线金边。但那种安静本身就已经足够了。',
    location: '安吉',
    images: [],
  },
  {
    id: 5,
    date: '2026-05-22',
    content: '周末骑了趟龙井路，茶园里的空气带着一点潮意，回来路上买了两盒明前茶。',
    location: '杭州 · 龙井',
    images: [heroImage],
  },
  {
    id: 6,
    date: '2026-05-08',
    content: '在家重看了一遍旧电影，台词很多都忘了，但配乐一响起就还是会被拽回那个夏天。',
    location: '家里',
    images: [],
  },
]
