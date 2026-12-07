// PersiAlgo's $.state contract: the values the mod keeps for the session.
// isOn: whether persi/ exists in this project (null until first checked).
// isDismissed: whether the "Turn on" band was dismissed in this project.
export type OnFlag = boolean | null

declare module 'claude-code' {
  interface PluginState {
    persialgo: { isOn: OnFlag; isDismissed: boolean }
  }
}
