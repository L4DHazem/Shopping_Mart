import { productsI } from "./product";

export interface WishlistItemI {
    _id: string;
    product: productsI;
    user: string;
    createdAt: string;
    updatedAt: string;
}

export interface WishlistResponseI {
    status: string;
    results: number;
    data: WishlistItemI[];
}
