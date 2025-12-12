import { Component,inject,signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MultiLangService } from '../../multi-lang.service';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,TranslateModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
isMenuOpen = signal(false)
openMenu(){
  this.isMenuOpen.update(value => !value)
}

closeMenu(){
  this.isMenuOpen.set(false)
}

multiLangService = inject(MultiLangService)



}
