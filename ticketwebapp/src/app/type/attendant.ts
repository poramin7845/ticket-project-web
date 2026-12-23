export interface Attendant {
    _id: string;
    employeeId: string;
    name: string;
    position: string;
    Affiliation: string;
    email: string;
    createdAt: Date;
    phoneNumber: string;
    isActive: boolean;
    workOn: string[]; // Array of ObjectId
    role: string;
}