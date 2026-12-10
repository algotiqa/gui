//=============================================================================
//===
//=== Copyright (C) 2026-present Andrea Carboni
//===
//=== This source code is licensed under the Elastic License 2.0 (ELv2) available at:
//=== https://github.com/algotiqa/gui/blob/main/LICENSE.md
//=== By using this file, you agree to the terms and conditions of that license.
//=============================================================================

import {Injectable}  from "@angular/core";
import {HttpParams} from "@angular/common/http";
import {defer, Observable, repeat, retry, throwError} from "rxjs";
import {webSocket} from "rxjs/webSocket";
import {HttpService} from "./http.service";
import {SessionService} from "./session.service";
import {PlatformEvent, PlatformEventCount} from "../model/platform-event";
import {ListResponse} from "../model/flex-table";

//=============================================================================

@Injectable()
export class PlatformEventService {

  //---------------------------------------------------------------------------
  //---
  //--- Constructor
  //---
  //---------------------------------------------------------------------------

  constructor(private httpService   : HttpService,
              private sessionService: SessionService) {}

  //---------------------------------------------------------------------------
  //---
  //--- API methods
  //---
  //---------------------------------------------------------------------------

  public getNewEventsCountStream = (): Observable<PlatformEventCount> => {
    return defer(() => {
      const token = this.sessionService.accessToken;

      if (!token) {
        return throwError(() => new Error("User is not authenticated"));
      }

      const scheme = window.location.protocol === "https:" ? "wss" : "ws";
      const url    = scheme + "://" + window.location.host + "/api/event/v1/counts";

      return webSocket<PlatformEventCount>({
        url,
        protocol    : ["access_token", token],
        deserializer: (message: MessageEvent) => JSON.parse(message.data) as PlatformEventCount
      })
    }).pipe(
      retry ({delay: 5000}),
      repeat({delay: 5000})
    );
  }

  //---------------------------------------------------------------------------

  public getEvents = (): Observable<ListResponse<PlatformEvent>> => {
    return this.httpService.get<ListResponse<PlatformEvent>>('/api/event/v1/events');
  }

  //---------------------------------------------------------------------------

  public setEventsAsViewed = (ids : number[]): Observable<void> => {
    let params = new HttpParams({
      fromObject: {
        id: ids
      }
    })

    return this.httpService.put<void>('/api/event/v1/events', {}, { params: params });
  }

  //---------------------------------------------------------------------------

  public deleteEvents = (ids : number[]): Observable<void> => {
    let params = new HttpParams({
      fromObject: {
        id: ids
      }
    })

    return this.httpService.delete<void>('/api/event/v1/events', { params: params });
  }
}

//=============================================================================
