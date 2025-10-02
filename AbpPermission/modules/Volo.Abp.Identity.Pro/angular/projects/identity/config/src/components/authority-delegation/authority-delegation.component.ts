import { Component, TrackByFunction } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { ABP, ForDirective, LocalizationPipe } from '@abp/ng.core';
import { ModalComponent } from '@abp/ng.theme.shared';
import { ListAuthorityDelegationComponent } from './list-authority-delegation.component';
import { MyDelegatedUsersComponent } from './my-delegated-users.component';

@Component({
  selector: 'abp-authority-delegation',
  templateUrl: './authority-delegation.component.html',
  imports: [ForDirective, LocalizationPipe, ModalComponent, NgComponentOutlet],
})
export class AuthorityDelegationComponent {
  isModalOpen = true;
  option = { size: 'lg' };

  tabs: ABP.Tab[] = [
    {
      name: 'AbpIdentity::DelegatedUsers',
      component: ListAuthorityDelegationComponent,
    },
    {
      name: 'AbpIdentity::MyDelegatedUsers',
      component: MyDelegatedUsersComponent,
    },
  ];
  selected: ABP.Tab = this.tabs[0];
  trackByFn: TrackByFunction<ABP.Tab> = (_, item) => item.name;
}
