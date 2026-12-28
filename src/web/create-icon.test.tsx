import type { SVGProps } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { createGlyph, createIcon } from './create-icon'

function Svg(props: SVGProps<SVGSVGElement>) {
  return <svg {...props} />
}

describe('createIcon', () => {
  it('stamps the icon id when the caller asks for nothing', () => {
    const Icon = createIcon('home-icon', Svg)

    expect(renderToStaticMarkup(<Icon />)).toContain('data-testid="home-icon"')
  })

  it('lets the caller name the icon it rendered', () => {
    const Icon = createIcon('info-icon', Svg)

    const markup = renderToStaticMarkup(
      <Icon data-testid="label-tooltip-icon" />,
    )

    expect(markup).toContain('data-testid="label-tooltip-icon"')
    expect(markup).not.toContain('data-testid="info-icon"')
  })
})

describe('createGlyph', () => {
  it('stamps the glyph id when the caller asks for nothing', () => {
    const Glyph = createGlyph('bus-icon', 'M0 0h24')

    expect(renderToStaticMarkup(<Glyph />)).toContain('data-testid="bus-icon"')
  })

  it('lets the caller name the glyph it rendered', () => {
    const Glyph = createGlyph('bus-icon', 'M0 0h24')

    const markup = renderToStaticMarkup(<Glyph data-testid="route-marker" />)

    expect(markup).toContain('data-testid="route-marker"')
    expect(markup).not.toContain('data-testid="bus-icon"')
  })
})
