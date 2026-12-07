//=============================================================================
//===
//=== Copyright (C) 2022-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Component, ChangeDetectionStrategy}         from "@angular/core";
import {MatIconModule}     from "@angular/material/icon";
import {MatToolbarModule}  from "@angular/material/toolbar";
import {MatButtonModule}   from "@angular/material/button";
import {MatMenuModule}     from "@angular/material/menu";
import {MatDividerModule}  from "@angular/material/divider";
import {AppEvent, ErrorEvent} from "../../model/event";
import {EventBusService}   from "../../service/eventbus.service";
import {LabelService}      from "../../service/label.service";
import {SessionService}    from "../../service/session.service";
import {InventoryService}  from "../../service/inventory.service";
import {AbstractPanel} from "../../component/abstract.panel";
import {Router, RouterModule} from "@angular/router";
import {MatSnackBar, MatSnackBarModule} from "@angular/material/snack-bar";
import {MatProgressSpinnerModule} from "@angular/material/progress-spinner";
import {Platform} from "../../model/platform";
import {HelpButton} from "../../component/button/help/help.button";
import {NotificationButton} from "../../component/button/notification-button/notification.button";

//=============================================================================

@Component({
    selector: 'header-panel',
    templateUrl: './header-panel.html',
    styleUrls: ['./header-panel.scss'],
  imports: [MatButtonModule, MatIconModule, MatToolbarModule, MatMenuModule, MatDividerModule, RouterModule, MatSnackBarModule, MatProgressSpinnerModule, HelpButton, NotificationButton],
    changeDetection: ChangeDetectionStrategy.Eager,
    providers: []
})

//=============================================================================

export class HeaderPanel extends AbstractPanel {

  spinnerHidden   = true
  platformVersion = Platform.Version;

	//-------------------------------------------------------------------------
	//---
	//--- Constructor
	//---
	//-------------------------------------------------------------------------

	constructor(eventBusService  : EventBusService,
	            labelService     : LabelService,
              router           : Router,
              private _snackBar: MatSnackBar,
              public  sessionService   : SessionService,
              private inventoryService : InventoryService) {
		super(eventBusService, labelService, router, "header");

    eventBusService.subscribeToError(this.onError)
    eventBusService.subscribeToApp(AppEvent.SUBMIT_START, this.onSubmitStart)
    eventBusService.subscribeToApp(AppEvent.SUBMIT_END,   this.onSubmitEnd)

	}

	//-------------------------------------------------------------------------
	//---
	//--- Events
	//---
	//-------------------------------------------------------------------------

  onLogout = (): void => {
    this.sessionService.logout();
  };

  //-------------------------------------------------------------------------

	onMenuClick() {
		let event : AppEvent = new AppEvent(AppEvent.MENU_BUTTON_CLICK);
		this.eventBusService.emitToApp(event);
	}

  //-------------------------------------------------------------------------

  private onError = (event : ErrorEvent) => {
    this._snackBar.open(""+ event.error, "Ok")
  }

  //-------------------------------------------------------------------------

  private onSubmitStart = (event : AppEvent) => {
    this.spinnerHidden = false
  }

  //-------------------------------------------------------------------------

  private onSubmitEnd = (event : AppEvent) => {
    this.spinnerHidden = true
  }

  //-------------------------------------------------------------------------
  //---
  //--- Private methods
  //---
  //-------------------------------------------------------------------------
}

//=============================================================================
