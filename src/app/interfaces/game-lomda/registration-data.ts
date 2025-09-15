export interface RegistrationBase {
  FirstName: string;
  LastName: string;
  Email: string;
  ReceiveEmails: boolean;
  Phone: string;
}

export interface RegistrationFull extends RegistrationBase {
  SubscriptionPrefix: string;
  PackageId?:number;
}

export interface RegistrationFullFull extends RegistrationFull {
  ManagerPassword: string;
}