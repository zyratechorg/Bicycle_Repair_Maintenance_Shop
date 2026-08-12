$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $content = [IO.File]::ReadAllText($f.FullName, $utf8NoBom)
    $pattern = '(?s)(<div class="d-flex flex-column gap-3 mt-4">).*?(<div class="mt-4 pt-4 border-top border-dark-subtle">)'
    $replacement = '$1
            <div class="dropdown w-100 text-center">
                <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Home</a>
                <ul class="dropdown-menu w-100 text-center border-0 bg-transparent shadow-none" style="position: relative !important; float: none; transform: none !important; padding: 0;">
                    <li><a class="dropdown-item" href="index.html">Home 1</a></li>
                    <li><a class="dropdown-item" href="home-2.html">Home 2</a></li>
                </ul>
            </div>
            <a href="about.html" class="nav-link">About</a>
            <div class="dropdown w-100 text-center">
                <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Services</a>
                <ul class="dropdown-menu w-100 text-center border-0 bg-transparent shadow-none" style="position: relative !important; float: none; transform: none !important; padding: 0;">
                    <li><a class="dropdown-item" href="services.html">All Services</a></li>
                    <li><a class="dropdown-item" href="puncture-repair.html">Puncture Repair</a></li>
                    <li><a class="dropdown-item" href="brake-tuning.html">Brake Tuning</a></li>
                    <li><a class="dropdown-item" href="gear-adjustment.html">Gear Adjustment</a></li>
                    <li><a class="dropdown-item" href="chain-service.html">Chain Service</a></li>
                    <li><a class="dropdown-item" href="wheel-alignment.html">Wheel Alignment</a></li>
                    <li><a class="dropdown-item" href="full-overhaul.html">Full Overhaul</a></li>
                </ul>
            </div>
            <a href="repair-details.html" class="nav-link">Repair Details</a>
            <a href="pricing.html" class="nav-link">Pricing</a>
            <a href="contact.html" class="nav-link">Contact</a>
            
            $2'
    $newContent = [Regex]::Replace($content, $pattern, $replacement)
    if ($newContent -cne $content) {
        [IO.File]::WriteAllText($f.FullName, $newContent, $utf8NoBom)
        Write-Host "Updated $($f.Name)"
    }
}
