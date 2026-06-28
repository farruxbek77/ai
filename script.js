/* ============ ICONS (inline SVG paths, 24x24) ============ */
const ICONS = {
  compass: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm3.5-11.5l-2 5-5 2 2-5 5-2zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  funnel: '<path d="M3 4h18l-7 8v7l-4 2v-9L3 4z"/>',
  chart: '<path d="M4 20V4h2v14h14v2H4zm4-2V9h3v9H8zm5 0V6h3v12h-3zm5 0v-6h3v6h-3z"/>',
  target: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>',
  pencil: '<path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
  sparkles: '<path d="M12 2l1.8 4.2L18 8l-4.2 1.8L12 14l-1.8-4.2L6 8l4.2-1.8L12 2zM19 13l.9 2.1L22 16l-2.1.9L19 19l-.9-2.1L16 16l2.1-.9L19 13zM5 14l.9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14z"/>',
  mic: '<path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/>',
  crystal: '<path d="M12 2l5 6-5 14L7 8l5-6zm0 3.2L9.3 8h5.4L12 5.2zM9.1 10l2 5.6V10H9.1zm3.9 0v5.6l2-5.6h-2z"/>',
  scale: '<path d="M12 3a1.5 1.5 0 0 0-1.4 1H6v2h2.2l-3 6a3.5 3.5 0 0 0 6.6 0l-3-6h2.6a1.5 1.5 0 0 0 1.2.9V19H8v2h8v-2h-3.5V7.9c.5-.2.9-.5 1.2-.9h2.6l-3 6a3.5 3.5 0 0 0 6.6 0l-3-6H20V4h-4.6A1.5 1.5 0 0 0 12 3z"/>',
  chat: '<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 5v2h10V9H7zm0 3v2h7v-2H7z"/>',
  cpu: '<path d="M9 2v2H7a3 3 0 0 0-3 3v2H2v2h2v2H2v2h2v2a3 3 0 0 0 3 3h2v2h2v-2h2v2h2v-2h2a3 3 0 0 0 3-3v-2h2v-2h-2v-2h2V9h-2V7a3 3 0 0 0-3-3h-2V2h-2v2h-2V2H9zm0 6h6v8H9V8z"/>',
  wrench: '<path d="M21 6.5a5 5 0 0 1-6.6 4.7L6 19.6 4.4 18l8.4-8.4A5 5 0 0 1 19.5 3l-2.8 2.8 1.5 1.5L21 4.5c0 .6 0 1.3 0 2z"/>',
  phone: '<path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v12h10V5H7zm5 13.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  envelope: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 3.2V18h16V7.2l-8 5-8-5zM5.6 6l6.4 4 6.4-4H5.6z"/>',
  grid: '<path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>',
  trophy: '<path d="M5 3h14v4a5 5 0 0 1-5 5h-4A5 5 0 0 1 5 7V3zm2 2v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V5H7zM9 14h6v3h3v2H6v-2h3v-3z"/>',
  broadcast: '<path d="M12 8a4 4 0 0 1 4 4 4 4 0 0 1-2 3.46V22h-4v-6.54A4 4 0 0 1 8 12a4 4 0 0 1 4-4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5.6 5.6l1.4 1.4A7 7 0 0 0 5 12a7 7 0 0 0 2 4.9l-1.4 1.5A9 9 0 0 1 3 12a9 9 0 0 1 2.6-6.4zm12.8 0A9 9 0 0 1 21 12a9 9 0 0 1-2.6 6.4L17 16.9A7 7 0 0 0 19 12a7 7 0 0 0-2-4.9l1.4-1.5z"/>',
  gavel: '<path d="M14.1 3.5l6.4 6.4-2.1 2.1-6.4-6.4 2.1-2.1zM10.6 7l6.4 6.4-2.1 2.1L8.5 9.1 10.6 7zM3 18.5L9.5 12l2.5 2.5L5.5 21 3 18.5zM13 20h8v2h-8v-2z"/>',
  search: '<path d="M10 2a8 8 0 1 0 4.9 14.32l5.4 5.4 1.4-1.42-5.4-5.4A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12A6 6 0 0 1 10 4z"/>',
  robot: '<path d="M12 2a1 1 0 0 1 1 1v1h3a3 3 0 0 1 3 3v2h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1V7a3 3 0 0 1 3-3h3V3a1 1 0 0 1 1-1zM9 11a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 9 11zm6 0a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 15 11z"/>',
  speaker: '<path d="M4 9v6h4l5 5V4L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 1.2v2.06a8 8 0 0 1 0 17.48v2.06A10 10 0 0 0 14 1.2z"/>',
  database: '<path d="M12 2c4.4 0 8 1.3 8 3v14c0 1.7-3.6 3-8 3s-8-1.3-8-3V5c0-1.7 3.6-3 8-3zm6 5.2C16.5 8 14.4 8.4 12 8.4S7.5 8 6 7.2V11c0 .6 2.5 1.6 6 1.6s6-1 6-1.6V7.2zm0 6C16.5 14 14.4 14.4 12 14.4S7.5 14 6 13.2V17c0 .6 2.5 1.6 6 1.6s6-1 6-1.6v-3.8zM12 4C8.7 4 6 4.8 6 5s2.7 1 6 1 6-.8 6-1-2.7-1-6-1z"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.4V11c0 3.9 2.5 7.4 6 8.8 3.5-1.4 6-4.9 6-8.8V6.4l-6-2.2zm-1 4.8h2v3h3v2h-3v3h-2v-3H8v-2h3V9z"/>',
  users: '<path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.7 0-6 1.3-6 4v3h8v-3c0-1 .5-1.9 1.3-2.6A9 9 0 0 0 8 13zm8 0c-.7 0-1.5.1-2.2.3 1.4.9 2.2 2.1 2.2 3.7v3h6v-3c0-2.7-3.3-4-6-4z"/>',
  ear: '<path d="M12 2a7 7 0 0 0-7 7h2a5 5 0 0 1 10 0c0 2-1.2 3-2.6 4.2C13 14.3 12 15.2 12 17a3 3 0 0 1-3 3 3 3 0 0 1-3-3H4a5 5 0 0 0 5 5 5 5 0 0 0 5-5c0-.9.5-1.4 1.7-2.4C17.2 13.2 19 11.7 19 9a7 7 0 0 0-7-7zm0 5a2 2 0 0 0-2 2h2V7z"/>',
  star: '<path d="M12 2l2.95 6.1 6.7.9-4.9 4.7 1.2 6.7L12 17.9 6.05 20.4l1.2-6.7-4.9-4.7 6.7-.9L12 2z"/>',
  bot: '<path d="M12 2a2 2 0 0 1 1 3.73V7h4a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h4V5.73A2 2 0 0 1 12 2zM8.5 11A1.5 1.5 0 1 0 10 12.5 1.5 1.5 0 0 0 8.5 11zm7 0A1.5 1.5 0 1 0 17 12.5 1.5 1.5 0 0 0 15.5 11zM9 16h6v2H9v-2z"/>',
  network: '<path d="M12 2a3 3 0 0 1 1 5.83V9h4a2 2 0 0 1 2 2v1.17a3 3 0 1 1-2 0V11h-4v1.17a3 3 0 1 1-2 0V11H7v1.17a3 3 0 1 1-2 0V11a2 2 0 0 1 2-2h4V7.83A3 3 0 0 1 12 2z"/>',
  cart: '<path d="M3 3h2l.4 2H21l-2 9H7L5.6 5H3V3zm4.2 4l1.1 5h9.1l1.1-5H7.2zM9 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>',
  glasses: '<path d="M3 9h3l1-2h10l1 2h3v2h-1.05A4 4 0 0 1 13 14h-2a4 4 0 0 1-6.95-3H3V9zm3.2 2A2 2 0 0 0 8 12a2 2 0 0 0 1.8-1H6.2zm8 0A2 2 0 0 0 16 12a2 2 0 0 0 1.8-1h-3.6z"/>',
  lock: '<path d="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm3 8V7a3 3 0 0 0-6 0v3h6zm-3 4a1.5 1.5 0 0 0-.8 2.78V19h1.6v-2.22A1.5 1.5 0 0 0 12 14z"/>',
  graduation: '<path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8-7-3.8z"/>',
  brain: '<path d="M9.5 2A3.5 3.5 0 0 0 6 5.5c0 .2 0 .4.06.6A3 3 0 0 0 4 9a3 3 0 0 0 .9 2.14A3 3 0 0 0 4 13.5a3 3 0 0 0 2.2 2.9A3 3 0 0 0 9.5 19a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2zm5 0A2.5 2.5 0 0 0 12 4.5v12A2.5 2.5 0 0 0 14.5 19a3 3 0 0 0 3.3-2.6 3 3 0 0 0 2.2-2.9 3 3 0 0 0-.9-2.36A3 3 0 0 0 20 9a3 3 0 0 0-2.06-2.9c.06-.2.06-.4.06-.6A3.5 3.5 0 0 0 14.5 2z"/>',
  layers: '<path d="M12 2l9 5-9 5-9-5 9-5zm0 2.3L6.7 7 12 9.7 17.3 7 12 4.3zM3 12l9 5 9-5 1.5.8-10.5 5.9L1.5 12.8 3 12zm0 5l9 5 9-5 1.5.8-10.5 5.9L1.5 17.8 3 17z"/>',
  doc: '<path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L13 3.5zM8 12h8v2H8v-2zm0 4h8v2H8v-2zm0-8h3v2H8V8z"/>',
  globe: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.6 15.6 0 0 0-1.2-3.5A8 8 0 0 1 18.9 8zM12 4c.8 1 1.5 2.4 1.9 4H10.1C10.5 6.4 11.2 5 12 4zM4.3 14a8 8 0 0 1 0-4h3.3a17.6 17.6 0 0 0 0 4H4.3zm.8 2h2.9c.3 1.3.7 2.5 1.2 3.5A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.1-3.5C8.7 5.5 8.3 6.7 8 8zm4 12c-.8-1-1.5-2.4-1.9-4h3.8c-.4 1.6-1.1 3-1.9 4zm2.3-6H9.7a15.3 15.3 0 0 1 0-4h4.6a15.3 15.3 0 0 1 0 4zm.5 5.5c.5-1 .9-2.2 1.2-3.5h2.9a8 8 0 0 1-4.1 3.5zM16.4 14a17.6 17.6 0 0 0 0-4h3.3a8 8 0 0 1 0 4h-3.3z"/>',
  image: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v9.6l4.5-4.5 3 3L15 9.6l5 5V6H4zm5 3a1.8 1.8 0 1 1 0-3.6A1.8 1.8 0 0 1 9 9z"/>',
  palette: '<path d="M12 2a10 10 0 0 0 0 20c1.7 0 2.5-1.3 2.5-2.5 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-.7.5-1.3 1.3-1.3H16a6 6 0 0 0 6-6c0-4.4-4.5-7.5-10-7.5zm-5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  film: '<path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v2h2V5H4zm12 0v2h2V5h-2zM8 5v14h8V5H8zM4 9v2h2V9H4zm12 0v2h2V9h-2zM4 13v2h2v-2H4zm12 0v2h2v-2h-2zM4 17v2h2v-2H4zm12 0v2h2v-2h-2z"/>',
  music: '<path d="M9 3h10v2H11v10.5A3.5 3.5 0 1 1 9 12.3V3zm-1.5 12a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 5v6.5a3.5 3.5 0 1 1-2-3.16V5h2zm-1.5 7.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',
  avatar: '<path d="M12 2a10 10 0 0 0-6.9 17.2A8 8 0 0 1 12 15a8 8 0 0 1 6.9 4.2A10 10 0 0 0 12 2zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>',
  wand: '<path d="M14.5 2l1.2 2.8L18.5 6l-2.8 1.2L14.5 10l-1.2-2.8L10.5 6l2.8-1.2L14.5 2zM5 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2zm6.7.3l8 8-1.4 1.4-8-8 1.4-1.4z"/>',
  newspaper: '<path d="M3 4h14a1 1 0 0 1 1 1v13a2 2 0 0 0 2-2V8h2v8a4 4 0 0 1-4 4H4a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zm2 3v4h4V7H5zm6 0v2h6V7h-6zm0 4v2h6v-2h-6zM5 13v2h12v-2H5z"/>',
  cube: '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5zm0 2.3L5.5 8 12 11.7 18.5 8 12 4.3zM5 9.7v6.1l6 3.3v-6.1L5 9.7zm14 0l-6 3.3v6.1l6-3.3V9.7z"/>',
  gamepad: '<path d="M6 7h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5.4 1.8L15.2 14H8.8l-1.4 1.8A3 3 0 0 1 2 14v-3a4 4 0 0 1 4-4zm1 3v2H5v2h2v-2h2v-2H7zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  tag: '<path d="M2 11.5V4a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.4.6l8 8a2 2 0 0 1 0 2.8l-7.5 7.5a2 2 0 0 1-2.8 0l-8-8A2 2 0 0 1 2 11.5zM7 5.5A1.5 1.5 0 1 0 7 8.5 1.5 1.5 0 0 0 7 5.5z"/>',
  fingerprint: '<path d="M12 2a9 9 0 0 0-9 9v1h2v-1a7 7 0 0 1 14 0v3a3 3 0 0 1-6 0v-3a1 1 0 0 0-2 0v3a5 5 0 0 0 10 0v-3a9 9 0 0 0-9-9zm0 4a5 5 0 0 0-5 5v6h2v-6a3 3 0 0 1 6 0h2a5 5 0 0 0-5-5z"/>',
  money: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm.9 15.5v1.3h-1.6v-1.3a4 4 0 0 1-2.8-1.4l1.2-1.3c.6.6 1.3 1 2.2 1 .8 0 1.5-.4 1.5-1.1 0-.7-.6-.9-1.8-1.3-1.5-.5-2.9-1-2.9-2.8 0-1.4 1-2.3 2.4-2.6V8.2h1.6v1.2c.9.2 1.6.6 2.2 1.2l-1.2 1.3c-.5-.5-1-.8-1.7-.8-.9 0-1.3.4-1.3 1 0 .6.6.8 1.8 1.2 1.6.5 2.9 1.1 2.9 2.9 0 1.4-1 2.4-2.4 2.7z"/>'
};

