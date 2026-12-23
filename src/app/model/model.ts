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
//=== Inventory
//===
//=============================================================================

import {TreeNodeProvider} from "./flex-tree";
import {Field} from "@angular/forms/signals";

export class StatusResponse {
  status? : string
}

//=============================================================================

export class PlatformInfo {
  version? : string;
}

//=============================================================================

export class Currency {
  id?       : number;
  code?     : string;
  name?     : string;
}

//=============================================================================

export class Exchange {
  id?        : number;
  currencyId?:number;
  code?      : string;
  name?      : string;
  timezone?  : string;
  url?       : string;
}

//=============================================================================

export enum EngineCode {
  External = "external",
  Tiq      = "tiq"
}

//-----------------------------------------------------------------------------

export class TradingSystemSpec {
  id?               : number
  name?             : string
  dataProductId?    : number
  brokerProductId?  : number
  tradingSessionId? : number
  timeframe?        : number
  strategyType?     : string
  overnight         : boolean = false
  tags?             : string
  agentProfileId?   : number
  externalRef?      : string
  inSampleFrom?     : number
  inSampleTo?       : number
  engineCode?       : string
}

//=============================================================================

export class InvTradingSystem extends TradingSystemSpec {
  username?  : string;
  finalized  : boolean = false;
  createdAt? : string;
  updatedAt? : string;
}

//=============================================================================

export class InvTradingSystemFull extends InvTradingSystem {
	dataSymbol?     : string
  brokerSymbol?   : string
  tradingSession? : string
}

//=============================================================================

export class FinalizationResponse {
  status? : string
}

//=============================================================================

export class ReloadTradesResponse {
  tradeCount : {[file:string]:number} = {};
}

//=============================================================================
//=== Connections
//=============================================================================

export class ConnectionSpec {
  id?                 : number
  code                : string = ""
  name                : string = ""
  systemCode          : string = ""
  systemConfigParams  : string = ""
}

//=============================================================================

export class Connection extends ConnectionSpec {
  username?             : string
  systemName?           : string
  connected?            : boolean
  supportsData?         : boolean
  supportsBroker?       : boolean
  supportsMultipleData? : boolean
  supportsInventory?    : boolean
  supportsAccounting?   : boolean
  createdAt?            : string
  updatedAt?            : string
}

//=============================================================================

export class ConnectionExt extends Connection {
  dataProducts   : DataProductFull[] = []
  brokerProducts : DataProductFull[] = []
}

//=============================================================================

export class ConnectionRequest {
  systemCode?   : string
  configValues  : any
  connectValues : any
}

//=============================================================================

export enum DeleteResponse {
  Ok              = "ok",
  Connected       = "connected",
  DataProducts    = "dataProducts",
  BrokerProducts  = "brokerProducts",
  TradingSystems  = "tradingSystems",
}

//=============================================================================

export const ConnectionResultStatusError     = -1
export const ConnectionResultStatusConnecting=  1
export const ConnectionResultStatusConnected =  2

export class ConnectionResult {
  status   : number = 0
  message  : string = ""
  url      : string = ""
  params   : AdapterParam[] = []
}

//=============================================================================
//=== Data products
//=============================================================================

export class DataProductSpec {
  id?             : number
  connectionId?   : number
  exchangeId?     : number
  sessionId?      : number
  symbol?         : string
  name?           : string
  marketType?     : string
  productType?    : string
  months?         : string
  rolloverTrigger?: string
}

//=============================================================================

export class DataProduct extends DataProductSpec {
  username?  : string
  createdAt? : string
  updatedAt? : string
}

//=============================================================================

export class DataProductFull extends DataProduct {
  connectionCode? : string
  connectionName? : string
  systemCode?     : string
  exchangeCode?   : string
}

//=============================================================================
//=== Data instruments
//=============================================================================

export enum DIRStatus {
  Waiting =  0,
  Ready   =  1,
  NoMatch = -1,
  NoData  = -2
}

export class DataInstrument {
  id?              : number
  dataProductId?   : number
  dataBlockId?     : number
  symbol?          : string
  name?            : string
  expirationDate?  : string
  rolloverDate?    : string
  continuous?      : boolean
  month?           : string
  rolloverDelta?   : number
  rolloverStatus?  : number
  virtualInstrument: boolean = false
}

//=============================================================================

export enum DIEStatus {
  Ready      = 0,
  Waiting    = 1,
  Loading    = 2,
  Processing = 3,
  Sleeping   = 4,
  Empty      = 5,
  Error      = -1
}

