import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Arancione acceso: la finestra di Claude si riconosce al primo sguardo.
const { theme, problems } = makeColors({
  label: 'Arancione Claude',
  roles: { accent: '#e8620c', danger: '#c62f3c', success: '#2f8a4a', warning: '#b08a0a', pro: '#7a4fc4' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fbd9bd',
        'surface-1': '#fde4cf',
        'surface-2': '#fff0e3',
        'text-primary': '#2e1505',
        'text-secondary': '#553117',
        'text-muted': '#6e4526',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2e1505',
        'surface-1': '#3a1b07',
        'surface-2': '#45220a',
        'surface-3': '#4a250c',
        'text-primary': '#fff1e6',
        'text-secondary': '#f0d2bb',
        'text-muted': '#d1ae92',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })
}
