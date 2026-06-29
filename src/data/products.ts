export interface Figurine {
  id: number
  name: string
  src: string
  bg: string
  panel: string
  description: string
  price: number
  dimensions: string
  material: string
  releaseYear: number
  edition: string
}

export const FIGURINES: Figurine[] = [
  {
    id: 1,
    name: 'Cyber Punk',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    bg: '#F4845F',
    panel: '#F79B7F',
    description: 'A rebellious cyber-enhanced warrior from the neon-lit streets of Neo Tokyo. With intricate mechanical details and holographic accents, this figurine captures the essence of a digital revolution.',
    price: 189.99,
    dimensions: '28cm × 15cm × 12cm',
    material: 'Premium PVC + LED components',
    releaseYear: 2024,
    edition: 'Limited Edition - 500 units',
  },
  {
    id: 2,
    name: 'Forest Guardian',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    bg: '#6BBF7A',
    panel: '#85CC92',
    description: 'An ancient spirit protector of the enchanted woodlands. Delicate leaves and vines intertwine with flowing robes, embodying the harmony between nature and magic.',
    price: 159.99,
    dimensions: '24cm × 18cm × 14cm',
    material: 'Premium PVC with hand-painted details',
    releaseYear: 2024,
    edition: 'Special Edition - 800 units',
  },
  {
    id: 3,
    name: 'Sakura Princess',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#E882B4',
    panel: '#ED9DC4',
    description: 'A graceful royal figure adorned in traditional cherry blossom motifs. Each petal is individually crafted, telling the story of eternal spring and timeless elegance.',
    price: 219.99,
    dimensions: '30cm × 16cm × 13cm',
    material: 'Premium resin with metallic accents',
    releaseYear: 2024,
    edition: 'Collector Edition - 300 units',
  },
  {
    id: 4,
    name: 'Ocean Drifter',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
    description: 'A mysterious wanderer who rides the endless waves between worlds. With crystalline water effects and iridescent finishes, this piece captures the fluid beauty of the deep.',
    price: 179.99,
    dimensions: '26cm × 17cm × 15cm',
    material: 'Premium PVC with translucent resin effects',
    releaseYear: 2024,
    edition: 'First Edition - 600 units',
  },
]
