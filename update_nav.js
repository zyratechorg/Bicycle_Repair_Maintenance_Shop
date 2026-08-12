const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const getNavHTML = (activePage) => `
    <!-- Navbar -->
    <nav class="navbar-premium">
        <div class="container d-flex justify-content-between align-items-center">
            <a href="index.html" class="navbar-brand"><i data-lucide="bike"></i> BikeLab</a>
            
            <div class="desktop-nav d-flex align-items-center gap-4">
                <div class="dropdown">
                    <a href="#" class="nav-link ${activePage.startsWith('home') ? 'active' : ''} dropdown-toggle" data-bs-toggle="dropdown">Home</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="index.html">Home 1</a></li>
                        <li><a class="dropdown-item" href="home-2.html">Home 2</a></li>
                    </ul>
                </div>
                <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About</a>
                
                <div class="dropdown">
                    <a href="#" class="nav-link ${activePage === 'services' ? 'active' : ''} dropdown-toggle" data-bs-toggle="dropdown">Services</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="services.html">All Services</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item" href="services.html">Puncture Repair</a></li>
                        <li><a class="dropdown-item" href="services.html">Brake Tuning</a></li>
                        <li><a class="dropdown-item" href="services.html">Gear Adjustment</a></li>
                        <li><a class="dropdown-item" href="services.html">Chain Service</a></li>
                        <li><a class="dropdown-item" href="services.html">Wheel Alignment</a></li>
                        <li><a class="dropdown-item" href="services.html">Full Overhaul</a></li>
                    </ul>
                </div>
                
                <a href="pricing.html" class="nav-link ${activePage === 'pricing' ? 'active' : ''}">Pricing</a>
                <a href="repair-details.html" class="nav-link ${activePage === 'repair-details' ? 'active' : ''}">Repair Details</a>
                <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a>
                
                <div class="d-flex align-items-center gap-3 ms-3 border-start ps-4 border-dark-subtle">
                    <a href="login.html" class="text-muted small text-decoration-none">Login</a>
                    <a href="register.html" class="text-muted small text-decoration-none">Register</a>
                    <a href="booking.html" class="btn-premium btn-sm ms-2" style="padding: 8px 16px;">Book a Repair</a>
                </div>
            </div>
            
            <button class="mobile-nav-toggle d-lg-none"><i data-lucide="menu"></i></button>
        </div>
    </nav>
    
    <!-- Mobile Menu -->
    <div class="mobile-menu">
        <button class="mobile-menu-close"><i data-lucide="x"></i></button>
        <div class="d-flex flex-column gap-3 mt-4">
            <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home 1</a>
            <a href="home-2.html" class="nav-link ${activePage === 'home2' ? 'active' : ''}">Home 2</a>
            <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About</a>
            <a href="services.html" class="nav-link ${activePage === 'services' ? 'active' : ''}">Services</a>
            <a href="pricing.html" class="nav-link ${activePage === 'pricing' ? 'active' : ''}">Pricing</a>
            <a href="repair-details.html" class="nav-link ${activePage === 'repair-details' ? 'active' : ''}">Repair Details</a>
            <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a>
            
            <div class="mt-4 pt-4 border-top border-dark-subtle">
                <a href="login.html" class="nav-link text-muted mb-2">Login</a>
                <a href="register.html" class="nav-link text-muted mb-4">Register</a>
                <a href="booking.html" class="btn-premium w-100 text-center">Book a Repair</a>
            </div>
        </div>
    </div>`;

files.forEach(file => {
    // Skip 404, coming-soon, login, register which don't have the full nav
    if (['404.html', 'coming-soon.html', 'login.html', 'register.html'].includes(file)) return;
    
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    let activePage = 'home';
    if (file === 'home-2.html') activePage = 'home2';
    else if (file === 'about.html') activePage = 'about';
    else if (file === 'services.html') activePage = 'services';
    else if (file === 'pricing.html') activePage = 'pricing';
    else if (file === 'repair-details.html') activePage = 'repair-details';
    else if (file === 'contact.html') activePage = 'contact';
    else if (file === 'booking.html') activePage = 'booking';

    // Regex to match from <!-- Navbar --> to the closing </div> of <!-- Mobile Menu -->
    // Since some files might have different spacing, we use a robust regex
    const regex = /<!-- (?:Desktop & Tablet )?Navbar -->[\s\S]*?<!-- Mobile Menu -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>|<!-- (?:Desktop & Tablet )?Navbar -->[\s\S]*?<!-- Mobile Menu -->[\s\S]*?<\/div>\s*<\/div>/g;
    
    // A simpler way: split by <!-- Navbar --> and <!-- Hero --> (or next section)
    const startIndex = content.indexOf('<!-- Navbar -->');
    let nextIndex = content.indexOf('<!-- Hero -->');
    if (nextIndex === -1) nextIndex = content.indexOf('<!-- Page Header -->');
    if (nextIndex === -1) nextIndex = content.indexOf('<!-- Booking Form -->');
    
    if (startIndex !== -1 && nextIndex !== -1 && startIndex < nextIndex) {
        // Handle variations in start string (some have "Desktop & Tablet Navbar")
        const startString = content.substring(startIndex - 30, startIndex + 15).includes('Desktop') ? '<!-- Desktop & Tablet Navbar -->' : '<!-- Navbar -->';
        
        let actualStartIndex = content.indexOf(startString);
        if (actualStartIndex !== -1) {
            const before = content.substring(0, actualStartIndex);
            const after = content.substring(nextIndex);
            
            const newContent = before + getNavHTML(activePage) + '\n\n    ' + after;
            fs.writeFileSync(path.join(dir, file), newContent);
            console.log('Updated ' + file);
        }
    } else {
        console.log('Could not automatically update ' + file);
    }
});
