import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-product-search',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './product-search.component.html',
  styleUrl: './product-search.component.scss'
})
export class ProductSearchComponent {

  queryData = output<string>();

  form = new FormGroup({
    descripcion: new FormControl('', Validators.required)
  });

  onSearch() {
    if (this.form.valid) {
      this.queryData.emit(this.form.value.descripcion!);
    }
  }


}
