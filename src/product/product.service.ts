import { Injectable } from '@nestjs/common';
import { get } from 'http';

@Injectable()
export class ProductService {
    private products=[{id:1,name:"mobile",price: 20000},
        {id:2,name:"tablet",price: 40000},
        {id:3,name:"laptop",price: 60000},
    ];

    getAllProduct(){
        return this.products;
    }
    getProductById(id:number){
         return this.products.find((product)=>
         product.id===id);
    }
}



