import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Error Interceptor called');
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = '';
      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Client-side error: ${error.error.message}`;
      } else {
        // Server-side error
        //errorMessage = `Server-side error: ${error.status} ${error.message}`;
        if ([401, 403].includes(error.status)) {
          errorMessage = 'Unauthorized or Forbidden request';
          // Optionally, you can add logic to redirect to login page or refresh token
        } else if (error.status === 404) {
          errorMessage = 'Error 404 Controlado: Resource not found';
        } else if (error.status === 400) {
          errorMessage = 'Bad request';
        } else if (error.status === 422) {
          errorMessage = 'Unprocessable Entity';
        } else if (error.status === 406) { // errores funcionales.
          errorMessage = 'Bad request';
        } else if (error.status === 500) {
          errorMessage = 'Internal server error';
        } else {
          errorMessage = `Unexpected error: ${error.status} ${error.message}`;
        }
      }
      return throwError(() => errorMessage);
    })
  );
};
