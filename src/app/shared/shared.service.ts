import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { CredentialsService } from '../auth/credentials.service';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private _baseUrl = environment.url;

  constructor(
    private httpClient: HttpClient,
    private credentialsService: CredentialsService
  ) { }

  /**
* @method
* @name addManager
* @description
* Authenticates the user.
* Request body:json {
       'email': string,
       'firstName': string,
       'lastName': string,
       'mobileNo': integer
* }
* @param context The Add manager parameters.
* @return Promise.
*/
add(url,formData) {
  return this.httpClient.post(this._baseUrl + url, formData).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}

getAllSubscriptions(param?){
  let params = new HttpParams();
    if (param) {
      for (let key of Object.keys(param)) {
        params = params.set(key, param[key])
      }
    }
    return this.httpClient.get(this._baseUrl + 'getAllPlans', { params: params }).pipe(
          map((response: any) => {
            return response;
          }),
          catchError(this.handleError)
        )
}

getDashboardDeatils(param?){
  let params = new HttpParams();
    if (param) {
      for (let key of Object.keys(param)) {
        params = params.set(key, param[key])
      }
    }
    return this.httpClient.get(this._baseUrl + 'dasboard', { params: params }).pipe(
          map((response: any) => {
            return response;
          }),
          catchError(this.handleError)
        )
}



get(id) {
  return this.httpClient.get(this._baseUrl + 'leave?id=' + id).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}

updateLeave(data,id) {
  return this.httpClient.put(this._baseUrl + `leave?id=`+id, data).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}


deleteRecord(param?) {
  let params = new HttpParams();
  if (param) {
    for (let key of Object.keys(param)) {
      params = params.set(key, param[key])
    }
  }
  return this.httpClient.delete(this._baseUrl + 'deleteLeave', { params: params }).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}

status(id, model, status) {
  let url = this._baseUrl + 'changeStatus?id=' + id + '&model=' + model + '&status=' + status;

  return this.httpClient.put(url, {}).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}


addCard(context){
  return this.httpClient.post(this._baseUrl + `add/card`, context).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}

setUserDefaultCard(context){
  return this.httpClient.put(this._baseUrl + `setPrimaryCard`, context).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}

buyPlan(context, param?) {
  let params = new HttpParams();
  if (param) {
    for (let key of Object.keys(param)) {
      params = params.set(key, param[key])
    }
  }
  return this.httpClient.post(this._baseUrl + `payment`, context, { params: params }).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}

deleteCard(param?) {
  let params = new HttpParams();
  if (param) {
    for (let key of Object.keys(param)) {
      params = params.set(key, param[key])
    }
  }
  return this.httpClient.delete(this._baseUrl + 'delete/card', { params: params }).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}

autoLogin(context) {
  return this.httpClient.post(this._baseUrl + `autoLogin`, context).pipe(
    map((response: any) => {
      this.credentialsService.setCredentials(response.data);
      return response;
    }),
    catchError(this.handleError)
  );
}

getPlanDetail(id){
  return this.httpClient.get(this._baseUrl + 'plan?id=' + id).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}

logout(){
  return this.httpClient.post(this._baseUrl + `logout`, {}).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  );
}
getPhotographerCategories(param?){
  let params = new HttpParams();
  if (param) {
    for (let key of Object.keys(param)) {
      params = params.set(key, param[key])
    }
  }
  return this.httpClient.get(this._baseUrl + 'getPhotographerCategory', { params: params }).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}
ChangePhotographerCategorystatus(context) {
  return this.httpClient.put(this._baseUrl + 'verifycategory',context).pipe(
    map((response: any) => {
      return response;
    }),
    catchError(this.handleError)
  )
}

getParams(parameters) {
  let params = new HttpParams();
  Object.keys(parameters).map((key) => {
    params = params.set(key, parameters[key]);
  })
  return params;
}

handleError(error: HttpErrorResponse) {
  // console.log(error);
  if (error.error.code == 401) {
    return throwError(error.error.message);
  } else if (error.error.code == 404) {
    return throwError(error.error.message);
  }else if (error.error.code == 400) {
  return throwError(error.error.message);
}
  else if (error.error.code == 302) {
    return throwError(error.error.message);
  }
  return throwError(
    'Something bad happened; please try again later.');
}
}
