import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { services } from 'src/config/services';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {

  constructor(
    @Inject(services.PRODUCTS_SERVICE) private readonly productsService: ClientProxy,
  ) {
  }

  create(createProductDto: CreateProductDto) {
    return this.productsService.send({ cmd: "create_product" }, createProductDto )
      .pipe(
        catchError(err => {
          throw new RpcException(err.message);
        })
      );
  }

  findAll(paginationDto: PaginationDto) {
    return this.productsService.send({ cmd: "find_all" },  paginationDto ).pipe(
      catchError(err => {
        throw new RpcException(err.message);
      })
    );
  }

  async findOne(id: string) {
    try {
      return this.productsService.send({ cmd: "find_one" }, { id }).pipe(
        catchError(err => {
          throw new RpcException(err.message);
        })
      )

    } catch (error) {
      throw new RpcException(error.message);
    }
  }

  patch(id: string, updateProductDto: UpdateProductDto) {
    return this.productsService.send({ cmd: "update_product" }, { id, ...updateProductDto }).pipe(
      catchError(err => {
        throw new RpcException(err.message);
      })
    );
  }

  remove(id: string) {
    return this.productsService.send({ cmd: "delete_product" }, { id }).pipe(
      catchError(err => {
        throw new RpcException(err.message);
      })
    );
  }

}
