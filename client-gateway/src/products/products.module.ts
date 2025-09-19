import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { services } from 'src/config/services';
import { envs } from 'src/config';

@Module({
  imports: [
    ClientsModule.register([
      { name: services.PRODUCTS_SERVICE, transport: Transport.TCP,
        options: {
          port: envs.PRODUCT_SERVICE_PORT,
          host: envs.PRODUCT_SERVICE_HOST,
        }
       },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
