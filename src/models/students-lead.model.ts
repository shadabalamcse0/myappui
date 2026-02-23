import { PlanType } from "../enums/plan-type.enum";
import { ProfessionType } from "../enums/profession-type.enum";

export interface StudentsLead {
  id?: number;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  email?: string;
  collegeName?: string;
  professionId: ProfessionType;
  chossedPlan: PlanType;
}