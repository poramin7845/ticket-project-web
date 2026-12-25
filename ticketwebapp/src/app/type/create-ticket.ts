export interface CreateTicket {
    problemName: string;
    detail: string;
    // createdAt?: string;
    // updatedAt?: string;
    dueDate?: Date;
    assignedTo: string;
    status: string;
    customerId?: string;
    priority: string;
    solution?: string;
    createdBy: string;
    updatedBy: string;
    // conversations?: {
    //     attendantId: string;
    //     text?: string;
    //     image?: string;
    //     createdAt?: Date;
    // }[];

}