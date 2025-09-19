/// <reference types="vite/client" />

// Allow importing ?url assets (used for pdf.js worker)
declare module '*?url' {
  const url: string;
  export default url;
}
