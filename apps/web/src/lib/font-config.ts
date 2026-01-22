// Font configuration - using system fonts for now
// Google Fonts disabled due to network issues

// Export font class mapping for use in components
export const FONT_CLASS_MAP = {
  Inter: "",
  Roboto: "",
  "Open Sans": "",
  "Playfair Display": "",
  "Comic Neue": "",
  Arial: "",
  Helvetica: "",
  "Times New Roman": "",
  Georgia: "",
} as const;

// Export individual fonts for use in layout
export const fonts = {
  inter: { className: "" },
  roboto: { className: "" },
  openSans: { className: "" },
  playfairDisplay: { className: "" },
  comicNeue: { className: "" },
};

// Default font for the body
export const defaultFont = { className: "" };
