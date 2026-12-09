//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, ChangeDetectionStrategy} from "@angular/core";
import {ModuleService} from "../../../service/module.service";
import {MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {MatBadge} from "@angular/material/badge";
import {Subscription} from "rxjs";
import {AbstractPanel} from "../../abstract.panel";
import {EventBusService} from "../../../service/eventbus.service";
import {LabelService} from "../../../service/label.service";
import {Router} from "@angular/router";
import {PlatformEventService} from "../../../service/platform-event.service";

//=============================================================================

@Component({
  selector: 'event-button',
  templateUrl: './event.button.html',
  styleUrls  :['./event.button.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon, MatIconButton, MatBadge]
})

//=============================================================================

export class EventButton extends AbstractPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  count : number = 0;

  eventSubscription? : Subscription;

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor(eventBusService      : EventBusService,
              labelService         : LabelService,
              router               : Router,
              private moduleService: ModuleService,
              private eventService : PlatformEventService) {
    super(eventBusService, labelService, router, "", "");
  }

  //-------------------------------------------------------------------------

  override init = () : void => {
    this.eventSubscription = this.eventService.getNewEventsCountStream().subscribe(
      ec => {
        this.count = ec.count
      }
    )
  }

  //-------------------------------------------------------------------------

  override destroy = () : void => {
    this.eventSubscription?.unsubscribe()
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
    this.moduleService.openEventViewer();
  }
}

//=============================================================================
