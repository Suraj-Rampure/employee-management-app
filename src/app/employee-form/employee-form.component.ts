import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../employee.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {

  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: ''
  }

  isEditMode: boolean = false;

  errorMessage: string = "";

  constructor(
    private employeeService: EmployeeService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {



    this.route.paramMap.subscribe((result) => {

      const id = result.get('id');
      if (id) {
        // Edit mode
        this.isEditMode = true;

        this.employeeService.getEmployeeById(Number(id)).subscribe({
          next: (result) => this.employee = result,

          error: (err) => console.error("Error fetching employee", err)

        })
      }
    });
  }


  onSubmit(): void {

    if (this.isEditMode) {

      //edit mode
      this.employeeService.editEmployee(this.employee)
        .subscribe({
          next: () => {
            this.router.navigate(['/']);
          },

          error: (err) => {
            console.error(err);
            this.errorMessage = `Error Occurred during Edit ${err.status}`;
          }
        });

    }

    else {

      //create mode
      this.employeeService.createEmployee(this.employee)
        .subscribe({
          next: () => {
            this.router.navigate(['/']);
          },

          error: (err) => {
            console.error(err);
            this.errorMessage = `Error Occurred during Create ${err.status}`;
          }
        });

    }
  }
}

