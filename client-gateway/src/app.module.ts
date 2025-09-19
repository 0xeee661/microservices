import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { envs } from './config';

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {
  
}
