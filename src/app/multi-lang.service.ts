import { effect, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class MultiLangService {

languageSignal = signal<string>(
  JSON.parse(window.localStorage.getItem('languageSignal') ?? '"en"')
)


updateLanguage(language:string) : void{
  this.languageSignal.update(()=>{
    switch(language){
      case 'en':return 'en';
       case 'es':return 'es';
        case 'fr':return 'fr';
        default: return'en'
    }
  })
}

 private translateService = inject(TranslateService)

constructor(){
  effect(()=>{
    window.localStorage.setItem('languageSignal',JSON.stringify(this.languageSignal()))
    this.translateService.use(this.languageSignal())
    console.log(this.languageSignal())
  })
}

// constructor(){queueMicrotask(() => {
//       effect(() => {
//         const lang = this.languageSignal();
//         localStorage.setItem('languageSignal', JSON.stringify(lang));
//         this.translateService.use(lang);
//         console.log('Language switched to:', lang);
//       });
//     });
//   }

//   updateLanguage(language: string): void {
//     this.languageSignal.set(language);
//   }
}
