//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, ViewChild, ChangeDetectionStrategy} from '@angular/core';
import {MatInputModule}       from "@angular/material/input";
import {MatCardModule}        from "@angular/material/card";
import {MatIconModule}        from "@angular/material/icon";
import {MatButtonModule}      from "@angular/material/button";
import {FlexTableColumn, ListResponse, ListService} from "../../../../../model/flex-table";
import {AbstractPanel}        from "../../../../../component/abstract.panel";
import {FlexTablePanel}       from "../../../../../component/panel/flex-table/flex-table.panel";
import {LabelService}         from "../../../../../service/label.service";
import {EventBusService}      from "../../../../../service/eventbus.service";
import {Router, RouterModule} from "@angular/router";
import {Url} from "../../../../../model/urls";
import {AppEvent} from "../../../../../model/event";
import {interval, Observable, Subscription} from "rxjs";
import {ListButtons, ListContent, ListPanel} from "../../../../../component/panel/list-panel/list-panel";
import {ViewButton} from "../../../../../component/button/view/view.button";
import {NavigationService} from "../../../../../service/navigation.service";
import {Allocation, AllocationFull, AllocationStatus} from "../../../../../model/allocation";
import {PortfolioService} from "../../../../../service/portfolio.service";
import {SelectTextRequired} from "../../../../../component/form/select-optional/select-optional";
import {PorPortfolio} from "../../../../../model/model";
import {AllocationRunTypeStyler, AllocationStatusStyler} from "../../../../../component/panel/flex-table/icon-sylers";
import {IsoDateTranscoder} from "../../../../../component/panel/flex-table/transcoders";
import {RunButton} from "../../../../../component/button/run/run.button";
import {DeleteButton} from "../../../../../component/button/delete/delete.button";
import {MatDialog} from "@angular/material/dialog";
import {DialogData} from "./dialog-data";
import {AllocationRunDialog} from "./run.dialog";

//=============================================================================

@Component({
    selector: 'allocation-list',
    templateUrl: './allocation.list.html',
    styleUrls:  ['./allocation.list.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatButtonModule, MatCardModule, MatIconModule, MatInputModule, RouterModule, FlexTablePanel, ListButtons, ListContent, ListPanel, ViewButton, SelectTextRequired, RunButton, DeleteButton]
})

//=============================================================================

export class AllocationListPanel extends AbstractPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  portfolioId: number = 0
  portfolios : PorPortfolio[] = []

  columns  : FlexTableColumn[] = [];
  service  : ListService<AllocationFull>;
  selection: Allocation[] = []
  disRun   : boolean = true;
  disView  : boolean = true;
  disDelete: boolean = true;

  @ViewChild("table") table : FlexTablePanel<AllocationFull>|null = null;

  private reloadInterval? : Subscription;

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor(eventBusService          : EventBusService,
              labelService             : LabelService,
              router                   : Router,
              public  dialog           : MatDialog,
              private navigationService: NavigationService,
              private portfolioService : PortfolioService) {

    super(eventBusService, labelService, router, "portfolio.allocation", "allocation");

    this.navigationService.set()
    this.service = this.getAllocations;

    eventBusService.subscribeToApp(AppEvent.ALLOCATION_LIST_RELOAD, () => {
      this.table?.reload()
      this.updateButtons([])
    })

    portfolioService.getPortfolios().subscribe(
      result => {
        this.portfolios = result.result
        this.portfolios.forEach( p => {
          p.name = p.accountCode +" --> "+ p.name
        })

        //--- Add "all" option

        let all = {
          id  : 0,
          name: this.loc("all"),
        }

        // @ts-ignore
        this.portfolios = [ all, ...this.portfolios ]
      })
  }

  //-------------------------------------------------------------------------

  override init = () : void => {
    this.setupColumns();
    this.reloadInterval = interval(1500).subscribe(
      result => {
        if (this.areTherePendingAllocations()) {
          this.table?.reload()
        }
      }
    )
  }

  //-------------------------------------------------------------------------

  override destroy = () : void => {
    this.reloadInterval?.unsubscribe()
  }

  //-------------------------------------------------------------------------
  //---
  //--- Events
  //---
  //-------------------------------------------------------------------------

  onPortfolioChange(porId : number) : void {
    this.disRun = porId == 0
    this.table?.reload()
  }

  //-------------------------------------------------------------------------

  onRowSelected(selection : Allocation[]) {
    this.selection = selection
    this.updateButtons(selection);
  }

  //-------------------------------------------------------------------------

  onRunClick() {
    let p = this.findPortfolio(this.portfolioId)
    if (p == null) {
      return
    }

    const dialogRef = this.dialog.open(AllocationRunDialog, {
      minWidth : "450px",
      data: <DialogData>{
        portfolio: p,
      }
    })

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.table?.reload()
      }
    })
  }

  //-------------------------------------------------------------------------

  onViewClick() {
    // @ts-ignore
    let selection = this.table.getSelection();

    if (selection.length > 0) {
      this.navigateTo([ Url.Portfolio_Allocations, selection[0].id ]);
    }
  }

  //-------------------------------------------------------------------------

  onDeleteClick() {
    if (this.selection.length != 0) {
      let ids = this.selection.map( e => { return e.id })

      this.portfolioService.deleteAllocations(ids).subscribe(
        res => {
          this.emitToApp(new AppEvent<any>(AppEvent.ALLOCATION_LIST_RELOAD))
        }
      )
    }
  }

  //-------------------------------------------------------------------------
  //---
  //--- Init methods
  //---
  //-------------------------------------------------------------------------

  setupColumns = () => {
    let p = this.labelService.getLabel("model.allocation");

    this.columns = [
      new FlexTableColumn(p, "accountCode"),
      new FlexTableColumn(p, "portfolioName"),
      new FlexTableColumn(p, "runDate", new IsoDateTranscoder()),
      new FlexTableColumn(p, "runType", undefined, new AllocationRunTypeStyler()),
      new FlexTableColumn(p, "status",  undefined, new AllocationStatusStyler()),
      new FlexTableColumn(p, "accountCapital"),
      new FlexTableColumn(p, "accountCurrencyCode"),
    ]
  }

  //-------------------------------------------------------------------------
  //---
  //--- Private methods
  //---
  //-------------------------------------------------------------------------

  private getAllocations = (): Observable<ListResponse<Allocation>> => {
    return this.portfolioService.getAllocations(this.portfolioId);
  }

  //-------------------------------------------------------------------------

  private updateButtons = (selection : Allocation[]) => {
    this.disView   = (selection.length != 1)
    this.disDelete = (selection.length == 0)
  }

  //-------------------------------------------------------------------------

  private areTherePendingAllocations() : boolean {
    let res = false

    this.table?.getLoadedData().forEach((alloc) => {
      res = res || (alloc.status == AllocationStatus.Waiting || alloc.status == AllocationStatus.Running)
    })

    return res
  }

  //-------------------------------------------------------------------------

  private findPortfolio(id:number) : PorPortfolio|null {
    for (let i=0; i<this.portfolios.length; i++) {
      let p = this.portfolios[i]
      if (p.id == id) {
        return p
      }
    }

    return null
  }
}

//=============================================================================
