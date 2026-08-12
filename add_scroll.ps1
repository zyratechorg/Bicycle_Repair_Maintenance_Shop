$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$files = Get-ChildItem -Filter *.html
foreach ($f in $files) {
    $content = [IO.File]::ReadAllText($f.FullName, $utf8NoBom)
    
    if ($content -notmatch 'id="scrollToTop"') {
        $replacement = '    <!-- Scroll to Top Button -->
    <a href="#" id="scrollToTop" class="scroll-to-top" aria-label="Scroll to top">
        <i data-lucide="arrow-up"></i>
    </a>
</body>'
        # Only replace the last occurrence or just one occurrence of </body>
        $newContent = [Regex]::Replace($content, '(?i)</body>', $replacement)
        
        if ($newContent -cne $content) {
            [IO.File]::WriteAllText($f.FullName, $newContent, $utf8NoBom)
            Write-Host "Updated $($f.Name)"
        }
    }
}
