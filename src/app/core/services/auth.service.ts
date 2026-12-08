import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IRegisterRequest, IRegisterResponse } from '../models/auth.model';

@Service()
export class AuthService {
  http = inject(HttpClient);
  baseUrl = environment.databaseUrl;

  signup(payload: IRegisterRequest) {
    return this.http.post<IRegisterResponse>(`${this.baseUrl}/auth/register`, payload);
  }
}
