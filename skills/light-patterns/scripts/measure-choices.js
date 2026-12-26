// Compares the options a page offers, so "the yes button is louder" becomes a number.
//
// Run this file in the page (the browser console, or any tool that evaluates JavaScript), then:
//
//   measureChoices(['#accept', 'Reject all'])
//
// Use a CSS selector or an exact button label (case insensitive). Use selectors for plain text,
// such as the small print beside a button. The keyboard flag estimates whether Tab can reach it.
// It looks inside open shadow roots. If a banner sits in an iframe, run it in that frame.

globalThis.measureChoices = function measureChoices(targets) {
  const CLICKABLE = 'button, a, input, label, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [onclick], [tabindex]'
  const round = (number) => Math.round(number * 10) / 10
  const shorten = (text) => (text.length > 60 ? `${text.slice(0, 59).trim()}…` : text)

  // Finding the option

  const roots = [document]
  for (const root of roots) {
    for (const element of root.querySelectorAll('*')) if (element.shadowRoot) roots.push(element.shadowRoot)
  }
  const textOf = (element) => {
    // Only button inputs use their value as a label. Never use a filled field as option text.
    let text
    if (element.matches('input[type="submit"], input[type="button"], input[type="reset"]')) text = element.value
    else if (!element.matches('input, textarea, select, option') && !element.isContentEditable) text = element.innerText
    return (text || element.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ')
  }
  const isVisible = (element) => {
    const { width, height } = element.getBoundingClientRect()
    const shown = element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) ?? getComputedStyle(element).visibility === 'visible'
    return width > 0 && height > 0 && shown
  }
  const find = (target) => {
    try {
      const matches = roots.flatMap((root) => [...root.querySelectorAll(target)])
      if (matches.length) return matches.find(isVisible) ?? matches[0]
    } catch {
      // Not a selector, so treat it as text.
    }
    const wanted = target.trim().replace(/\s+/g, ' ').toLowerCase()
    if (!wanted) return
    const options = roots.flatMap((root) => [...root.querySelectorAll(CLICKABLE)])
    const exact = options.filter((element) => textOf(element).toLowerCase() === wanted)
    return exact.find(isVisible) ?? exact[0]
  }
  const parentOf = (node) => node.assignedSlot ?? node.parentElement ?? node.getRootNode().host
  const inTabOrder = (control) => {
    if (control.tabIndex < 0 || control.matches(':disabled')) return false
    // An opacity-zero checkbox can still take focus via its visible label.
    if (!control.getClientRects().length || getComputedStyle(control).visibility !== 'visible') return false
    for (let node = control; node; node = parentOf(node)) if (node.inert) return false
    return true
  }

  // Reading colours the way they end up on screen

  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const pen = canvas.getContext('2d', { willReadFrequently: true })
  const toRgba = (color) => {
    pen.clearRect(0, 0, 1, 1)
    pen.fillStyle = color
    pen.fillRect(0, 0, 1, 1)
    const [red, green, blue, alpha] = pen.getImageData(0, 0, 1, 1).data
    return [red, green, blue, alpha / 255]
  }
  const layer = (top, bottom) => {
    const alpha = top[3] + bottom[3] * (1 - top[3])
    const mix = (i) => (alpha ? (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / alpha : 0)
    return [mix(0), mix(1), mix(2), alpha]
  }
  // Paints outwards from the element until nothing shows through. Returns null over an image or gradient.
  const colorOnScreen = (element, ownColor) => {
    let color = ownColor
    for (let node = element; node; node = parentOf(node)) {
      const style = getComputedStyle(node)
      if (color[3] < 1 && style.backgroundImage !== 'none') return null
      color = layer(color, toRgba(style.backgroundColor))
      color[3] *= Number(style.opacity)
    }
    return layer(color, [255, 255, 255, 1])
  }
  const luminance = (color) => {
    const [red, green, blue] = color.slice(0, 3).map((channel) => {
      const value = channel / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }
  const contrast = (a, b) => {
    if (!a || !b) return null
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return round((light + 0.05) / (dark + 0.05))
  }

  // Measuring

  const CLEAR = [0, 0, 0, 0]
  const options = targets.map((target) => {
    const element = find(target)
    if (!element) return { option: target, found: false }

    const box = element.getBoundingClientRect()
    const style = getComputedStyle(element)
    const background = colorOnScreen(element, CLEAR)
    const parent = parentOf(element)
    const control = element.control ?? element // A label stands for its checkbox.
    const clickable = element.matches(CLICKABLE) || style.cursor === 'pointer'
    return {
      option: shorten(textOf(element) || target),
      found: true,
      clickable,
      visible: isVisible(element),
      needsScrolling: box.bottom <= 0 || box.top >= innerHeight || box.right <= 0 || box.left >= innerWidth,
      width: Math.round(box.width),
      height: Math.round(box.height),
      area: Math.round(box.width * box.height),
      textSize: round(parseFloat(style.fontSize)),
      textWeight: Number(style.fontWeight),
      textContrast: contrast(colorOnScreen(element, toRgba(style.color)), background),
      fillContrast: parent ? contrast(background, colorOnScreen(parent, CLEAR)) : null, // 1 means no fill of its own
      keyboard: clickable ? inTabOrder(control) : null,
      box,
    }
  })

  const shown = options.filter((option) => option.visible)
  const sameRow = (a, b) => a.top < b.bottom && b.top < a.bottom
  const inOrder = [...shown].sort(({ box: a }, { box: b }) => (sameRow(a, b) ? a.left - b.left : a.top - b.top))
  for (const option of shown) option.position = inOrder.indexOf(option) + 1
  for (const option of options) delete option.box

  // Saying it in words

  const differences = []
  for (const item of options) {
    if (!item.found) differences.push(`No match for "${item.option}". Check the label, selector and frame.`)
    else if (!item.visible) differences.push(`"${item.option}" is in the page but can't be seen.`)
    else if (item.needsScrolling) differences.push(`"${item.option}" is out of view until you scroll.`)
    if (item.keyboard === false) differences.push(`"${item.option}" may be skipped by Tab. Check keyboard navigation.`)
  }
  for (const [key, label] of [['area', 'area'], ['textSize', 'text size'], ['textContrast', 'text contrast'], ['fillContrast', 'fill contrast']]) {
    const comparable = shown.filter((option) => option.clickable || key.startsWith('text'))
    const known = comparable.filter((option) => option[key]).sort((a, b) => b[key] - a[key])
    const [most, least] = [known[0], known[known.length - 1]]
    if (known.length > 1 && most[key] / least[key] >= 1.1) {
      differences.push(`"${most.option}" has ${round(most[key] / least[key])} times the ${label} of "${least.option}".`)
    }
    for (const option of comparable) {
      if (option[key] === null) differences.push(`The ${label} of "${option.option}" is unknown (image or gradient). Judge it by eye.`)
    }
  }
  return { options, differences }
}
