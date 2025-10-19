const margin = { top: 40, right: 30, bottom: 50, left: 70 };
const width = 800;   // Total width
const height = 400;  // Total height
const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

// Colours
const barColor = "#606464";
const bodyBackgroundColor = "#fffaf0";

// Scales
const xScale = d3.scaleLinear();
const yScale = d3.scaleLinear();

// Filters for screen technology
const filters_screen = [
    { id: "all", label: "All", isActive: true },
    { id: "LED", label: "LED", isActive: false },
    { id: "LCD", label: "LCD", isActive: false },
    { id: "OLED", label: "OLED", isActive: false }
];

const binGenerator = d3.bin()
    .value(d => d.energyConsumption)
  
let innerChartS;

// Scatterplot scales
const xScaleS = d3.scaleLinear();
const yScaleS = d3.scaleLinear();

// Colour scale for screen tech
const colorScale = d3.scaleOrdinal(d3.schemeCategory10);

// Tooltip constants
const tooltipWidth = 120;
const tooltipHeight = 50;