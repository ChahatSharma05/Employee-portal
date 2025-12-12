import { Component, inject, OnInit } from '@angular/core';
import { MultiLangService } from '../multi-lang.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-settings',
  imports: [TranslateModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent{
lang = ""

public multiLangService = inject(MultiLangService)

toggleLanguage(language:string):void{
  if(this.multiLangService.languageSignal()!== language){
    this.multiLangService.updateLanguage(language)
  }
}

getLanguage(language:string) : string{
switch(language){
 
      case 'en':return 'English';
       case 'es':return 'Spainish';
        case 'fr':return 'French';
        default: return'English'
   
}
}
}

