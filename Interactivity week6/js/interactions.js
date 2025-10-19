const populateFilters = (data) => {
    const filterDiv = d3.select("#filters_screen");

    filterDiv.selectAll(".filter")
        .data(filters_screen)
        .join("button")
        .attr("class", d => `filter ${d.isActive ? "active" : ""}`)
        .text(d => d.label)
        .on("click", (event, d) => {
            if (!d.isActive) {
                // Update active states
                filters_screen.forEach(f => f.isActive = (f.id === d.id));
                // Update button classes
                filterDiv.selectAll("button")
                    .attr("class", f => `filter ${f.isActive ? "active" : ""}`);
                // Update histogram
                updateHistogram(d.id, data);
            }
        });

    // Initial draw with all data
    updateHistogram("all", data);
};

const updateHistogram = (filterId, data) => {
    // Filter data
    const updatedData = filterId === "all"
        ? data
        : data.filter(tv => tv.screenTech === filterId);

    // Generate bins
    const updatedBins = binGenerator(updatedData);

    // Update y-scale domain
    const binsMaxLength = d3.max(updatedBins, d => d.length);
    yScale.domain([0, binsMaxLength > 0 ? binsMaxLength : 1]);

    // Select inner chart
    const innerChart = d3.select("#histogram svg g");

    // Bind updated bins
    const bars = innerChart.selectAll("rect")
        .data(updatedBins);

    // Enter + update bars with transition
    bars.join("rect")
        .transition()
        .duration(500)
        .ease(d3.easeCubicInOut)
        .attr("x", d => xScale(d.x0))
        .attr("y", d => yScale(d.length))
        .attr("width", d => xScale(d.x1) - xScale(d.x0))
        .attr("height", d => innerHeight - yScale(d.length))
        .attr("fill", barColor)
        .attr("stroke", bodyBackgroundColor)
        .attr("stroke-width", 2);

    // Update left y-axis
    innerChart.select(".y-axis")
        .transition()
        .duration(500)
        .call(d3.axisLeft(yScale));

};

const createTooltip = () => {
    const tooltip = innerChartS
        .append("g")
        .attr("class", "tooltip")
        .style("opacity", 0); // initially invisible

    // Background rectangle
    tooltip.append("rect")
        .attr("width", tooltipWidth)
        .attr("height", tooltipHeight)
        .attr("rx", 3)
        .attr("ry", 3)
        .attr("fill", barColor)
        .attr("fill-opacity", 0.75);

    // Tooltip text, centered
    tooltip.append("text")
        .text("NA")
        .attr("x", tooltipWidth / 2)
        .attr("y", tooltipHeight / 2 + 2)
        .attr("text-anchor", "middle")
        .attr("alignment-baseline", "middle")
        .attr("fill", "white")
        .style("font-weight", 900);

    return tooltip;
};


const handleMouseEvents = () => {
    innerChartS.selectAll("circle")
        .on("mouseenter", (e, d) => {
            console.log("Mouse entered circle", d);

            // Update tooltip text to show only energy consumption
            d3.select(".tooltip text")
                .text(`${d.energyConsumption} kWh`);

            // Get circle position
            const cx = +e.target.getAttribute("cx");
            const cy = +e.target.getAttribute("cy");

            // Move tooltip near the circle
            d3.select(".tooltip")
                .attr("transform", `translate(${cx + 10}, ${cy - tooltipHeight / 2})`)
                .transition()
                .duration(200)
                .style("opacity", 1);
        })
        .on("mouseleave", (e, d) => {
            console.log("Mouse left circle", d);

            // Hide tooltip
            d3.select(".tooltip")
                .transition()
                .duration(200)
                .style("opacity", 0)
                .attr("transform", `translate(0, 500)`); // move out of view
        });
};