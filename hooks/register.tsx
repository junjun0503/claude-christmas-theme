import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { snowScene } from './scene'

// 0 to 10: how full the conversation's context is, in tenths.
const snow = atom({ plugin: 'christmas', key: 'snow' } as const, 0)

// A fresh chat has a light snowfall; a long one, a blizzard.
const flakeCount = (level: number): number => 25 + level * 12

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
    // A resumed chat starts with the snow it had.
    await measure($)

    return next(e)
  })

  // After each turn, read how full the context is and let the snow follow it.
  // Only a change of a whole tenth redraws the scene.
  const measure = async ($: EngineInterface): Promise<void> => {
    const usage = await $.session.usage()
    const percent = usage.context.percent ?? 0
    const level = Math.max(0, Math.min(10, Math.floor(percent / 10)))

    if ((await read($, snow)) !== level) {
      await update($, snow, () => level)
    }
  }

  on('turn.complete', async ($, e, next) => {
    const done = await next(e)

    if (e.agentId === undefined) {
      await measure($)
    }

    return done
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)
    const level = await read($, snow)

    return <Svg source={snowScene(flakeCount(level))} alt="静かに降る雪と、上に渡した電飾" />
  })
}
