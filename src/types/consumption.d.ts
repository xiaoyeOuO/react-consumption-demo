export interface Consumption {
    id: number;
    date: string;
    remark: string;
    amount: number;
    category: string;
}

export interface AddConsumptionFormValues {
    id: number?;
    date: string | Dayjs;
    remark: string;
    amount: number;
    category: string;
}