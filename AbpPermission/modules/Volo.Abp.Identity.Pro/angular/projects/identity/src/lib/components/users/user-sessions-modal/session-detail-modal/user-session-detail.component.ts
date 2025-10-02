import { Component, OnInit, inject, input, model, signal } from '@angular/core';
import { LocalizationPipe, ShortDateTimePipe } from '@abp/ng.core';
import { ModalCloseDirective, ModalComponent } from '@abp/ng.theme.shared';
import { IdentitySessionDto, IdentitySessionService } from '@volo/abp.ng.identity/proxy';

@Component({
  selector: 'abp-user-session-detail',
  templateUrl: './user-session-detail.component.html',
  imports: [ModalCloseDirective, LocalizationPipe, ShortDateTimePipe, ModalComponent],
})
export class UserSessionDetailComponent implements OnInit {
  protected readonly service = inject(IdentitySessionService);

  modalOptions = { size: 'lg' };

  isModalVisible = model(false);
  sessionId = input.required<string>();
  sessionInfo = signal({} as IdentitySessionDto);

  ngOnInit(): void {
    this.service.get(this.sessionId()).subscribe(this.sessionInfo.set);
  }
}
