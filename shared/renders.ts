declare global {
  interface Window {
    __renders: number
  }
}

window.__renders = 0

/**
 * Call once each time a row's render code runs.
 *
 * Changing a global during render is normally a mistake, because render code
 * should be pure. It is safe here because nothing on screen reads the counter:
 * it only observes how often rows render.
 */
export function countRender(): void {
  window.__renders += 1
  console.log(window.__renders,"countRender");
  
}
