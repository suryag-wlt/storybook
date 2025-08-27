// ApexHorizontalOfferChart.tsx
import React from "react";
import Chart from "react-apexcharts";

interface ChartProps {
  percentages: number[];
  offers: string[];
  yaxisAgeLabel: string[];
}

const ApexHorizontalOfferChart: React.FC<ChartProps> = ({
  percentages,
  offers,
  yaxisAgeLabel,
}) => {
  const chartSeries = [
    {
      name: "Progress",
      data: percentages,
    },
  ];

  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 0,
        barHeight: "80%",
        dataLabels: { position: "top" },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number, opts: { dataPointIndex: number }) {
        const user = offers[opts.dataPointIndex];
        return `${val}%   ${user}`;
      },
      style: {
        fontSize: "13px",
        fontWeight: "600",
        colors: ["#333"],
      },
      offsetX: 55,
    },

    xaxis: {
      categories: yaxisAgeLabel,
      max: 100,
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { show: true },
    grid: {
      show: true,
    },

    tooltip: {
      enabled: false,
    },
    colors: ["#3381F5"],
  };

  return (
    <div className="">
      <Chart
        className="wlt_cutofff_chart"
        type="bar"
        height={offers.length * 50}
        series={chartSeries}
        options={chartOptions}
      />
    </div>
  );
};

export default ApexHorizontalOfferChart;
