import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PinIcon } from './pin-icon'
import { PinOffIcon } from './pin-off-icon'

describe('PinOffIcon', () => {
  it('answers to an id of its own', () => {
    expect(renderToStaticMarkup(<PinOffIcon />)).toContain(
      'data-testid="icon-pin-off"',
    )
  })

  it("draws Solar's pin, clipped around the slash", () => {
    // The pair has to read as one family: the same pin outline as PinIcon,
    // cut where the slash crosses it.
    const pin = renderToStaticMarkup(<PinIcon />).match(/ d="([^"]+)"/)?.[1]
    const markup = renderToStaticMarkup(<PinOffIcon />)

    expect(pin).toBeDefined()
    expect(markup).toContain(`d="${pin}"`)
    expect(markup).toMatch(/clip-path="url\(#[^)]+\)"/)
    expect(markup).toContain('d="M2.5 2.5L21.5 21.5"')
  })

  it('gives each instance its own clip path id', () => {
    const markup = renderToStaticMarkup(
      <>
        <PinOffIcon />
        <PinOffIcon />
      </>,
    )
    const ids = [...markup.matchAll(/<clipPath id="([^"]+)"/g)].map(
      (match) => match[1],
    )

    expect(ids).toHaveLength(2)
    expect(new Set(ids).size).toBe(2)
  })

  it('names itself only when labelled', () => {
    expect(renderToStaticMarkup(<PinOffIcon />)).toContain('aria-hidden="true"')
    expect(
      renderToStaticMarkup(<PinOffIcon accessibilityLabel="Unpin" />),
    ).toContain('aria-label="Unpin"')
  })
})
