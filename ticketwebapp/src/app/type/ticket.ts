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
    customerId?: {
        _id: string;
        name: string;
    };
    priority: {
        _id: string;
        priorityName: string;
    };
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