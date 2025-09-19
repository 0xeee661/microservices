import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaClient } from 'generated/prisma';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class ProductsService extends PrismaClient implements OnModuleInit {
  
  private readonly logger = new Logger('ProductsService');
  async onModuleInit() {
    await this.$connect();
    this.logger.log('Prisma connected');
  }

  create(createProductDto: CreateProductDto) {
    return this.product.create({
      data: createProductDto,
    });
  }

 async findAll(paginationDto: PaginationDto) {
    const {page, limit} = paginationDto
    const totalPages = await this.product.count({where: {available: true}})
    const lastPage = Math.ceil(totalPages / limit)

    return {
      data: await this.product.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: {
          available: true
        }
      }
    ),
      meta: {
        totalPages,
        page: lastPage
      }
    };
  }

  async findOne(id: number) {
    const product = await this.product.findFirst({
      where: {
        id
      }
    })

    if (!product)
      throw new RpcException(`Product with id ${id} not found`);
    
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
  const {id: __, ...data} = updateProductDto

    return this.product.update({
      where: {
        id
      },
      data: data
    })
  }

  async remove(id: number) {

    const product = await this.product.findFirst({
      where: {
        id
      }
    })

    if (!product)
      throw new RpcException(`Product with id ${id} not found`);

    return this.product.update({
      where: {
        id
      },
      data: {
        available: false
      }
    })
  }
}
