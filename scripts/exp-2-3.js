// Experiment 2.3 - SVG Drawing Tool JavaScript - Free Drawing Mode

let isDrawing = false;
let svg = document.getElementById('drawing-area');
let path = null;
let currentPath = '';

document.addEventListener('DOMContentLoaded', function() {
    // Canvas drawing events for free drawing
    svg.addEventListener('mousedown', startDrawing);
    svg.addEventListener('mousemove', draw);
    svg.addEventListener('mouseup', endDrawing);
    svg.addEventListener('mouseleave', endDrawing); // Stop drawing when mouse leaves canvas
});

function startDrawing(e) {
    isDrawing = true;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Create new path element for freehand drawing
    path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('stroke', 'black');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    
    currentPath = `M ${x} ${y}`;
    path.setAttribute('d', currentPath);
    svg.appendChild(path);
}

function draw(e) {
    if (!isDrawing || !path) return;
    
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Add line to path for smooth freehand drawing
    currentPath += ` L ${x} ${y}`;
    path.setAttribute('d', currentPath);
}

function endDrawing() {
    isDrawing = false;
    path = null;
    currentPath = '';
}

// Utility function - Download drawing as SVG
function downloadSVG() {
    const svgData = svg.outerHTML;
    const link = document.createElement('a');
    link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgData);
    link.download = 'freehand-drawing.svg';
    link.click();
}

// Clear entire canvas
function clearCanvas() {
    if (confirm('Are you sure you want to clear the entire canvas?')) {
        while (svg.firstChild) {
            svg.removeChild(svg.firstChild);
        }
    }
}

function clearCanvas() {
    if (confirm('Are you sure you want to clear the entire canvas?')) {
        while (svg.firstChild) {
            svg.removeChild(svg.firstChild);
        }
    }
}
