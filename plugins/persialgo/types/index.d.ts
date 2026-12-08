// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 kuialek. Part of PersiAlgo, https://github.com/kuialek/persialgo (see LICENSE).
// PersiAlgo's $.state contract: the values the mod keeps for the session.
// isOn: whether persi/ exists in this project (null until first checked).
// isDismissed: whether the "Turn on" band was dismissed in this project.
// startBand: how many other conversations the start band offers (0: hidden).
// recentPick: what the user chose there to load at start (null: the default).
// recentDefault: what the project loads when nothing is picked (persi/settings.json).
// current: what the mod knows of this conversation. Kept here, it survives a reload of the
// mod's code, so a reload isn't taken for a new conversation.
export type OnFlag = boolean | null
export type RecentMode = 'auto' | 'all' | 'none'
export type RecentPick = RecentMode | null
export type Current = {
  // The conversation this belongs to (null: none started yet in this session).
  id: string | null
  // Whether persi/ is in its context already; false: the next message loads it.
  loaded: boolean
  // The conversation whose last exchanges the next load shows first (/clear, compaction).
  continues: string | null
  // state.md as this conversation last saw it (mtime:size), to tell when another changed it.
  stateSeen: string | null
  // The user's message, kept until the reply ends so the exchange can be recorded.
  pending: string
}

declare module 'claude-code' {
  interface PluginState {
    persialgo: {
      isOn: OnFlag
      isDismissed: boolean
      startBand: number
      recentPick: RecentPick
      recentDefault: RecentMode
      current: Current
    }
  }
}
