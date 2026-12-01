//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, Input, ChangeDetectionStrategy} from "@angular/core";
import {MatFormFieldModule} from "@angular/material/form-field";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
  MatCardTitleGroup
} from "@angular/material/card";

//=============================================================================

@Component({
  selector: 'list-buttons',
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    :host {
      flex: 1 0 auto;
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
      gap: 8px;
      margin: 4px;
      min-height: 42px;
    }
  `]
})
export class ListButtons {}

//=============================================================================

@Component({
  selector: 'list-left',
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
  :host {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: stretch;
    overflow-x: hidden;
    overflow-y: auto;
  }`]
})
export class ListLeft {}

//=============================================================================

@Component({
  selector: 'list-content',
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    :host {
      flex: 1 1 auto;
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: stretch;
      overflow: hidden;
    }`]
})
export class ListContent {}

//=============================================================================

@Component({
  selector: 'title-buttons',
  template: `<ng-content></ng-content>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    :host {
    }`]
})
export class TitleButtons {}

//=============================================================================

@Component({
  selector: 'list-panel',
  templateUrl: './list-panel.html',
  styleUrls  :['./list-panel.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatFormFieldModule, FormsModule, ReactiveFormsModule, MatCard, MatCardContent, MatCardHeader, MatCardTitle, MatCardTitleGroup]
})

//=============================================================================

export class ListPanel {

  //-------------------------------------------------------------------------
  //---
  //--- Variables
  //---
  //-------------------------------------------------------------------------

  @Input() title? : string;

  //-------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //-------------------------------------------------------------------------

  constructor() {}
}

//=============================================================================
