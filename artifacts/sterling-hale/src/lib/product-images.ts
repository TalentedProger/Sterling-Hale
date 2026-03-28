// Old Money style product images - curated for Sterling & Hale
export const PRODUCT_IMAGE_OVERRIDES: Record<number, string[]> = {
  // Men's products
  1: [ // Merino Wool Turtleneck
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80&auto=format&fit=crop"
  ],
  2: [ // Cashmere Overcoat
    "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80&auto=format&fit=crop"
  ],
  3: [ // Linen Blazer
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop"
  ],
  4: [ // Tailored Wool Trousers
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80&auto=format&fit=crop"
  ],
  5: [ // Oxford Dress Shirt
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&auto=format&fit=crop"
  ],
  6: [ // Cable-Knit Cardigan
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop"
  ],
  7: [ // Suede Chelsea Boots
    "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop"
  ],
  8: [ // Polo Shirt
    "https://images.unsplash.com/photo-1625910513862-5a9e58e45258?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format&fit=crop"
  ],
  // Women's products
  9: [ // Cashmere Midi Dress
    "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop"
  ],
  10: [ // Wide-Leg Trousers
    "https://images.unsplash.com/photo-1551163943-3f7d8c478c5b?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80&auto=format&fit=crop"
  ],
  11: [ // Silk Blouse
    "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80&auto=format&fit=crop"
  ],
  12: [ // Structured Wool Coat
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1610470716879-c98f76a1e863?w=800&q=80&auto=format&fit=crop"
  ],
  13: [ // Merino Knit Skirt
    "https://images.unsplash.com/photo-1583496661160-fb5218afa9a3?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80&auto=format&fit=crop"
  ],
  14: [ // Linen Shirt Dress
    "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&auto=format&fit=crop"
  ],
  15: [ // Ballet Flats
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80&auto=format&fit=crop"
  ],
  16: [ // Ribbed Cashmere Sweater
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&auto=format&fit=crop"
  ]
};

export function getProductImages(product: { id: number; images: string[] }): string[] {
  return PRODUCT_IMAGE_OVERRIDES[product.id] || product.images;
}