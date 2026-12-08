import { Component, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LucideLoaderCircle } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { ProductFormGroup } from '../../helpers/product-form.factory';

@Component({
  imports: [ReactiveFormsModule, LucideLoaderCircle, RouterLink],
  selector: 'app-product-form',
  templateUrl: './product-form.html',
})
export class ProductForm {
  form = input.required<ProductFormGroup>();
  saving = input(false);
  title = input<string>();
  subtitle = input<string>();
}
