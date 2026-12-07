//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Injectable}  from "@angular/core";
import {Observable}  from "rxjs";
import {HttpService} from "./http.service";
import {
  BiasAnalysis,
} from "../layout/main-panel/work-panel/tool/bias-analysis/model";

//=============================================================================

@Injectable()
export class EventService {

  //---------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //---------------------------------------------------------------------------

  constructor(private httpService: HttpService) {}

  //---------------------------------------------------------------------------
  //---
  //--- API methods
  //---
  //---------------------------------------------------------------------------

  public getNewEventsCount = (): Observable<number> => {
    return this.httpService.get<number>('/api/event/v1/counts');
  }

  //---------------------------------------------------------------------------

  public getEvents = (): Observable<Event> => {
    return this.httpService.get<Event>('/api/event/v1/events');
  }

  //---------------------------------------------------------------------------

  public updateBiasAnalysis = (ba : BiasAnalysis): Observable<BiasAnalysis> => {
    return this.httpService.put<BiasAnalysis>('/api/collector/v1/bias-analyses/'+ba.id, ba);
  }

  //---------------------------------------------------------------------------

  public deleteBiasAnalysis = (id:number): Observable<BiasAnalysis> => {
    return this.httpService.delete<BiasAnalysis>('/api/collector/v1/bias-analyses/'+ id);
  }
}

//=============================================================================
