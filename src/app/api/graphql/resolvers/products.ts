import db from "@/services/prisma";
import { Prisma, ProductCategory } from "../../../../../generated/prisma";

export async function addProduct(_:any, args:{
    title: string,
    description: string,
    category: ProductCategory,
    price: number,
    stock: number,
    imageUrl: string

}){
    try{
        const createdProduct = await db.product.create({
            data: args
        })
        return createdProduct;
    }catch(error){
        console.error(error)
        throw new Error("Failed to create product");
    }
}

export async function getProducts(_:any, args:{
    category: ProductCategory,
    search: string,
}){
    try{
        const {category, search} = args;
        if(!search && !category){
            const products = await db.product.findMany();
            return products;
        }
        const whereClause: Prisma.ProductWhereInput = {};
        if(category){
            whereClause.category = category;
        }
        if(search){
            whereClause.title = {contains: search, mode: "insensitive"};
        }

        const products = await db.product.findMany({where: whereClause});
        return products;
    }catch(error){
        console.error(error);
        throw new Error("Failed to get products");
    }
}

export async function getProductById(_:any, args:{
    id: string
}){
    try{
        const {id} = args;
        const product = await db.product.findUnique({
            where:{
                id
            },
            include:{
                sales: {
                    orderBy: {
                        createdAt: "desc"
                    }
                }
            }
        })
        return product;
    }catch(err){
        console.error(err);
        throw new Error("Failed to get product by id");
    }
}

// export async function updateProduct(_:any, args:{
//     id: string,
//     title: string,
//     description: string,
//     category: ProductCategory,
//     price: number,
//     stock: number,
//     imageUrl: string
// }){
//     try{

//     }
// }

export async function createSale(_: any, args: { id: string; quantity: number }) {
    try {
      const { id, quantity } = args;
  
      const product = await db.product.findUnique({ where: { id } });
      if (!product || product.stock < quantity) {
        throw new Error("Product not found or insufficient stock");
      }

      const now = new Date();
      const startOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0));
      const endOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));

      const existing = await db.sale.findFirst({
        where: {
          productId: id,
          createdAt: {
            gte: startOfDay,
            lt: endOfDay,
          },
        },
      });
  
      let sale;
      if (existing) {
        sale = await db.sale.update({
          where: { id: existing.id },
          data: { quantity: { increment: quantity } },
        });
      } else {
        sale = await db.sale.create({
          data: {
            productId: id,
            quantity,
          },
        });
      }
  
      await db.product.update({
        where: { id },
        data: { stock: { decrement: quantity } },
      });
  
      return sale;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to create/update sale");
    }
  }