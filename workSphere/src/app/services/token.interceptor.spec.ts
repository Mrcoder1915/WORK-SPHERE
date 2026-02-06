import { HttpRequest, HttpHandler } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { TokenInterceptor } from './token.interceptor';
import { Auth } from './auth.service';

describe('TokenInterceptorFn', () => {
  let authMock: Partial<Auth>;
  let next: HttpHandler;

  beforeEach(() => {
    authMock = {
      getAccessToken: jasmine.createSpy().and.returnValue('mock-token'),
      refreshToken: jasmine.createSpy().and.returnValue(of({ accessToken: 'new-token' })),
    };

    next = {
      handle: jasmine.createSpy().and.returnValue(of({}))
    };
  });

  it('should attach token to request', () => {
    const req = new HttpRequest('GET', '/test');
    
    TokenInterceptor.call({ inject: () => authMock }, req, next.handle);

    expect(authMock.getAccessToken).toHaveBeenCalled();
    expect(next.handle).toHaveBeenCalledWith(
      jasmine.objectContaining({
        headers: jasmine.objectContaining({
          Authorization: 'Bearer mock-token'
        })
      })
    );
  });

  it('should call refreshToken on 401', () => {
    const req = new HttpRequest('GET', '/test');
    next.handle = jasmine.createSpy().and.returnValue(
      throwError(() => ({ status: 401 }))
    );

    TokenInterceptor.call({ inject: () => authMock }, req, next.handle).subscribe({
      error: () => {
        expect(authMock.refreshToken).toHaveBeenCalled();
      }
    });
  });
});
