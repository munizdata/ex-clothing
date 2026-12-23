const origin = 'https://ex-clothing.com';
const description = 'Una marca de ropa abierta y colaborativa. Diseña una prenda y, si la hacemos, cobras de cada venta.';

export function socialMetadata(product) {
  const title = product
    ? product.name.replace(/^\[Nombre\]\s*/, '')
    : 'EX · Ropa nueva y de segunda vida';
  const image = product
    ? {
        url: new URL(product.img, origin).href,
        width: product.imgWidth,
        height: product.imgHeight,
        alt: product.alt,
      }
    : {
        url: `${origin}/og-image.jpg`,
        width: 1200,
        height: 627,
        alt: 'EX · Modelo con camiseta estampada en una calle de noche',
      };

  return {
    openGraph: {
      type: 'website',
      siteName: 'EX',
      url: origin,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
