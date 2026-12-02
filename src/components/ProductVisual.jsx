export function getProductImage(category, name = '') {
  const cat = (category || '').toLowerCase();
  const lower = (name || '').toLowerCase();

  if (
    cat.includes('plastic') ||
    lower.includes('plastic') ||
    lower.includes('bucket')
  ) {
    return '/images/products/plastic_products.jpg';
  }
  if (
    cat.includes('steel') ||
    cat.includes('aluminium') ||
    lower.includes('steel') ||
    lower.includes('aluminium')
  ) {
    return '/images/products/steel_aluminium.jpg';
  }
  if (cat.includes('tarpaulin') || lower.includes('tarp')) {
    return '/images/products/tarpaulins.jpg';
  }
  if (
    cat.includes('electrical') ||
    cat.includes('lighting') ||
    lower.includes('led') ||
    lower.includes('bulb')
  ) {
    return '/images/products/electrical_lighting.jpg';
  }
  if (cat.includes('household') || cat.includes('stationery')) {
    return '/images/products/household_stationery.jpg';
  }
  return '/images/products/plastic_products.jpg';
}

export default function ProductVisual({
  category,
  name = '',
  size = 120,
  fill = false,
}) {
  const src = getProductImage(category, name);

  return (
    <img
      src={src}
      alt={name || category}
      style={
        fill
          ? {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }
          : {
              width: '100%',
              maxWidth: size,
              height: size,
              objectFit: 'contain',
              mixBlendMode: 'multiply',
            }
      }
    />
  );
}
