import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { HeartFilledIcon } from './heart-filled-icon'
import { HeartIcon } from './heart-icon'

describe('HeartFilledIcon', () => {
  it('answers to an id of its own', () => {
    expect(renderToStaticMarkup(<HeartFilledIcon />)).toContain(
      'data-testid="icon-heart-filled"',
    )
  })

  it('draws a different heart from the outline one', () => {
    // A saved / favourited toggle needs the solid heart: filling the outline
    // drawing through `fill` does nothing, because Solar paints its strokes
    // as shapes rather than tracing them.
    expect(renderToStaticMarkup(<HeartFilledIcon />)).not.toBe(
      renderToStaticMarkup(<HeartIcon />).replace(
        'icon-heart',
        'icon-heart-filled',
      ),
    )
  })
})
