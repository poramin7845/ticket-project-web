export interface Ticket {
    _id: string;
    problemName: string;
    detail: string;
    createdAt: Date;
    updatedAt: Date;
    dueDate?: Date;
    assignedTo:
    {
        _id: string;
        name: string;
        position: string;
    };
    status: {
        _id: string;
        statusName: string;
    };
    customerId?: string;
    priority: string;
    solution?: string;
    createdBy: string;
    updatedBy: string;

    conversations: {
        _id?: string;
        attendantId: string;
        text?: string;
        image?: string;
        createdAt: Date;
    }[];
}