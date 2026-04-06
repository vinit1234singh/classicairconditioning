import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { BookingComponent } from './pages/booking/booking';
import { FormsModule } from '@angular/forms';
import { AcRepairHajipur } from './pages/ac-repair-hajipur/ac-repair-hajipur';
import { AcServiceHajipur } from './pages/ac-service-hajipur/ac-service-hajipur';
import { AcInstallationHajipur } from './pages/ac-installation-hajipur/ac-installation-hajipur';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'services', component: Services },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  {path: 'booking', component:BookingComponent},
  { path: 'ac-repair-hajipur', component: AcRepairHajipur },
{ path: 'ac-service-hajipur', component: AcServiceHajipur },
{ path: 'ac-installation-hajipur', component: AcInstallationHajipur },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}