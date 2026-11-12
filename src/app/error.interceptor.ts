import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { SnackbarService } from './shared/service/snackbar.service';
import { IapiError } from 'src/module/error';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private _snackbar:SnackbarService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request)
              .pipe(
                catchError((err: HttpErrorResponse) => {
                  this._snackbar.opensnackbar(this.getErrorMsg(err))
                  return throwError(() => err);
                })
              )
  }

  private getErrorMsg(error:HttpErrorResponse){
    const apiError =error.error as Partial<IapiError> | null

    if(typeof apiError?.message === 'string' && apiError.message.length>0) {
      return apiError.message
    }

    if(typeof error.error === 'string' && error.error.length >0) {
      return error.error
    }

    if(error.status === 0) {
      return "Unable to connect the server, Please Try Later"
    }

    return error.statusText || 'Unknown Error Occured'
  }
}