export class DataInstrumentExt extends DataInstrument {
  status?          : number
  dataFrom?        : number
  dataTo?          : number
  progress?        : number
  global           : boolean = false
  djPriority?      : number
  djStatus?        : number
  djLoadFrom?      : number
  djLoadTo?        : number
  djCurrDay?       : number
  djTotDays?       : number
  djError?         : string

  ijFilename?      : string
  ijRecords?       : number
  ijBytes?         : number
  ijTimezone?      : string
  ijParser?        : string
  ijError?         : string
}

//=============================================================================

export class DataInstrumentFull extends DataInstrument {
  productSymbol?  : string
  systemCode?     : string
  connectionCode? : string
}

//=============================================================================

export class DataProductExt extends DataProduct {
  connection? : Connection
  exchange?   : Exchange

  public global = (): boolean => {
    if (this.connection != undefined) {
      if (this.connection.supportsMultipleData != undefined) {
        return !this.connection.supportsMultipleData
      }
    }

    return false
  };
}

//=============================================================================
//=== Broker products
//=============================================================================

export class BrokerProductSpec {
  id?               : number
  connectionId?     : number
  exchangeId?       : number
  symbol?           : string
  name?             : string
  pointValue?       : number
  costPerOperation? : number
  marginValue?      : number
  increment?        : number
  marketType        : string = ""
  productType       : string = ""
}

//=============================================================================

export class BrokerProduct extends BrokerProductSpec {
  username?  : string
  createdAt? : string
  updatedAt? : string
}

//=============================================================================

export class BrokerProductFull extends BrokerProduct {
  connectionCode? : string
  connectionName? : string
  systemCode?     : string
  exchangeCode?   : string
  currencyCode?   : string
}

//=============================================================================

export class BrokerProductExt extends BrokerProduct {
  connection?    : Connection
  exchange?      : Exchange
  tradingSystems : InvTradingSystemFull[] = []

  public global = (): boolean => {
    if (this.connection != undefined) {
      if (this.connection.supportsMultipleData != undefined) {
        return !this.connection.supportsMultipleData
      }
    }

    return false
  };
}

//=============================================================================
//=== Agent profiles
//=============================================================================

export class AgentProfileSpec {
  id?           : number
  name?         : string
  host?         : string
  port?         : number = 8443
  scanInterval  : number = 1
  scanFolder    : string = "/reports"
  fileExtension : string = ".trl"
  hostType      : string = "windows"
}

//=============================================================================

export class AgentProfile extends AgentProfileSpec {
  username?  : string
  createdAt? : string
  updatedAt? : string
}

//=============================================================================

export class AgentProfileExt extends AgentProfile {
  tradingSystems : InvTradingSystemFull[] = []
}

//=============================================================================
//=== Account
//=============================================================================

export class AccountSpec {
  id?              : number
  connectionId?    : number
  currencyId?      : number
  code?            : string
  name?            : string
  currentCapital ? : number
}

//=============================================================================

export class Account extends AccountSpec {
  username?           : string
  supportsAccounting? :boolean
  statusMessage?      : string
  createdAt?          : string
  updatedAt?          : string
}

//=============================================================================

export class AccountFull extends Account {
  connectionCode? : string
  connectionName? : string
  systemCode?     : string
  currencyCode?   : string
}

//=============================================================================

export class AccountExt extends Account {
  connection? : Connection
  currency?   : Currency
  portfolios  : PortfolioFull[] = []
}

//=============================================================================
//=== Portfolio
//=============================================================================

export class PortfolioSpec {
  id?                : number;
  accountId?         : number;
  name?              : string;
  accountPerc        : number  = 100
  maxMarginPerc      : number  = 75
  correlationPeriod  : number  = 180
  paused             : boolean = true
}

//=============================================================================

export class Portfolio extends PortfolioSpec {
  username?      : string;
  createdAt?     : string;
  updatedAt?     : string;
}

//=============================================================================

export class PortfolioFull extends Portfolio {
  accountCode?        : string
  accountName?        : string
  currencyCode?       : string
  supportsAccounting? : boolean
}

//=============================================================================

export class PortfolioExt extends Portfolio {
  account?  : Account
  currency? : Currency
}

//=============================================================================

export class TradingSystemAssignable {
  id?            : number
  name?          : string
  timeframe?     : number
  strategyType?  : string
  dataSymbol?    : string
  brokerSymbol?  : string
  portfolioName? : string
  accountCode?   : string
  accountName?   : string
}

