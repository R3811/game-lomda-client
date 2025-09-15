export interface Package {
  packageId: number;
  parentId: number | null;
  packageName: string;
  packageDescription: string ;
  price: number ;
  numberOfPlayers: number; 
  validityPeriod: number;
}
