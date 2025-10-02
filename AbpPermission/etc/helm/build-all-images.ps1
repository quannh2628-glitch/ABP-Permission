./build-image.ps1 -ProjectPath "../../src/AbpPermission.DbMigrator/AbpPermission.DbMigrator.csproj" -ImageName abppermission/dbmigrator
./build-image.ps1 -ProjectPath "../../src/AbpPermission.HttpApi.Host/AbpPermission.HttpApi.Host.csproj" -ImageName abppermission/httpapihost
./build-image.ps1 -ProjectPath "../../angular" -ImageName abppermission/angular -ProjectType "angular"
