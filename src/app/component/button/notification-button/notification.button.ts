//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, Input, ChangeDetectionStrategy} from "@angular/core";
import {ModuleService} from "../../../service/module.service";
import {MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatBadge} from "@angular/material/badge";
import {EventService} from "../../../service/event.service";
import {interval, Subscription} from "rxjs";
import {Setting} from "../../../model/setting";
import {AbstractPanel} from "../../abstract.panel";
import {EventBusService} from "../../../service/eventbus.service";
import {LabelService} from "../../../service/label.service";
import {Router} from "@angular/router";

//=============================================================================

@Component({
  selector: 'notification-button',
  templateUrl: './notification.button.html',
  styleUrls  :['./notification.button.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon, MatIconButton, MatBadge]
})

//=============================================================================

export class NotificationButton extends AbstractPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  count : number = 4;

  reloadInterval? : Subscription;

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor(eventBusService      : EventBusService,
              labelService         : LabelService,
              router               : Router,
              private moduleService: ModuleService,
              private eventService : EventService) {
    super(eventBusService, labelService, router, "", "");
  }

  //-------------------------------------------------------------------------

  override init = () : void => {
    this.reloadInterval = interval(5000).subscribe(
      result => {
        this.refresh()
      }
    )
  }

  //-------------------------------------------------------------------------

  override destroy = () : void => {
    this.reloadInterval?.unsubscribe()
  }

  //-------------------------------------------------------------------------
  //---
  //--- Utility
  //---
  //-------------------------------------------------------------------------

  icon() : string {
    if (this.count == 0) {
      return "notifications"
    }

    return "notifications_active"
  }

  //-------------------------------------------------------------------------
  //---
  //--- Events
  //---
  //-------------------------------------------------------------------------

  onClick() {
//    this.moduleService.openHelpViewer(this.help);
  }

  //-------------------------------------------------------------------------
  //---
  //--- Poller
  //---
  //-------------------------------------------------------------------------

  private refresh() {
    this.eventService.getNewEventsCount().subscribe(res => {
      this.count = res
    })
  }
}

//=============================================================================
