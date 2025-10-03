import { productsI } from "./product"

export interface CartResponse {
    status: string
    message?:string
    numOfCartItems: number
    cartId: string
    data: Data
}

export interface Data {
    _id: string
    cartOwner: string
    products: item[]
    createdAt: string
    updatedAt: string
    __v: number
    totalCartPrice: number
}

export interface Product {
    count: number
    _id: string
    product: productsI
    price: number
}

