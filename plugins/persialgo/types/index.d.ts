// PersiAlgo's $.state contract: the values the mod keeps for the session.
// isOn: whether persi/ exists in this project (null until first checked).
// isDismissed: whether the "Turn on" band was dismissed in this project.
// startBand: how many other conversations the start band offers (0: hidden).
// recentPick: what the user chose there to load at start (null: the default).
// recentDefault: what the project loads when nothing is picked (persi/settings.json).
export type OnFlag = boolean | null
export type RecentMode = 'auto' | 'all' | 'none'
export type RecentPick = RecentMode | null

declare module 'claude-code' {
  interface PluginState {
    persialgo: { isOn: OnFlag; isDismissed: boolean; startBand: number; recentPick: RecentPick; recentDefault: RecentMode }
  }
}
