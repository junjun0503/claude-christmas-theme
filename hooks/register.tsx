import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SNOW_SCENE } from './scene'

// Snowy paper by day, a pine wood at night. Green leads, red and gold follow.
const { theme, problems } = makeColors({
  label: 'Christmas',
  roles: { accent: '#1e7b55', danger: '#c0392b', success: '#5c8a2a', warning: '#b8860b', pro: '#8a4f7d' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1ece4',
        'surface-1': '#f6f2ec',
        'surface-2': '#fbf9f5',
        'text-primary': '#1f2a24',
        'text-secondary': '#44524a',
        'text-muted': '#5d6a62',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#10201a',
        'surface-1': '#162820',
        'surface-2': '#1c3027',
        'surface-3': '#213529',
        'text-primary': '#f1ebdd',
        'text-secondary': '#cdd3c4',
        'text-muted': '#a3ad9d',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'snow', glass: { blur: 1, opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.log(`christmas: ${set.reason}`)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SNOW_SCENE} alt="静かに降る雪と、上に渡した電飾" />
  })
}
