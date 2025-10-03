export interface SubcategoryI {
    _id: string;
    name: string;
    slug: string;
    category: string;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}

export interface SubcategoryResponseI {
    results: number;
    metadata: {
        currentPage: number;
        numberOfPages: number;
        limit: number;
        nextPage?: number;
    };
    data: SubcategoryI[];
}

export interface SingleSubcategoryResponseI {
    data: SubcategoryI;
}
