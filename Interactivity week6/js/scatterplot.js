const drawScatterplot = (data) => {
    const svg = d3.select("#scatterplot")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`);

    // Use innerChartS from shared-constants.js
    innerChartS = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // X and Y scales
    xScaleS.domain([0, d3.max(data, d => d.screenSize)]).range([0, innerWidth]);
    yScaleS.domain([0, d3.max(data, d => d.energyConsumption)]).range([innerHeight, 0]);

    // Colour scale by screenTech
    colorScale.domain(filters_screen.map(f => f.id));

    // Draw circles
    innerChartS.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => xScaleS(d.screenSize))
        .attr("cy", d => yScaleS(d.energyConsumption))
        .attr("r", 5)
        .attr("fill", d => colorScale(d.screenTech))
        .attr("opacity", 0.5);

    // Axes
    innerChartS.append("g")
        .attr("transform", `translate(0, ${innerHeight})`)
        .call(d3.axisBottom(xScaleS));

    innerChartS.append("g")
        .call(d3.axisLeft(yScaleS));

    // Axis labels
    svg.append("text")
        .text("Screen Size (inches)")
        .attr("text-anchor", "end")
        .attr("x", width - 20)
        .attr("y", height - 5)
        .attr("class", "axis-label");

    svg.append("text")
        .text("Energy Consumption (kWh/year)")
        .attr("x", 30)
        .attr("y", 20)
        .attr("class", "axis-label");

    // Optional: add legend
    const legend = svg.append("g")
        .attr("transform", `translate(${width - 120}, ${margin.top})`);

    filters_screen.forEach((f, i) => {
        const g = legend.append("g").attr("transform", `translate(0, ${i * 20})`);
        g.append("rect")
            .attr("width", 12)
            .attr("height", 12)
            .attr("fill", colorScale(f.id));
        g.append("text")
            .attr("x", 16)
            .attr("y", 10)
            .text(f.label);
    });

    const tooltip = createTooltip();
    handleMouseEvents();
};
