$ErrorActionPreference = 'Stop'
Set-Location 'D:\BHX'

& 'C:\wamp64\bin\php\php8.5.13\php.exe' 'D:\BHX\sync_products.php'
& 'C:\wamp64\bin\php\php8.5.13\php.exe' 'D:\BHX\export_mysql_images.php'

& 'C:\Program Files\Git\cmd\git.exe' add -A
$status = & 'C:\Program Files\Git\cmd\git.exe' status --porcelain
if ($status) {
    & 'C:\Program Files\Git\cmd\git.exe' -c user.name='Copilot' -c user.email='223556219+Copilot@users.noreply.github.com' commit -m 'Dong bo san pham MySQL va GitHub'
    & 'C:\Program Files\Git\cmd\git.exe' push origin main
}
