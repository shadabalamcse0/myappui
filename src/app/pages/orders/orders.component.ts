import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { OrdersService } from '../../../services/orders.service';
import { Orders } from '../../../models/orders.model';
import { PlanType } from '../../../enums/plan-type.enum';
import { StudentsLeadService } from '../../../services/students-lead.service';
import { StudentsLead } from '../../../models/students-lead.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class OrdersComponent implements OnInit {

  orders: Orders[] = [];
  studentLeads: StudentsLead[] = [];

  orderForm!: FormGroup;

  showForm = false;
  editMode = false;
  viewMode = false;   // ✅ ADDED
  selectedId: number | null = null;

  planTypes = [
    { id: PlanType.None, name: 'None' },
    { id: PlanType.Basic, name: 'Basic' },
    { id: PlanType.Standard, name: 'Standard' },
    { id: PlanType.Premium, name: 'Premium' },
    { id: PlanType.Internship, name: 'Internship' },
    { id: PlanType.Placement, name: 'Placement' }
  ];

  constructor(
    private fb: FormBuilder,
    private service: OrdersService,
    private studentService: StudentsLeadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadData();
    this.loadStudentLeads();
  }

  initForm() {
    this.orderForm = this.fb.group({
      studentLeadId: ['', Validators.required],
      paymentStatus: ['', Validators.required],
      transactionId: ['', Validators.required],
      choosedPlan: [PlanType.None, Validators.required]
    });
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (data) => this.orders = data,
      error: (err) => console.error(err)
    });
  }

  loadStudentLeads() {
    this.studentService.getAll()
      .subscribe(data => this.studentLeads = data);
  }

  // ✅ FIXED FUNCTION SIGNATURE
  openForm(mode: 'add' | 'edit' | 'view', order?: Orders) {

    this.showForm = true;
    this.editMode = false;
    this.viewMode = false;
    this.orderForm.enable();

    this.orderForm.reset({
      studentLeadId: '',
      paymentStatus: '',
      transactionId: '',
      choosedPlan: PlanType.None
    });

    if (mode === 'add') {
      this.selectedId = null;
    }

    if (mode === 'edit' && order) {
      this.editMode = true;
      this.selectedId = order.id!;

      this.orderForm.patchValue({
        studentLeadId: order.studentLeadId,
        paymentStatus: order.paymentStatus,
        transactionId: order.transactionId,
        choosedPlan: Number(order.choosedPlan)
      });
    }

    if (mode === 'view' && order) {
      this.viewMode = true;
      this.selectedId = order.id!;

      this.orderForm.patchValue({
        studentLeadId: order.studentLeadId,
        paymentStatus: order.paymentStatus,
        transactionId: order.transactionId,
        choosedPlan: Number(order.choosedPlan)
      });

      this.orderForm.disable();   // read-only
    }
  }

  closeForm() {
    this.showForm = false;
    this.orderForm.reset();
    this.orderForm.enable();
  }

  save() {

    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    const formData: Orders = {
      id: this.selectedId ?? 0,
      studentLeadId: Number(this.orderForm.value.studentLeadId),
      paymentStatus: this.orderForm.value.paymentStatus?.trim(),
      transactionId: this.orderForm.value.transactionId?.trim(),
      choosedPlan: Number(this.orderForm.value.choosedPlan)
    };

    if (this.editMode && this.selectedId) {
      this.service.update(this.selectedId, formData)
        .subscribe(() => {
          this.loadData();
          this.closeForm();
        });
    } else {
      this.service.create(formData)
        .subscribe(() => {
          this.loadData();
          this.closeForm();
        });
    }
  }

  delete(id: number) {
    if (confirm('Are you sure to delete?')) {
      this.service.delete(id)
        .subscribe(() => this.loadData());
    }
  }

  getPlanName(value: number): string {
    return this.planTypes.find(p => p.id === Number(value))?.name || '';
  }

  getStudentName(id: number): string {
    const student = this.studentLeads.find(s => s.id === id);
    return student?.firstName && student?.lastName
      ? `${student.firstName} ${student.lastName}`
      : '';
  }

}
