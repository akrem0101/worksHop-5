import { Routes } from "@angular/router";
import { StudentsListComponent } from "./components/students-list/students-list";
import { StudentFormComponent } from "./components/student-form/student-form";
import { LoginComponent } from "./components/login/login.component";
import { authGuard } from "./guards/auth.guard";

export const routes: Routes = [
  { path: "login", component: LoginComponent },
  { path: "", component: StudentsListComponent, canActivate: [authGuard] },
  { path: "add", component: StudentFormComponent, canActivate: [authGuard] },
  { path: "edit/:id", component: StudentFormComponent, canActivate: [authGuard] },
];
