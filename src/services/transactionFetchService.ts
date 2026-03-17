import type { Transaction } from "../models/transactions.model";


export async function getTransactions(url: string): Promise<Transaction[]> {
    const response = await fetch(url);

    if(!response.ok){
        throw Error("Error fetching transaction data")
    }

    return response.json();
}   