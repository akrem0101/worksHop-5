import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    credentials = {
        username: '',
        password: ''
    };

    errorMessage = '';
    isRegistering = false;

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    onSubmit(): void {
        if (this.isRegistering) {
            this.register();
        } else {
            this.login();
        }
    }

    login(): void {
        this.authService.login(this.credentials).subscribe({
            next: (res) => {
                this.authService.saveToken(res.token);
                this.router.navigate(['/']);
            },
            error: (err) => {
                this.errorMessage = 'Invalid credentials. Please try again.';
                console.error('Login error:', err);
            }
        });
    }

    register(): void {
        this.authService.register(this.credentials).subscribe({
            next: () => {
                this.errorMessage = '';
                this.isRegistering = false;
                alert('Registration successful! Please login.');
            },
            error: (err) => {
                this.errorMessage = 'Registration failed. Username may already exist.';
                console.error('Registration error:', err);
            }
        });
    }

    toggleMode(): void {
        this.isRegistering = !this.isRegistering;
        this.errorMessage = '';
    }
}
