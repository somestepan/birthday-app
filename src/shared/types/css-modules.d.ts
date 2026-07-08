// Swiper ships plain CSS without type declarations. These are side-effect
// imports (`import 'swiper/css'`); declare them so TS/`noUncheckedSideEffectImports`
// is satisfied.
declare module 'swiper/css';
declare module 'swiper/css/*';
