import { PlanType } from "../enums/plan-type.enum";

export interface Orders {
  id?: number;
  studentLeadId: number;
  //studentName:string;
  paymentStatus: string;
  transactionId: string;
  choosedPlan: PlanType;   // enum as number
}
