import { Routes } from '@angular/router';
import { ListOfNotesPage } from './layout/list-of-notes-page/list-of-notes-page';
import { LoginPage } from './layout/login-page/login-page';
import { RegisterPage } from './layout/register-page/register-page';
import { NotePage } from './layout/note-page/note-page';
import { UserDetailsPage } from './layout/user-details-page/user-details-page';
import { NotFoundPage } from './layout/not-found-page/not-found-page';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path:'home',
        component: ListOfNotesPage
    },
    {
        path:'login',
        component: LoginPage
    },
    {
        path:'register',
        component: RegisterPage
    },
    {
        path:'note/:id',
        component: NotePage
    },
    {
        path:'user',
        component: UserDetailsPage
    },
    {
        path:'**',
        component: NotFoundPage
    }
];
