import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Telegramservice {
  private BOT_TOKEN = '8368721382:AAF8vPgPf9Yl7t3It8Jn1eYEYMyHD6S-7rI';
  private ChatId = '-4901060136';
  private url = `https://api.telegram.org/bot${this.BOT_TOKEN}/`;

  constructor(private http: HttpClient){}

  sendRecipt(recipt: string) {
    const body = {
      chat_id: this.ChatId,
      text: recipt
    };

    return this.http.post(this.url+'sendMessage', body);
  }
}
