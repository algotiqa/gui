//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

export interface PlatformEventCount {
  count: number;
}

//=============================================================================

export class PlatformEvent {
  id        : number = 0
  username? : string
  eventDate?: Date
  level?    : number
  title?    : string
  message?  : string
  viewed    : boolean = false
}

//=============================================================================
