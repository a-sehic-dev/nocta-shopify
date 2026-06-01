# Preuzmi sve slike lokalno (za portfolio / ručni upload)
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$imgDir = Join-Path $base "images"
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null

$json = Get-Content (Join-Path $base "products-data.json") -Raw | ConvertFrom-Json

Write-Host "`nPreuzimanje $($json.Count) slika u: $imgDir`n"

foreach ($p in $json) {
    $out = Join-Path $imgDir $p.imageFile
    Write-Host "  $($p.imageFile) ..."
    try {
        $headers = @{ "User-Agent" = "Mozilla/5.0" }
        Invoke-WebRequest -Uri $p.imageUrl -OutFile $out -UseBasicParsing -Headers $headers
    } catch {
        Write-Host "    Greska: $_" -ForegroundColor Red
    }
}

Write-Host "`nGotovo! Slike su u folderu 'images'`n"
