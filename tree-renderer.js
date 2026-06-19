// js/tree-renderer.js
function updateTreeVisualMatrix(days, lastWatered) {
    const iconNode = document.getElementById('tree-display-badge');
    const labelNode = document.getElementById('tree-level-label');
    
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const isDry = (now - lastWatered) > twentyFourHours && lastWatered !== 0;

    // Reset Classes
    iconNode.className = "fa-solid transition-all duration-700 ";

    // Apply "Dry" effect (grayscale and wilted opacity)
    if (isDry) {
        iconNode.style.filter = "grayscale(100%) brightness(0.7)";
        labelNode.innerText = "NEEDS WATER!";
    } else {
        iconNode.style.filter = "none";
    }

    // Growth logic (Icon stays consistent, just grows)
    if (days >= 18) {
        iconNode.className += "fa-tree text-6xl text-emerald-800";
        labelNode.innerText = isDry ? labelNode.innerText : "MATURE TREE";
    } else if (days >= 7) {
        iconNode.className += "fa-tree text-5xl text-emerald-600";
        labelNode.innerText = isDry ? labelNode.innerText : "SAPLING";
    } else {
        iconNode.className += "fa-seedling text-4xl text-emerald-400";
        labelNode.innerText = isDry ? labelNode.innerText : "SEED";
    }
}