/* ============ SECTION LABEL META ============ */
const SECTION_META = {
  maqsad:   { emoji: '🎯', label: 'Maqsad' },
  mazmun:   { emoji: '📖', label: 'Mazmun' },
  vositalar:{ emoji: '🔧', label: 'Vositalar' },
  amaliyot: { emoji: '🛠', label: 'Amaliyot' },
  tekshiruv:{ emoji: '✅', label: 'Tekshiruv' }
};

const TYPE_META = {
  lesson:   { label: 'Dars',     cls: 'type-lesson' },
  practice: { label: 'Amaliyot', cls: 'type-practice' },
  test:     { label: 'Test',     cls: 'type-test' }
};

/* ============ RENDER ============ */
function icon(name) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
}

function listBlock(emoji, label, items, cls = '') {
  const lis = items.map(t => `<li>${t}</li>`).join('');
  return `
    <div class="block ${cls}">
      <div class="block-head"><span class="block-emoji">${emoji}</span><span class="block-label">${label}</span></div>
      <ul class="block-list">${lis}</ul>
    </div>`;
}

function paraBlock(emoji, label, items) {
  const ps = items.map(t => `<p>${t}</p>`).join('');
  return `
    <div class="block">
      <div class="block-head"><span class="block-emoji">${emoji}</span><span class="block-label">${label}</span></div>
      <div class="block-body">${ps}</div>
    </div>`;
}

