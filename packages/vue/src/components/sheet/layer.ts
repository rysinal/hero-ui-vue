type Visibility = { inert: string | null; ariaHidden: string | null }

const layers: HTMLElement[] = []
const hidden = new Map<HTMLElement, Visibility>()
let pageOverflow: string | undefined

function setAttribute(node: HTMLElement, name: string, previous: string | null) {
  if (previous === null) node.removeAttribute(name)
  else node.setAttribute(name, previous)
}

function outsideOf(top?: HTMLElement) {
  const outside = new Set<HTMLElement>()
  let element = top
  while (element && element !== document.body && element.parentElement) {
    const parent = element.parentElement
    for (const sibling of parent.children) {
      if (sibling !== element && sibling instanceof HTMLElement) outside.add(sibling)
    }
    element = parent
  }
  return outside
}

function updateLayers() {
  const outside = outsideOf(layers.at(-1))
  for (const [node, previous] of hidden) {
    if (outside.has(node)) continue
    setAttribute(node, 'inert', previous.inert)
    setAttribute(node, 'aria-hidden', previous.ariaHidden)
    hidden.delete(node)
  }
  for (const node of outside) {
    if (hidden.has(node)) continue
    hidden.set(node, { inert: node.getAttribute('inert'), ariaHidden: node.getAttribute('aria-hidden') })
    node.setAttribute('inert', '')
    node.setAttribute('aria-hidden', 'true')
  }
}

export function isTopSheet(element: HTMLElement | null) {
  return element === layers.at(-1)
}

export function mountSheetLayer(element: HTMLElement) {
  if (layers.length === 0) {
    pageOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  layers.push(element)
  updateLayers()

  return () => {
    const index = layers.indexOf(element)
    if (index === -1) return
    layers.splice(index, 1)
    updateLayers()
    if (layers.length === 0) document.body.style.overflow = pageOverflow ?? ''
  }
}
