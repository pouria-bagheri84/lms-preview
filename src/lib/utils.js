export const formatPrice = (price) => {
  return price.toLocaleString('fa-IR') + ' تومان';
};

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
};

export const truncate = (str, length = 100) => {
  return str.length > length ? str.substring(0, length) + '...' : str;
};