//=============================================================================
//===
//=== Portfolio
//===
//=============================================================================

export enum TsStatus {
  Off, Waiting, Running, Idle, Broken
}

//-----------------------------------------------------------------------------

export class PorTradingSystem {
  id               : number = 0
  username?        : string
  workspaceCode?   : string
  name?            : string
  timeframe?       : number
  dataProductId?   : number
  dataSymbol?      : string
  brokerProductId? : number
  brokerSymbol?    : string
  pointValue?      : number
  costPerOperation?: number
  marginValue?     : number
  increment?       : number
  marketType?      : string
  currencyId?      : number
  currencyCode?    : string
  currencySymbol?  : string
  tradingSessionId?: number
  sessionName?     : string
  sessionConfig?   : string
  finalized?       : boolean
  trading          : boolean = false
  running          : boolean = false
  autoActivation   : boolean = false
  status?          : number
  suggestedAction? : number
  firstTrade?      : string
  lastTrade?       : string
  lastNetProfit?   : number
  lastNetAvgTrade? : number
  lastNumTrades?   : number
  inSampleFrom?    : number
  inSampleTo?      : number
  engineCode?      : string
  positionModel?   : string
  positionConfig?  : string
}

//=============================================================================

export class PorPortfolio {
  id?                    : number
  username?              : string
  name?                  : string
  accountPerc?           : number
  maxMarginPerc?         : number
  correlationPeriod?     : number
  periodType?            : string
  runPeriod?             : number
  paused?                : boolean
  accountId?             : number
  accountCode?           : string
  accountName?           : string
  accountCurrentCapital? : number
  accountActive?         : boolean
  accountCurrencyId?     : number
  accountCurrencyCode?   : string
  accountCurrencySymbol? : string
  supportsAccounting?    : boolean
  connectionId?          : number
}

//=============================================================================
//===
//=== System adapter
//===
//=============================================================================

export class AdapterParam {
  name      : string   = ""
  type      : string   = ""
  defValue  : string   = ""
  nullable  : boolean  = false
  minValue  : number   = 0
  maxValue  : number   = 0
  values    : string[] = []
  valueMap  : any      = {}

  valueStr  : string   = ""
  valueBool : boolean  = false
  valueInt  : number   = 0
}

//=============================================================================

export class Adapter {
  code?                 : string
  name?                 : string
  configParams          : AdapterParam[] = []
  connectParams         : AdapterParam[] = []
  supportsFeed?         : boolean
  supportsBroker?       : boolean
  supportsMultipleData? : boolean
  supportsInventory?    : boolean
}

//=============================================================================

class BaseMonitoring {
  time         : Date  [] = [];
  grossProfit  : number[] = [];
  netProfit    : number[] = [];
  grossDrawdown: number[] = [];
  netDrawdown  : number[] = [];
}

//-----------------------------------------------------------------------------

export class TradingSystemMonitoring extends BaseMonitoring {
  id  : number = 0;
  name: string = '';
}

//-----------------------------------------------------------------------------

export class PortfolioMonitoringResponse extends BaseMonitoring {
  tradingSystems : TradingSystemMonitoring[] = [];
}

//=============================================================================

export class TradingSystemInfo {
  id           : number = 0
  name         : string = ""
  samplingType : string = ""
  engineCode   : string = ""
}

//=============================================================================

export class TspResponseStatus {
  static OK      = "ok"
  static SKIPPED = "skipped"
  static ERROR   = "error"
}

//=============================================================================

export class TradingSystemPropertyResponse {
  status         : string = ""
  message?       : string
  tradingSystem? : PorTradingSystem
}

//=============================================================================

export class FieldOptimization {
  enabled : boolean
  curValue:number
  minValue: number
  maxValue: number
  step    : number

  //-----------------------------------------------------------------------------

  constructor(enabled : boolean, curValue:number, minValue : number, maxValue : number, step:number) {
    this.enabled = enabled
    this.curValue= curValue
    this.minValue= minValue
    this.maxValue= maxValue
    this.step    = step
  }

  //-----------------------------------------------------------------------------

  public toggle() {
    this.enabled = !this.enabled
  }

  //-----------------------------------------------------------------------------

  public setIfEnabled(max : number, step : number) {
    if (this.enabled) {
      this.maxValue = max
      this.step     = step
    }
  }

  //-----------------------------------------------------------------------------

