export interface CategoryI {
    _id: string;
    name: string;
    slug: string;
    image: string;
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}

export interface CategoryResponseI {
    results: number;
    metadata: {
        currentPage: number;
        numberOfPages: number;
        limit: number;
        nextPage?: number;
    };
    data: CategoryI[];
}

export interface SingleCategoryResponseI {
    data: CategoryI;
}
