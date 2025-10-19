d3.csv("data/Ex6_TVdata.csv", d => ({
    brand: d.brand,
    model: d.model,
    screenSize: +d.screenSize,          // Convert to number
    screenTech: d.screenTech,
    energyConsumption: +d.energyConsumption, // Convert to number
    star: +d.star                        // Convert to number
}))
.then(data => {
    // Log the processed data to check
    console.log("Loaded TV data:", data);

    // Draw initial histogram
    drawHistogram(data);

    // Populate filter buttons
    populateFilters(data);

    drawScatterplot(data);
})
.catch(error => {
    console.error("Error loading the CSV file:", error);
});

const tooltip = createTooltip();
handleMouseEvents();