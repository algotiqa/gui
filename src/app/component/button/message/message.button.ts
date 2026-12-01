//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, HostBinding, Input, ChangeDetectionStrategy} from "@angular/core";
import {FlatButton} from "../../form/flat-button/flat-button";
import {LabelService} from "../../../service/label.service";
import {MatIconButton} from "@angular/material/button";
import {MatMenu, MatMenuItem, MatMenuTrigger} from "@angular/material/menu";
import {MatDivider} from "@angular/material/list";

//=============================================================================

@Component({
  selector: 'message-button',
  templateUrl: './message.button.html',
  styleUrls  :['./message.button.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIconButton, MatMenuTrigger, MatMenu, MatDivider]
})

//=============================================================================

export class MessageButton {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  @Input() icon  : string = ""
  @Input() color : string = ""
  @Input() type  : string = "info"
  @Input() items : string[] = []

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor() {
  }

  //-------------------------------------------------------------------------
  //---
  //--- Utility methods
  //---
  //-------------------------------------------------------------------------

  getIcon() : string {
    if (this.icon != "") {
      return this.icon
    }

    if (this.type == "info") {
      return "info"
    }

    return "warning"
  }

  //-------------------------------------------------------------------------

  getColor() : string {
    if (this.color != "") {
      return this.color
    }

    if (this.type == "info") {
      return "#0080FF"
    }

    return "#B02000"
  }

  //-------------------------------------------------------------------------
  //---
  //--- Events
  //---
  //-------------------------------------------------------------------------

  public clear() {
    this.items = []
  }

  //-------------------------------------------------------------------------

  public add(item : string) {
    this.items.push(item)
  }

  //-------------------------------------------------------------------------
  //--- Disabled click prevention
  //--- This adds 'pointer-events: none' to the <flat-button> tag when disabled is true

  @HostBinding('style.pointer-events')
  get pointerEvents() {
    return this.items.length == 0
              ? 'none'
              : 'auto';
  }
}

//=============================================================================
