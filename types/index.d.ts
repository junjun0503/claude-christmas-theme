declare module 'claude-code' {
  interface PluginState {
    christmas: {
      // How heavily it snows: 0 (a fresh chat) to 10 (a full context window).
      snow: number
    }
  }
}

export {}
