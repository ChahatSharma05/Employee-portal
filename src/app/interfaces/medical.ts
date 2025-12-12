export interface medicalUsers {
    id: number,
    policyName:string,
    salary: number,
    claimedAmount: number,
    numberOfDependents: number,
    policyMaxAmount ?: number,
    balanceLeft ?: number
}