function testBlock(rows, note) {
  const items = rows.map(([q, pts], i) => `
    <li class="test-item">
      <span class="test-q">${q}</span>
      <span class="test-pts">${pts} ball</span>
    </li>`).join('');
  return `
    <div class="block block-test">
      <ol class="test-list">${items}</ol>
      ${note ? `<p class="test-note">${note}</p>` : ''}
    </div>`;
}

function buildCard(step, idx) {
  const tm = TYPE_META[step.type] || TYPE_META.lesson;
  let body = '';

  if (step.maqsad)   body += paraBlock(SECTION_META.maqsad.emoji, SECTION_META.maqsad.label, [step.maqsad]);
  if (step.mazmun)   body += paraBlock(SECTION_META.mazmun.emoji, SECTION_META.mazmun.label, step.mazmun);
  if (step.vositalar)body += paraBlock(SECTION_META.vositalar.emoji, SECTION_META.vositalar.label, [step.vositalar]);
  if (step.amaliyot) body += listBlock(SECTION_META.amaliyot.emoji, SECTION_META.amaliyot.label, step.amaliyot, 'block-practice');
  if (step.test)     body += testBlock(step.test, step.note);
  if (step.tekshiruv)body += listBlock(SECTION_META.tekshiruv.emoji, SECTION_META.tekshiruv.label, step.tekshiruv, 'block-check');

  return `
    <article class="card reveal ${tm.cls}" style="--i:${idx}" data-step="${step.n}">
      <div class="card-glow" aria-hidden="true"></div>
      <header class="card-head">
        <div class="card-icon">${icon(step.icon)}</div>
        <div class="card-meta">
          <span class="card-num">${step.n}-QADAM</span>
          <span class="card-type">${tm.label}</span>
        </div>
        <button class="card-done" title="Bajarildi deb belgilash" aria-label="Bajarildi">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 16.2l-3.5-3.5L4 14.2 9 19l11-11-1.5-1.4z"/></svg>
        </button>
      </header>
      <h3 class="card-title">${step.title}</h3>
      <div class="card-body">${body}</div>
    </article>`;
}

