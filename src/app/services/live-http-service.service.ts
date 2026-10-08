import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {firstValueFrom, Observable, map} from "rxjs";
import {Competition} from "../models/competition";
import {CompetitionInfo} from "../models/competition-info";
import {ClassesObj, Runner} from "../models/classes";
import {ResultsObj} from "../models/results";

@Injectable({
  providedIn: 'root'
})
export class LiveHttpServiceService {

  private httpOptions = {
    headers: new HttpHeaders({
      'Referer':' https://example.com/',
      'Access-Control-Allow-Origin':'*',

    })
  };

  API_URL :string = "https://liveresultat.orientering.se/api.php";
  API_WEBATHL:string = "https://wapublicapi.webathletics.se/sfif/statistics/"; //629197
  constructor(private http:HttpClient) {

  }

repairJson(json: string): string {
    let result = '';
    let inString = false;

    for (let i = 0; i < json.length; i++) {
      const c = json[i];

      if (c === '"') {
        if (!inString) {
          inString = true;
          result += c;
        } else {
          const next = json.slice(i + 1).trimStart()[0];

          if (
            next === ',' ||
            next === '}' ||
            next === ']' ||
            next === ':' ||
            next === undefined
          ) {
            inString = false;
            result += c;
          } else {
            result += '\\"';
          }
        }
      } else {
        result += c;
      }
    }

    return result;
  }

/*    getCompetitions(): Observable<Object> {
      return this.http.get(
        this.API_URL + '?method=getcompetitions',
          { responseType: 'text' }
        ).pipe(
          map(text => {
            console.log('text ' + text);
            const fixedText = text.replace("\"Кракра Пернишки\"","Кракра");
            return JSON.parse(fixedText);
          })
      );
  }
  getCompetitions():Observable<Object>{

    var r = this.http.get<Object>(this.API_URL+'?method=getcompetitions');
    return r;
  } */

 getCompetitions(): Observable<Object> {
  console.log('aaa');
  return this.http.get(
    this.API_URL + '?method=getcompetitions',
      { responseType: 'text' }
    ).pipe(
      map(text => {
        console.log('text ' + text);
        const fixedText = this.repairJson(text)
        return JSON.parse(fixedText);
      })
  );
}

  getCompetitionInfo(id:number):Observable<CompetitionInfo>{
     return this.http.get<CompetitionInfo>(this.API_URL+'?method=getcompetitioninfo&comp='+id);
  }

  getClasses(id:number):Observable<ClassesObj>{
    return this.http.get<ClassesObj>(this.API_URL+'?method=getclasses&comp='+id+'&last_hash=aa')
  }

  getClassResults(id:number,clas:string):Observable<ResultsObj>{
    return this.http.get<ResultsObj>(this.API_URL+'?comp='+id+'&method=getclassresults&unformattedTimes=true&class='+clas);
  }

  getStatistics(wid:string):Observable<Runner>{
    return this.http.get<Runner>(this.API_WEBATHL+wid,this.httpOptions);

  }

}
