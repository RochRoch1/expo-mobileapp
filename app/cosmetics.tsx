export interface Product {
    id: number;
    name: string;
    brand: string;
    image: string;
    category: string;
    colors: string;
    background: string;
    howToUse: string;
  }
  
  export const cosmetics: Product[] = [
    {
      id: 1,
      name: 'Matte Lipstick',
      brand: 'Beauty Co.',
      image: 'https://beautycreationscosmetics.cl/cdn/shop/products/web-BC-0294_1200x.jpg?v=1672241479',
      category: 'Lips',
      colors: 'SWEETHEART - LS11\nTOTALLYNUDE - LS12\nBARELYNAKED - LS13\nOBSESSED-LS14\nNAKED - LS15\nBARE NAKED - LS16\n',
      background: 'A long-lasting matte lipstick that delivers intense color payoff with a velvety smooth finish. Formulated with vitamin E and natural oils to keep lips moisturized while maintaining the perfect matte look.',
      howToUse: '1. Exfoliate lips gently\n2. Apply lip balm and let it absorb\n3. Line lips with matching lip liner (optional)\n4. Apply lipstick starting from the center and work outward\n5. Blot with tissue and reapply for longer wear'
    },
    {
      id: 2,
      name: 'Foundation',
      brand: 'Glow Beauty',
      image: 'https://images.squarespace-cdn.com/content/57e2e1bf5016e125c6fac042/1477423977681-MTW7F7D87GEL1WPTR0VI/FullSizeRender3.jpg?content-type=image%2Fjpeg',
      category: 'Face',
      colors: 'NUDE\nCOCOA\nCREAM \nBEIGE\nPORCELAIN\nHONWY\nTOFFEE\n',
      background: 'A lightweight, buildable foundation that provides full coverage while maintaining a natural finish. Infused with hyaluronic acid and SPF 30 for hydration and sun protection. Perfect for all skin types.',
      howToUse: '1. Start with clean, moisturized skin\n2. Apply primer if desired\n3. Shake foundation well before use\n4. Apply with brush, sponge, or fingers\n5. Start from center of face and blend outward\n6. Build coverage gradually as needed'
    },
    {
      id: 3,
      name: 'Eye Palette',
      brand: 'Color Dreams',
      image: 'https://beautybar.com.ph/cdn/shop/files/WoPjwcvzyOZiRtkw8FXrUeKIyM.jpg?v=1728975926',
      category: 'Eyes',
      colors: 'ABLAZE\nSMOKY\nGOLDEN HOUR\nMINIMALIST\nMAJOR METALS\nPETAL METAL\nMATTE\NDENIM\n',
      background: 'A versatile 12-shade eyeshadow palette featuring both matte and shimmer finishes. Each shade is highly pigmented and blendable, perfect for creating day-to-night looks. Includes neutral tones and bold accent colors.',
      howToUse: '1. Prime eyelids with eyeshadow primer\n2. Use light shade as base across lid\n3. Apply medium shade in crease for definition\n4. Use darker shade for outer corner depth\n5. Highlight inner corner and brow bone\n6. Blend well between each step'
    },
    {
      id: 4,
      name: 'Mascara',
      brand: 'Lash Perfect',
      image: 'https://www.colorbarcosmetics.com/media/wysiwyg/a-plus/eye/versatility.webp',
      category: 'Eyes',
      colors: 'SPELL\nCHANT\nTRICK\nSPARK\nAUBERGINE CRUSH\nPICKLE\nWEAR DIAMOND\n',
      background: 'A volumizing and lengthening mascara that creates dramatic lashes without clumping. Waterproof formula ensures all-day wear. The specially designed brush separates and coats each lash for maximum impact.',
      howToUse: '1. Hold the wand horizontally and use the flat side of the brush to gently push upwards\n2. Give your lashes a dramatic lift by twisting the wand\n3. Hold the wand vertically and use the tip to precisely "paint" the color onto the corners of your lashes.\n4. Wiggle the bristles of the wand from side to side, working your way from the base to the tip of your lashes.'
    },
  ];
  
  export const categories = ['All', 'Face', 'Eyes', 'Lips', 'Skincare'];