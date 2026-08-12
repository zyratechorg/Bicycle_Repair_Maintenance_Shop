Get-ChildItem -Filter *.html | ForEach-Object {
    $content = [System.IO.File]::ReadAllText($_.FullName)
    $content = $content.Replace('<h5 class="mb-4 d-flex align-items-center gap-2"><i data-lucide="bike" class="text-accent"></i> BikeLab</h5>', '<a href="index.html" class="navbar-brand mb-4"><i data-lucide="bike"></i> BikeLab</a>')
    $content = $content.Replace('<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike" size="32"></i> BikeLab</a>', '<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike"></i> BikeLab</a>')
    $content = $content.Replace('<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike"
                        size="32"></i> BikeLab</a>', '<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike"></i> BikeLab</a>')
    $content = $content.Replace('<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike"&#xD;&#xA;                        size="32"></i> BikeLab</a>', '<a href="index.html" class="navbar-brand justify-content-center mx-auto mb-3"><i data-lucide="bike"></i> BikeLab</a>')
    [System.IO.File]::WriteAllText($_.FullName, $content)
}
