export const currency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value || 0);

export const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const makeOrderId = () => `LM-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 90 + 10)}`;
