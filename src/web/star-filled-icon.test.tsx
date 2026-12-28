import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { StarFilledIcon } from './star-filled-icon'
import { StarIcon } from './star-icon'

function fillRuleOf(markup: string) {
  return /fill-rule="(\w+)"/.exec(markup)?.[1]
}

describe('StarFilledIcon', () => {
  it('answers to an id of its own', () => {
    expect(renderToStaticMarkup(<StarFilledIcon />)).toContain(
      'data-testid="icon-star-filled"',
    )
  })

  it('paints the star instead of tracing it', () => {
    // The outline star is one path traced around the shape and punched hollow
    // by the even-odd rule; a solid star is the same drawing without the hole.
    expect(fillRuleOf(renderToStaticMarkup(<StarIcon />))).toBe('evenodd')
    expect(fillRuleOf(renderToStaticMarkup(<StarFilledIcon />))).toBeUndefined()
  })

  it('draws a different star from the outline one', () => {
    expect(renderToStaticMarkup(<StarFilledIcon />)).not.toBe(
      renderToStaticMarkup(<StarIcon />).replace(
        'icon-star',
        'icon-star-filled',
      ),
    )
  })
})
