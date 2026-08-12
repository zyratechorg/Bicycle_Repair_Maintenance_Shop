Get-ChildItem -Filter *.html | ForEach-Object {
    $content = [System.IO.File]::ReadAllText($_.FullName)
    if (-not $content.Contains('<link rel="icon"')) {
        $content = $content.Replace('<head>', "<head>`r`n    <link rel=`"icon`" href=`"assets/images/favicon.svg`" type=`"image/svg+xml`">")
        [System.IO.File]::WriteAllText($_.FullName, $content)
    }
}
