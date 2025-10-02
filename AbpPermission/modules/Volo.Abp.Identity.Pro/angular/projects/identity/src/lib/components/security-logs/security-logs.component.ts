import { FormsModule } from '@angular/forms';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { tap } from 'rxjs';
import { ListService, LocalizationPipe, PagedResultDto } from '@abp/ng.core';
import { ExtensibleTableComponent, EXTENSIONS_IDENTIFIER } from '@abp/ng.components/extensible';
import { PageComponent } from '@abp/ng.components/page';
import { DatetimePickerComponent } from '@volo/abp.commercial.ng.ui';
import {
  GetIdentitySecurityLogListInput,
  IdentitySecurityLogDto,
  IdentitySecurityLogService,
} from '@volo/abp.ng.identity/proxy';
import { eIdentityComponents } from '../../enums/components';

@Component({
  selector: 'abp-security-logs',
  templateUrl: './security-logs.component.html',
  providers: [
    ListService,
    {
      provide: EXTENSIONS_IDENTIFIER,
      useValue: eIdentityComponents.SecurityLogs,
    },
  ],
  imports: [
    FormsModule,
    LocalizationPipe,
    DatetimePickerComponent,
    ExtensibleTableComponent,
    PageComponent,
  ],
})
export class SecurityLogsComponent implements OnInit {
  protected readonly service = inject(IdentitySecurityLogService);
  public readonly list = inject(ListService);
  public readonly route = inject(ActivatedRoute);
  public readonly router = inject(Router);

  data: PagedResultDto<IdentitySecurityLogDto> = { items: [], totalCount: 0 };

  filter = {} as GetIdentitySecurityLogListInput;

  ngOnInit(): void {
    this.hookToQuery();
  }

  private hookToQuery() {
    const { userName } = this.route.snapshot.queryParams;
    if (userName) {
      this.filter.userName = userName;
    }

    this.list
      .hookToQuery(query =>
        this.service.getList({
          ...query,
          ...this.filter,
        }),
      )
      .pipe(
        tap(() => {
          const userNameFilter = this.filter.userName || null;
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: userNameFilter ? { userName: userNameFilter } : null,
          });
        }),
      )
      .subscribe(res => {
        this.data = res;
      });
  }

  clearFilters() {
    this.filter = {} as GetIdentitySecurityLogListInput;
    this.list.get();
  }
}
