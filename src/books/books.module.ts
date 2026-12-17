// import { Module } from '@nestjs/common';
// import { BooksService } from './books.service.js';
// import { BooksController } from './books.controller.js';

// @Module({
//   controllers: [BooksController],
//   providers: [BooksService],
// })
// export class BooksModule {}
import { Module } from '@nestjs/common';

import { BooksController } from './books.controller.js';

import { BooksService } from './books.service.js';

import { PrismaModule } from '../prisma/prisma.module.js';


@Module({

imports: [PrismaModule],

controllers: [BooksController],

providers: [BooksService],

})

export class BooksModule {}