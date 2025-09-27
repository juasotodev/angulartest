export interface IProduct {
  id: number;
  title: string;
  price: number;
  stockPeru: number;
  description: string;
}

export interface IProductView {
  idProduct: number;
  titleProduct: string;
  priceProduct: number;
  stockProduct: number;
  descriptionProduct: string;
}

export interface IProductResponse {
  products: IProduct[];
}

export class Product {
  constructor(
    public idProduct: number,
    public titleProduct: string,
    public priceProduct: number,
    public stockProduct: number,
    public descriptionProduct: string
  ) {}
}
