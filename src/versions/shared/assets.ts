/** Public artwork paths — all editions draw exclusively from these files. */
export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const IMAGES = {
  inkSplat: img('minksplat.jpg'),
  purplePortrait: img('minkpurple.jpg'),
  tealPortrait: img('fb-square.jpg'),
  mudAction: img('fb-4x3.jpg'),
  mudPortrait: img('img-landscape.jpeg'),
} as const
