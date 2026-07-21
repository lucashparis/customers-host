// Declara imports de folhas de estilo com efeito colateral (ex.: `import './globals.css'`).
// O Next só declara `*.module.css`; sem isto, editores/TS com
// `noUncheckedSideEffectImports` acusam TS2882/TS2307 no import de CSS global.
declare module '*.css'
declare module '*.scss'
declare module '*.sass'
