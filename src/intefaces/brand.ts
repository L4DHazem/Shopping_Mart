export interface BrandI {
    _id: string;
    name: string;
    slug: string;
    image: string;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}

export interface BrandResponseI {
    results: number;
    metadata: {
        currentPage: number;
        numberOfPages: number;
        limit: number;
        nextPage?: number;
    };
    data: BrandI[];
}

export interface SingleBrandResponseI {
    data: BrandI;
}
