//=============================================================================
//===
//=== Copyright (C) 2025-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, ChangeDetectionStrategy, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {AbstractPanel} from "../../component/abstract.panel";
import {EventBusService} from "../../service/eventbus.service";
import {LabelService} from "../../service/label.service";
import {ModuleTitlePanel} from "../../component/panel/module-title/module-title.panel";
import {FlexTablePanel} from "../../component/panel/flex-table/flex-table.panel";
import {ListButtons, ListContent, ListPanel} from "../../component/panel/list-panel/list-panel";
import {FlexTableColumn, ListService} from "../../model/flex-table";
import {AppEvent} from "../../model/event";
import {PlatformEventService} from "../../service/platform-event.service";
import {PlatformEvent} from "../../model/platform-event";
import {DeleteButton} from "../../component/button/delete/delete.button";
import {IsoDateTranscoder} from "../../component/panel/flex-table/transcoders";
import {EventLevelStyler} from "../../component/panel/flex-table/icon-sylers";
import {SetAsReadButton} from "../../component/button/set-as-read/set-as-read.button";

//=============================================================================

@Component({
  selector: "event-viewer",
  templateUrl: './event-viewer.panel.html',
  styleUrls : ['./event-viewer.panel.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ModuleTitlePanel,
    FlexTablePanel,
    ListButtons,
    ListContent,
    ListPanel,
    DeleteButton,
    SetAsReadButton,
  ]
})

//=============================================================================

export class EventViewerPanel extends AbstractPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  columns  : FlexTableColumn[] = [];
  service  : ListService<PlatformEvent>;
  selection: PlatformEvent[] = []
  disDelete: boolean = true;

  @ViewChild("table") table : FlexTablePanel<PlatformEvent>|null = null;

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor(eventBusService      : EventBusService,
              labelService         : LabelService,
              router               : Router,
              private eventService : PlatformEventService) {

    super(eventBusService, labelService, router, "module.event", "event");

    this.service = eventService.getEvents

    eventBusService.subscribeToApp(AppEvent.PLATFORMEVENT_LIST_RELOAD, () => {
      this.table?.reload()
      this.updateButtons([])
    })
  }

  //-------------------------------------------------------------------------
  //---
  //--- Init methods
  //---
  //-------------------------------------------------------------------------

  override init = () : void => {
    this.setupColumns();
  }

  //-------------------------------------------------------------------------
  //---
  //--- Events
  //---
  //-------------------------------------------------------------------------

  onRowSelected(selection : PlatformEvent[]) {
    this.selection = selection
    this.updateButtons(selection);
  }

  //-------------------------------------------------------------------------

  onRowExpanded(e : PlatformEvent) {
    let ids = [ e.id ]

    this.eventService.setEventsAsViewed(ids).subscribe(
      res => {
        e.viewed = true
      }
    )
  }

  //-------------------------------------------------------------------------

  onSetAsReadClick() {
    if (this.selection.length != 0) {
      let ids = this.selection.map( e => { return e.id })

      this.eventService.setEventsAsViewed(ids).subscribe(
        res => {
          this.selection.forEach(e => { e.viewed = true })
        }
      )
    }
  }

  //-------------------------------------------------------------------------

  onDeleteClick() {
    if (this.selection.length != 0) {
      let ids = this.selection.map( e => { return e.id })

      this.eventService.deleteEvents(ids).subscribe(
        res => {
          this.emitToApp(new AppEvent<any>(AppEvent.PLATFORMEVENT_LIST_RELOAD))
        }
      )
    }
  }

  //-------------------------------------------------------------------------

  onCloseClick() : void {
    window.close()
  }

  //-------------------------------------------------------------------------
  //---
  //--- Init methods
  //---
  //-------------------------------------------------------------------------

  isBold(row : PlatformEvent) : boolean {
    return !row.viewed
  }

  //-------------------------------------------------------------------------

  setupColumns = () => {
    let bp = this.labelService.getLabel("model.platformEvent");

    this.columns = [
      new FlexTableColumn(bp, "level", undefined, new EventLevelStyler()),
      new FlexTableColumn(bp, "title"),
      new FlexTableColumn(bp, "eventDate"),
    ]
  }

  //-------------------------------------------------------------------------
  //---
  //--- Private methods
  //---
  //-------------------------------------------------------------------------

  private updateButtons = (selection : PlatformEvent[]) => {
    this.disDelete = (selection.length == 0)
  }
}

//=============================================================================
