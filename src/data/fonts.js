export const fonts = [
  { id: "inter", name: "Inter", family: '"Inter", Arial, sans-serif' },
  { id: "roboto", name: "Roboto", family: '"Roboto", Arial, sans-serif' },
  { id: "montserrat", name: "Montserrat", family: '"Montserrat", Arial, sans-serif' },
  { id: "open-sans", name: "Open Sans", family: '"Open Sans", Arial, sans-serif' },
  { id: "playfair", name: "Playfair Display", family: '"Playfair Display", Georgia, serif' },
];

export function getFont(id) {
  return fonts.find(font => font.id === id) ?? fonts[0];
}
