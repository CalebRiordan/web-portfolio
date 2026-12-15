import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '@app/services/auth.service';
import { NavbarComponent } from '@app/layouts/navbar/navbar.component';
import { SnackbarService, SnackbarType } from '@app/services/snackbar.service';

@Component({
  selector: 'app-login-page',
  imports: [CommonModule, NavbarComponent, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
})
export class LoginPageComponent implements OnInit {
  formProcessing = false;
  sessionChecking = true;
  loginForm!: FormGroup;
  loginFailed = false;
  loginError = '';

  constructor(
    private fb: FormBuilder,
    private sbService: SnackbarService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.setupForm();
    this.auth.checkAuthStatus().subscribe({
      next: (isLoggedIn) => {
        this.sessionChecking = false;
        if (isLoggedIn) {
          void this.router.navigate(['/admin/dashboard']);
        }
      },
      error: () => {
        this.sessionChecking = false;
        this.sbService.snackbar(
          'Unable to verify your session. Please try again.',
          3000,
          SnackbarType.ERROR
        );
      },
    });
  }

  setupForm() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  get fc() {
    return this.loginForm.controls;
  }

  clearLoginError(): void {
    this.loginFailed = false;
    this.loginError = '';
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.formProcessing = true;
    this.loginFailed = false;
    this.loginError = '';

    this.auth
      .login({
        username: this.fc['username'].value,
        password: this.fc['password'].value,
      })
      .subscribe({
        next: () => {
          console.log("NEXT");
          this.formProcessing = false;
          this.sbService.snackbar('Login successful');
          void this.router.navigate(['/admin/dashboard']);
        },
        error: (error: HttpErrorResponse) => {
          console.log("ERROR");
          this.formProcessing = false;
          if (error.status === 401) {
            this.loginFailed = true;
            this.fc['password'].reset();
          } else {
            this.loginError = 'Unable to log in. Please try again later.';
          }
        },
      });
  }
}
