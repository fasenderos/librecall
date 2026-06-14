// Type declarations for CSS modules and side-effect CSS imports
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.css' {
  // Side-effect import (e.g., import '@/global.css')
}
