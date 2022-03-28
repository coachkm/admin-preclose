import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { CredentialsService } from './credentials.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _baseUrl = environment.url;

  constructor(
    private credentialsService: CredentialsService,
    private httpClient: HttpClient) {

  }

  /**
* @method
* @name login
* @description
* Authenticates the user.
* Request body:json {
       'email': string,
       'password': string
* }
* @param context The login parameters.
* @return Promise.
*/
  login(context) {
    return this.httpClient.post(this._baseUrl + `admin/signin`, context).pipe(
      map((response: any) => {
        this.credentialsService.setCredentials(response.data);
        return response;
      }),
      catchError(this.handleError)
    );
  }


  logout() {
    return this.httpClient.post(this._baseUrl + 'logout', {}).pipe(
      map((response: any) => {
        return response;
      }),
      catchError(this.handleError)
    )
  }

  changePass(params) {
    let param = this.getParams(params);
    return this.httpClient.put(this._baseUrl + 'change/password', param).pipe(
      map((response: any) => {
        return response;
      }),
      catchError(this.handleError)
    )
  }

  sendEmail(formData): Observable<any> {
    return this.httpClient.post(this._baseUrl + `forgotpassword`, formData).pipe(
      map((response: any) => {
        return response;
      }),
      catchError(this.handleError)
    )
  }

  resetPassword(formData): Observable<any> {
    return this.httpClient.put(this._baseUrl + `reset/password`, formData).pipe(
      map((response: any) => {
        return response;
      }),
      catchError(this.handleError)
    )
  }

 

  getEmailContent(param?) {
    // emailcontent?type=Forgot password
    let params = new HttpParams();
    if (param) {
      for (let key of Object.keys(param)) {
        params = params.set(key, param[key])
      }
    }
    return this.httpClient.get(this._baseUrl + 'emailcontent', { params: params }).pipe(
      map((response: any) => {
        return response;
      }),
      catchError(this.handleError)
    )
  }

  updateEmailContent(formData) {
    return this.httpClient.put(this._baseUrl + `emailcontent`, formData).pipe(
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
    console.log(error);
    if (error.error.code == 401) {
      return throwError('Session Expired. Please login.');
    } else if (error.error.code == 404) {  
      return throwError(error.error.message);
    }
    else if (error.error.code == 400) {
      return throwError(error.error.message);
    }
    return throwError(
      'Something bad happened; please try again later.');
  }
}
