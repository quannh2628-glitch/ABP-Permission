import { Component, EventEmitter, inject, Input, OnInit, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Applications, ApplicationService } from '@volo/abp.ng.openiddictpro/proxy';
import {
  ButtonComponent,
  ModalCloseDirective,
  ModalComponent,
  ToasterService,
} from '@abp/ng.theme.shared';
import { LocalizationPipe } from '@abp/ng.core';
import { ApplicationsService } from '../../services';
import { finalize } from 'rxjs';

const SECOND_LIMIT = 922337203685;
const TOKEN_LIFETIME_FIELDS = [
  'accessTokenLifetime',
  'authorizationCodeLifetime',
  'deviceCodeLifetime',
  'identityTokenLifetime',
  'refreshTokenLifetime',
  'userCodeLifetime',
  'requestTokenLifetime',
];

@Component({
  selector: 'abp-token-lifetime-modal',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxValidateCoreModule,
    ModalCloseDirective,
    LocalizationPipe,
    ModalComponent,
    ButtonComponent,
  ],
  templateUrl: './token-lifetime-modal.component.html',
})
export class TokenLifetimeModalComponent implements OnInit {
  protected readonly toasterService = inject(ToasterService);

  #service = inject(ApplicationsService);
  #proxyService = inject(ApplicationService);
  #fb = inject(FormBuilder);

  @Input()
  selected: Applications.Dtos.ApplicationDto;
  @Output()
  saved = new EventEmitter();

  loading = signal(false);
  form = this.#fb.group(this.generateTokenLifetimeFormControls());

  ngOnInit() {
    this.#proxyService.getTokenLifetime(this.selected.id).subscribe(value => {
      this.form.patchValue(value);
    });
  }

  generateTokenLifetimeFormControls() {
    return TOKEN_LIFETIME_FIELDS.reduce((controls, field) => {
      controls[field] = [
        null as number,
        [Validators.min(-SECOND_LIMIT), Validators.max(SECOND_LIMIT)],
      ];
      return controls;
    }, {});
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    const id = this.selected.id;
    this.#proxyService
      .setTokenLifetime(id, this.form.value)
      .pipe(
        finalize(() => {
          this.#service.setTokenLifetimeModalState(false);
          this.toasterService.success('AbpUi::SavedSuccessfully');
          this.saved.emit();
        }),
      )
      .subscribe();
  }

  visibleChange($event: boolean) {
    if ($event) {
      return;
    }
    this.#service.setTokenLifetimeModalState(false);
  }
}