function buildModule(mod) {
  const cards = mod.steps.map((s, i) => buildCard(s, i)).join('');
  return `
    <section class="module" id="modul-${mod.id}">
      <div class="module-head reveal">
        <span class="module-tag accent-${mod.accent}">MODUL ${mod.id} · ${mod.range}-qadam</span>
        <h2 class="module-title">${mod.title}</h2>
        <div class="module-rail"><span class="accent-bar accent-${mod.accent}"></span></div>
      </div>
      <div class="cards accent-${mod.accent}">${cards}</div>
    </section>`;
}

function buildSection(sec) {
  const modules = sec.modules.map(buildModule).join('');
  return `
    <section class="course-section" id="${sec.id}">
      <div class="section-band reveal">
        <span class="section-eyebrow">${sec.tag} · ${sec.range}-qadam</span>
        <h2 class="section-title">${sec.title}</h2>
        <p class="section-sub">${sec.sub}</p>
      </div>
      ${modules}
    </section>`;
}

function render() {
  const root = document.getElementById('course');
  root.innerHTML = COURSE.sections.map(buildSection).join('');
  loadProgress();
  observeReveal();
  observeActiveNav();
  attachTilt();
}

/* ============ 3D TILT ON CARDS ============ */
function attachTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none)').matches) return; // skip touch
  const MAX = 6; // degrees
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilt');
      card.style.transform = `translateY(-6px) rotateX(${(-py * MAX).toFixed(2)}deg) rotateY(${(px * MAX).toFixed(2)}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilt');
      card.style.transform = '';
    });
  });
}

/* ============ PROGRESS (localStorage) ============ */
const STORE_KEY = 'aimk_done_41_80';
function getDone() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
  catch { return []; }
}
function setDone(arr) { localStorage.setItem(STORE_KEY, JSON.stringify(arr)); }

function loadProgress() {
  const done = getDone();
  document.querySelectorAll('.card').forEach(card => {
    const n = +card.dataset.step;
    if (done.includes(n)) card.classList.add('is-done');
    card.querySelector('.card-done').addEventListener('click', () => toggleDone(card, n));
  });
  updateProgressUI();
}
function toggleDone(card, n) {
  let done = getDone();
  if (done.includes(n)) { done = done.filter(x => x !== n); card.classList.remove('is-done'); }
  else { done.push(n); card.classList.add('is-done'); burst(card); }
  setDone(done);
  updateProgressUI();
}
function updateProgressUI() {
  const total = document.querySelectorAll('.card').length;
  const done = getDone().filter(n => document.querySelector(`.card[data-step="${n}"]`)).length;
  const bar = document.getElementById('scrollProgress');
  // progress bar is scroll-based; we surface completion in the nav brand tooltip
  const brand = document.querySelector('.brand-text');
  if (brand) brand.setAttribute('data-progress', `${done}/${total}`);
}
function burst(card) {
  const b = document.createElement('span');
  b.className = 'done-burst';
  card.appendChild(b);
  setTimeout(() => b.remove(), 700);
}

/* ============ SCROLL REVEAL ============ */
function observeReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ============ ACTIVE NAV ============ */
function observeActiveNav() {
  const links = document.querySelectorAll('.nav-links a');
  const map = {};
  links.forEach(l => { const id = l.getAttribute('href').slice(1); map[id] = l; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(l => l.classList.remove('active'));
        map[e.target.id].classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.course-section, #yakun').forEach(s => io.observe(s));
}

/* ============ SCROLL PROGRESS + NAV SHRINK + TO-TOP ============ */
function onScroll() {
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
  document.getElementById('scrollProgress').style.transform = `scaleX(${scrolled})`;
  document.getElementById('nav').classList.toggle('shrink', h.scrollTop > 40);
  document.getElementById('toTop').classList.toggle('show', h.scrollTop > 600);
  // subtle parallax: shift the whole background layer
  if (!prefersReduced) {
    const bg = document.querySelector('.bg-deco');
    if (bg) bg.style.transform = `translateY(${Math.min(h.scrollTop * 0.04, 60)}px)`;
  }
}
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============ COUNTERS ============ */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const dur = 1400; const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  render();
  // reveal hero immediately
  document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in'));
  animateCounters();
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.getElementById('toTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  // smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const t = document.getElementById(id);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
});
