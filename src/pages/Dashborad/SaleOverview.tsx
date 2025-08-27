import { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { getLastNDays } from "./DateRange"; // this function should return date strings in 'yyyy-mm-dd' format

const SalesChart = () => {
  const [range, setRange] = useState(30);
  const [dates, setDates] = useState<string[]>([]);
  const [data, setData] = useState<number[]>([]);

  

  const offers = [
    {
      label: "Buy 2 Get 2 Exclusive Offer for Festival Celebration",
      date: "2025-06-04",
    },
    {
     label: "Buy 2 Get 2 Exclusive Offer for Festival Celebration",
      date: "2025-06-10",
    },
    {
      label: "Buy 2 Get 2 Exclusive Offer for Festival Celebration",
      date: "2025-06-16",
    },
    {
      label: "Buy 2 Get 2 Exclusive Offer for Festival Celebration",
      date: "2025-06-20",
    },
    {
    label: "Buy 2 Get 2 Exclusive Offer for Festival Celebration",
      date: "2025-06-24",
    },
  ];

  useEffect(() => {
    const generatedDates = getLastNDays(range); // array of formatted dates like '2024-05-01'
    const dummyData = generatedDates.map(() =>
      Math.floor(Math.random() * (10000 - 4000) + 4000)
    );

    setDates(generatedDates);
    setData(dummyData);
  }, [range]);

  const chartData = {
    series: [
      {
        name: "count" as const,
        data: data,
      },
    ],
    options: {
      chart: {
        type: "area" as const,
        height: 350,
        zoom: { enabled: true },
        toolbar: { show: false },
      },
      dataLabels: { enabled: false },
      stroke: {
        curve: "smooth" as const,
        width: 2,
        colors: ["#EBA928"],
      },
      fill: {
        type: "solid" as const,
        colors: ["#FFF3DD"],
        opacity: 0.6,
      },
      xaxis: {
        type: "datetime" as const,
        categories: dates,
        axisBorder: {
          show: true,
          color: "#e0e0e0",
          height: 1,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        min: 0,
        max: 10000,
        tickAmount: 5,
        labels: {
          formatter: (val: number) => (val === 0 ? "0" : `${val / 1000}k`),
        },
        axisBorder: {
          show: true,
          color: "#e0e0e0",
        },
        axisTicks: {
          show: false,
        },
      },
      grid: {
        show: true,
        borderColor: "#e0e0e0",
        strokeDashArray: 0,
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } },
      },
      annotations: {
        xaxis: offers.map((offer) => ({
          x: new Date(offer.date).getTime(),
          borderColor: "#EBA928",
          strokeDashArray: 0,
          label: {
            borderColor: "#EBA928",
            style: {
              color: "#000",
              background: "#FFE8B3",
              fontSize: "12px",
              fontWeight: 600,
            },
            text: offer.label,
            orientation: "horizontal",
            offsetY: -10,
          },
        })),
      },

      tooltip: {
        x: {
          format: "dd MMM yy" as const,
        },
      },
    },
  };

  return (
    <div id="chart" className="wlt_cutoff_sale_charts">
      <div className="wlt_cutoff_sale_chart_Nav_link">
        <h5 className="text-start wlt_cutoff_sale_chart_title ps-4">
          Sales Overview
        </h5>

        <div className="wlt_cutoff_sale_tab_nav d-flex gap-4 ps-4 pb-3">
          {[7, 30, 60, 90].map((val) => (
            <span
              key={val}
              className={val === range ? "active" : ""}
              onClick={() => setRange(val)}
            >
              Last {val} Days
            </span>
          ))}
        </div>
      </div>

      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        type="area"
        height={400}
      />
    </div>
  );
};

export default SalesChart;
