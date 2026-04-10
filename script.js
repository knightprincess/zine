document.addEventListener('DOMContentLoaded', function() {
    
    // zine
    const pageFlip = new St.PageFlip(document.getElementById('flipbook'), {
        width: 1252,          
        height: 1783,         
        size: "stretch",     
        minWidth: 315,
        maxWidth: 1000,
        minHeight: 420,
        maxHeight: 1350,
        maxShadowOpacity: 0.5, 
        showCover: true,     
        mobileScrollSupport: false 
    });

    // libreria
    pageFlip.loadFromHTML(document.querySelectorAll('.page'));
});