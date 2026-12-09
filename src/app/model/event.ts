//=============================================================================
//===
//=== Copyright (C) 2023-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

//=============================================================================
//===
//=== AppEvents
//===
//=============================================================================

export class AppEvent<T = any>  {

	//-------------------------------------------------------------------------

	constructor(public code           : string,
              public params?        : T,
              public propagateCode? : string) {}

	//-------------------------------------------------------------------------
	//--- System events
	//-------------------------------------------------------------------------

	static ANY                : string = "*";
	static SUBMIT_START       : string = "submit.start";
	static SUBMIT_END         : string = "submit.end";
  static LOCALIZATION_READY : string = "localization.ready";
  static PRESETS_READY      : string = "presets.ready";
	static LOGIN_SUCCESS      : string = "login.success";
	static LOGIN_FAILED       : string = "login.failed";
	static LOGOUT_SUCCESS     : string = "logout.success";
	static LOGOUT_FAILED      : string = "logout.failed";
	static INVALID_TOKEN      : string = "invalid.token";
	static APPLICATION_READY  : string = "app.ready";

	static MENU_BUTTON_CLICK  : string = "menu.button.click";
  static RIGHT_PANEL_OPEN   : string = "right.panel.open";
	static RIGHT_PANEL_CLOSE  : string = "right.panel.close";

  static CONNECTION_LIST_RELOAD  : string = "connection.list.reload";
  static CONNECTION_CREATE_START : string = "connection.create.start";
  static CONNECTION_EDIT_START   : string = "connection.edit.start";

  static TRADINGSYSTEM_DEVELOP_LIST_RELOAD : string = "tradingSystem.develop.list.reload";
  static TRADINGSYSTEM_DEVELOP_EDIT_START  : string = "tradingSystem.develop.edit.start";
  static TRADINGSYSTEM_TRADING_LIST_RELOAD : string = "tradingSystem.trading.list.reload";
  static TRADINGSYSTEM_ARCHIVE_LIST_RELOAD : string = "tradingSystem.archive.list.reload";
  static TRADINGSYSTEM_ARCHIVE_EDIT_START  : string = "tradingSystem.archive.edit.start";

  static DATAPRODUCT_LIST_RELOAD   : string = "dataProduct.list.reload";
  static DATAPRODUCT_CREATE_START  : string = "dataProduct.create.start";
  static DATAPRODUCT_EDIT_START    : string = "dataProduct.edit.start";
  static DATAINSTRUMENT_LIST_RELOAD: string = "dataInstrument.list.reload";

  static BROKERPRODUCT_LIST_RELOAD : string = "brokerProduct.list.reload";
  static BROKERPRODUCT_CREATE_START: string = "brokerProduct.create.start";
  static BROKERPRODUCT_EDIT_START  : string = "brokerProduct.edit.start";

  static BIASANALYSIS_LIST_RELOAD  : string = "biasAnalysis.list.reload";
  static BIASANALYSIS_CREATE_START : string = "biasAnalysis.create.start";
  static BIASANALYSIS_VIEW_START   : string = "biasAnalysis.view.start";
  static BIASANALYSIS_EDIT_START   : string = "biasAnalysis.edit.start";

  static AGENTPROFILE_LIST_RELOAD   : string = "agentProfile.list.reload";
  static AGENTPROFILE_CREATE_START  : string = "agentProfile.create.start";
  static AGENTPROFILE_EDIT_START    : string = "agentProfile.edit.start";

  static TRADINGSESSION_LIST_RELOAD : string = "tradingSession.list.reload";
  static TRADINGSESSION_CREATE_START: string = "tradingSession.create.start";
  static TRADINGSESSION_EDIT_START  : string = "tradingSession.edit.start";

  static ACCOUNT_LIST_RELOAD : string = "account.list.reload";
  static ACCOUNT_CREATE_START: string = "account.create.start";
  static ACCOUNT_EDIT_START  : string = "account.edit.start";

  static PORTFOLIO_LIST_RELOAD : string = "portfolio.list.reload";
  static PORTFOLIO_CREATE_START: string = "portfolio.create.start";
  static PORTFOLIO_EDIT_START  : string = "portfolio.edit.start";
  static PORTBUILDER_EDIT_START: string = "portBuilder.edit.start";

  static ALLOCATION_LIST_RELOAD   : string = "allocation.list.reload";
  static PLATFORMEVENT_LIST_RELOAD: string = "platformEvent.list.reload";
}

//=============================================================================

export interface EventHandler {
	(event : AppEvent) : void;
}

//=============================================================================
//===
//=== Errors
//===
//=============================================================================

export class ErrorEvent {
	code : string | null;
	error: string | null;

  constructor() {
    this.code  = null;
    this.error = null;
  }
}

//=============================================================================

export interface ErrorHandler {
	(event : ErrorEvent) : void;
}

//=============================================================================
