import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Prompt } from '../models/prompt.model';


@Injectable({ providedIn: 'root' })
export class PromptService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/prompts/';

  getPrompts(): Observable<Prompt[]> {
    return this.http.get<Prompt[]>(this.baseUrl);
  }

  getPrompt(id: number): Observable<Prompt> {
    return this.http.get<Prompt>(`${this.baseUrl}${id}/`);
  }

  addPrompt(payload: Pick<Prompt, 'title' | 'content' | 'complexity'>): Observable<Prompt> {
    return this.http.post<Prompt>(this.baseUrl, payload);
  }
}
