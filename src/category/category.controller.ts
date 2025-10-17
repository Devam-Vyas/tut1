import { Controller,Get } from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {
    constructor(private readonly categorysService: CategoryService){

    }
    @Get()
    getcategoryservice(){
        return this.categorysService.getCategories();
    }
}
