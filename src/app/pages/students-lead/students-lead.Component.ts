import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StudentsLeadService } from '../../../services/students-lead.service';
import { StudentsLead } from '../../../models/students-lead.model';
import { PlanType } from '../../../enums/plan-type.enum';
import { ProfessionType } from '../../../enums/profession-type.enum';

@Component({
  selector: 'app-students-lead',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './students-lead.html',
  styleUrls: ['./students-lead.css']
})
export class StudentsLeadComponent implements OnInit {

  leads: StudentsLead[] = [];
  leadForm!: FormGroup;

  showForm = false;
  editMode = false;
  viewMode = false;
  selectedId: number | null = null;

  professionTypes = [
    { id: ProfessionType.None, name: 'None' },
    { id: ProfessionType.Student, name: 'Student' },
    { id: ProfessionType.Developer, name: 'Developer' },
    { id: ProfessionType.Designer, name: 'Designer' },
    { id: ProfessionType.Tester, name: 'Tester' },
    { id: ProfessionType.Manager, name: 'Manager' },
    { id: ProfessionType.Other, name: 'Other' }
  ];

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
    private service: StudentsLeadService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  initForm() {
    this.leadForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phoneNumber: [''],
      email: ['', Validators.email],
      collegeName: [''],
      professionId: [ProfessionType.None, Validators.required],
      chossedPlan: [PlanType.None, Validators.required]
    });
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (data) => this.leads = data,
      error: (err) => console.error('Load Error:', err)
    });
  }

  openForm(mode: 'add' | 'edit' | 'view', lead?: StudentsLead) {

    this.showForm = true;
    this.editMode = false;
    this.viewMode = false;
    this.leadForm.enable();

    this.leadForm.reset({
      firstName: '',
      lastName: '',
      phoneNumber: '',
      email: '',
      collegeName: '',
      professionId: ProfessionType.None,
      chossedPlan: PlanType.None
    });

    if (mode === 'add') {
      this.selectedId = null;
    }

    if (mode === 'edit' && lead) {
      this.editMode = true;
      this.selectedId = lead.id!;
      this.leadForm.patchValue({
        ...lead,
        professionId: Number(lead.professionId),
        chossedPlan: Number(lead.chossedPlan)
      });
    }

    if (mode === 'view' && lead) {
      this.viewMode = true;
      this.selectedId = lead.id!;
      this.leadForm.patchValue(lead);
      this.leadForm.disable();
    }
  }

  closeForm() {
    this.showForm = false;
    this.leadForm.reset();
    this.leadForm.enable();
  }

  save() {

    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }

    const formData: StudentsLead = {
      id: this.selectedId ?? 0,
      firstName: this.leadForm.value.firstName?.trim(),
      lastName: this.leadForm.value.lastName?.trim(),
      phoneNumber: this.leadForm.value.phoneNumber || '',
      email: this.leadForm.value.email || '',
      collegeName: this.leadForm.value.collegeName || '',
      professionId: Number(this.leadForm.value.professionId),
      chossedPlan: Number(this.leadForm.value.chossedPlan)
    };

    console.log('Sending:', formData);

    if (this.editMode && this.selectedId) {
      this.service.update(this.selectedId, formData).subscribe({
        next: () => {
          this.loadData();
          this.closeForm();
        },
        error: (err) => {
          console.error('Update Error:', err.error?.errors);
        }
      });
    } else {
      this.service.create(formData).subscribe({
        next: () => {
          this.loadData();
          this.closeForm();
        },
        error: (err) => {
          console.error('Create Error:', err.error?.errors);
        }
      });
    }
  }

  delete(id: number) {
    if (confirm('Are you sure to delete?')) {
      this.service.delete(id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error('Delete Error:', err)
      });
    }
  }

  getProfessionName(value: number): string {
    return this.professionTypes.find(p => p.id === Number(value))?.name || '';
  }

  getPlanName(value: number): string {
    return this.planTypes.find(p => p.id === Number(value))?.name || '';
  }
}
