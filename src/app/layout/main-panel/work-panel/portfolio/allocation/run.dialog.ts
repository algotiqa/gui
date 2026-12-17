//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {MatButtonModule} from "@angular/material/button";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {Component, Inject, ChangeDetectionStrategy, ViewChild} from "@angular/core";
import {Router} from "@angular/router";
import {MatChipsModule} from "@angular/material/chips";
import {MatCheckboxModule} from "@angular/material/checkbox";

import {MatTabsModule} from "@angular/material/tabs";
import {FormsModule} from "@angular/forms";
import {InputNumber} from "../../../../../component/form/input-number/input-number";
import {AbstractPanel} from "../../../../../component/abstract.panel";
import {EventBusService} from "../../../../../service/eventbus.service";
import {LabelService} from "../../../../../service/label.service";
import {PortfolioService} from "../../../../../service/portfolio.service";
import {DialogData} from "./dialog-data";
import {AllocationSpec} from "../../../../../model/allocation";
import {PorPortfolio} from "../../../../../model/model";
import {InputTextRequired} from "../../../../../component/form/input-text-required/input-text-required";

//=============================================================================

@Component({
  selector: 'allocation-run-dialog',
  templateUrl: 'run.dialog.html',
  styleUrls:  ['run.dialog.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatDialogModule, MatButtonModule, MatChipsModule, MatCheckboxModule, InputNumber, MatTabsModule, FormsModule, InputTextRequired]
})

//=============================================================================

export class AllocationRunDialog extends AbstractPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  p : PorPortfolio = new PorPortfolio()

  capital? : number

  @ViewChild("aCapitCtrl")  aCapitCtrl? : InputNumber

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor(eventBusService         : EventBusService,
              labelService            : LabelService,
              router                  : Router,
              private portfolioService: PortfolioService,
              private dialogRef       : MatDialogRef<AllocationRunDialog>,
              @Inject(MAT_DIALOG_DATA) public data: DialogData) {

    super(eventBusService, labelService, router, "dialog.allocationRun");
    this.p       = data.portfolio
    this.capital = data.portfolio.accountCurrentCapital
  }

  //-------------------------------------------------------------------------
  //---
  //--- Public methods
  //---
  //-------------------------------------------------------------------------

  override init = () : void => {
  }

  //-------------------------------------------------------------------------
  //---
  //--- Public methods
  //---
  //-------------------------------------------------------------------------

  runEnabled() : boolean|undefined {
    return this.aCapitCtrl?.isValid()
  }

  //-------------------------------------------------------------------------
  //---
  //--- Event handling
  //---
  //-------------------------------------------------------------------------

  onRunClick() {
    let spec = new AllocationSpec();
    spec.portfolioId = this.p.id;
    spec.capital     = this.capital

    this.portfolioService.addAllocation(spec).subscribe(res => {
      this.dialogRef.close(true)
    })
  }

  //-------------------------------------------------------------------------
  //---
  //--- Private methods
  //---
  //-------------------------------------------------------------------------

}

//=============================================================================