  static fromJson(fo : FieldOptimization) : FieldOptimization {
    return new FieldOptimization(fo.enabled, fo.curValue, fo.minValue, fo.maxValue, fo.step)
  }
}

//=============================================================================
//===
//=== File upload
//===
//=============================================================================

export class DatafileUploadSpec {
  symbol?       : string
  name?         : string
  fileTimezone? : string
  parser?       : string
}

//=============================================================================

export class DatafileUploadResponse {
  duration? : number
  bytes?    : number
}

//=============================================================================

export type ParserMap = {
  [key: string]: string
}

//=============================================================================
//===
//=== Data
//===
//=============================================================================

export class DataPoint {
  time       : string = ""
  open       : number = 0
  high       : number = 0
  low        : number = 0
  close      : number = 0
  upVolume   : number = 0
  downVolume : number = 0
}

//=============================================================================

export class DataInstrumentDataResponse {
  id          : number      = 0
  symbol      : string      = ""
  from        : string      = ""
  to          : string      = ""
  timeframe   : string      = ""
  timezone    : string      = ""
  reduction   : number      = 0
  reduced     : boolean     = false
  records     : number      = 0
  dataPoints  : DataPoint[] = []
}

//=============================================================================
//===
//=== General container for FlexTree
//===
//=============================================================================

export class TreeNode {
  id       : string
  name     : string
  children : TreeNode[] = []
  data     : any

  //---------------------------------------------------------------------------

  constructor(id:string, name:string, data? : any, children?:TreeNode[]) {
    if (children == undefined) {
      children = []
    }

    this.id       = id
    this.name     = name
    this.children = children
    this.data     = data
  }

  //---------------------------------------------------------------------------

  add(node : TreeNode) {
    this.children = [ ...this.children, node]
  }
}

//=============================================================================

export class SimpleTreeNodeProvider implements TreeNodeProvider<TreeNode> {
  getChildren(node: TreeNode): TreeNode[] {
    if (node.children !== undefined) {
      return node.children;
    }

    return [];
  }

  //---------------------------------------------------------------------------

  getName(node: TreeNode): string {
    if (node.name !== undefined) {
      return node.name;
    }

    return "";
  }
}

//=============================================================================
//===
//=== TradingSession
//===
//=============================================================================

export class CoreTime {
  hour : number = 0
  min  : number = 0
}

//=============================================================================

export class Pause {
  from? : CoreTime
  to?   : CoreTime
}

//=============================================================================

export class SessionDay  {
  day?   : number
  start? : CoreTime
  end?   : CoreTime
  pauses : Pause[] = []
}

//=============================================================================

export class SickSession {
  days : SessionDay[] = [];
}

//=============================================================================

export class TradingSession {
  id?        : number
  username?  : string
  name?      : string
  session?   : SickSession
  createdAt? : string
  updatedAt? : string
}

//=============================================================================

export class Trade {
  id?                 : number
  tradingSystemId?    : number
  tradeType?          : string
  entryDate?          : Date
  entryPrice?         : number
  entryLabel?         : string
  exitDate?           : Date
  exitPrice?          : number
  exitLabel?          : string
  grossReturn         : number = 0
  maxContracts?       : number
  entryDateAtBroker?  : Date
  entryPriceAtBroker? : number
  exitDateAtBroker?   : Date
  exitPriceAtBroker?  : number
}

//=============================================================================
//===
//=== Adapter testing
//===
//=============================================================================

export class TestAdapterRequest {
  service : string = ""
  query   : string = ""
}

//=============================================================================
//===
//=== System Adapter
//===
//=============================================================================

export class RootSymbol {
  code        : string = ""
  instrument  : string = ""
  exchange    : string = ""
  pointValue  : number = 0
  increment   : number = 0
  country     : string = ""
  currency    : string = ""
}

//=============================================================================

export class AdapterAccount {
  code?                : string
  type?                : number
  currencyCode?        : string
  cashBalance?         : number
  equity?              : number
  realizedProfitLoss?  : number
  unrealizedProfitLoss?: number
  openOrderMargin?     : number
  initialMargin?       : number
  maintenanceMargin?   : number
}

//=============================================================================
//===
//=== ParamSpecs
//===
//=============================================================================

const PSTString  = "string"
const PSTList    = "list"
const PSTInt     = "int"
const PSTReal    = "real"

export class ParamSpec {
  name     : string   = ""
  type     : string   = ""
  required : boolean  = false
  minValue : number   = 0
  maxValue : number   = 0
  domain   : string[] = []
  defValue?: number|string
}

//=============================================================================
