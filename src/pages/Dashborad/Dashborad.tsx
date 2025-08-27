/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import "./Dashborad.css";
import ReactApexChart from "react-apexcharts";
import ApexHorizontalOfferChart from "./AgeBarChart";
import SalesChart from "./SaleOverview";
import WltComponentTesting from "./ComponentTesting";
import WltCard from "../../component/molecules/WltCard";
import { ICON } from "../../assets";
import Wlttable from "../../tableComponent/expandedTable";
import userData from "../../tableComponent/userData.json";


const WltCutoffDashborad = () => {
  const offers = [
    "Buy 2 Get 2 Offer for Festival Celebration Limited Collections Only",
    
    "Get 4 Shirts for Rs.1999 with Free Delivery",
    "Buy 1 Get 1 Shirt Combo",
    "Flat 70% off on Summer Stock",
    "BOGO Offer on Casual Wear",
    "Mega Festive Deals on Ethnic Wear",
    "Weekend Special Price Drop",
    "Buy 2 Get 2 Free Storewide",
    "Shirts Combo - Rs.999 Only",
    "Midnight Sale - Limited Time",
  ];

  const percentages = [100, 74, 64, 60, 58, 50, 45, 40, 35, 25];
  const maxVisualLimit = 80;
  const scaledPercentages = percentages.map((val) =>
    val > maxVisualLimit ? maxVisualLimit : val
  );
  const chartSeries = [
    {
      name: "Offers",
      data: scaledPercentages,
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
        barHeight: "70%",
        dataLabels: { position: "top" },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (_val, opts) {
        const label = offers[opts.dataPointIndex];
        return label.length > 10 ? label.substring(0, 10) + "..." : label;
      },
      style: { fontSize: "13px", fontWeight: "400", colors: ["#979797"] },
      textAnchor: "start",
      offsetX: 10,
    },
    xaxis: {
      categories: offers,
      max: 100,
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { show: false },
    grid: { show: true, borderColor: "#e0e0e0" },
    tooltip: {
      enabled: true,
      followCursor: true,
      custom: ({ dataPointIndex }) => {
        const title = offers[dataPointIndex];
        return `
        <div class="wlt_cutoff_tooltip">
          <div class="tooltip_title">${title}</div>
          <div class="tooltip_subtext">Posted at: <strong>15th Jan 2024</strong>.</div>
          <div class="tooltip_meta">
            <span>Views:<strong> 134K</strong></span> |
            <span>Likes:<strong> 22K</strong></span> |
            <span>Reposts:<strong> 45.2K</strong></span> |
            <span>Shares:<strong> 63.1K</strong></span> |
            <span>Saves:<strong> 73.5K</strong></span>
          </div>
        </div>`;
      },
    },
    colors: ["#2f86f6"],
  };
  const [donutData] = useState({
    series: [52, 19, 13, 9, 5, 2],
    options: {
      chart: {
        type: "donut" as const,
      },
      labels: [
        "Get 4 Shirts for Rs. 2,999 - 50% Sales",
        "Get 2 Shirts Free",
        "BOGO Combo",
        "Summer Clearance",
        "Weekend Deal",
        "Flash Drop",
      ],
      plotOptions: {
        pie: {
          donut: {
            size: "84%",
            labels: {
              show: true,
              name: {
                show: false,
              },
              value: {
                show: false,
              },
              total: {
                show: true,
                showAlways: true,
                label: "Active Offers",
                fontSize: "16px",
                fontWeight: 500,
                color: "#777",
                formatter: function (w: {
                  globals: { seriesTotals: number[] };
                }): string {
                  return w.globals.seriesTotals
                    .reduce((a: number, b: number) => a + b, 0)
                    .toString();
                },
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      tooltip: {
        enabled: true,
        custom: (params: { seriesIndex: number; w: any }) => {
          const { seriesIndex, w } = params;
          return `<div class="wlt_cutoff_donut_chart_tooltip">${w.config.labels[seriesIndex]}</div>`;
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      colors: [
        "#EBA928",
        "#EFBA53",
        "#F2C877",
        "#F6D698",
        "#F9E6BF",
        "#FBEED4",
      ],
    },
  });

  const analyticsData = {
    views: {
      name: "Views",
      count: "10K",
      values: [5, 10, 20, 45, 15, 5],
      users: [
        "(500 user)",
        "(1,000 user)",
        "(2,000 user)",
        "(4,500 user)",
        "(1,500 user)",
        "(500 user)",
      ],
    },
    likes: {
      name: "Likes",
      count: "15.6K",
      values: [4, 8, 18, 50, 15, 5],
      users: [
        "(400 user)",
        "(800 user)",
        "(1.8K user)",
        "(5K user)",
        "(1.5K user)",
        "(500 user)",
      ],
    },
    reposts: {
      name: "Reposts",
      count: "5.5K",
      values: [4, 7, 19, 40, 15, 5],
      users: [
        "(400 user)",
        "(700 user)",
        "(1.9K user)",
        "(5K user)",
        "(1.5K user)",
        "(500 user)",
      ],
    },
    shares: {
      name: "Shares",
      count: "12.3K",
      values: [4, 9, 22, 40, 20, 5],
      users: [
        "(400 user)",
        "(900 user)",
        "(2.2K user)",
        "(4K user)",
        "(2K user)",
        "(500 user)",
      ],
    },
    saves: {
      name: "Saves",
      count: "8K",
      values: [5, 10, 25, 35, 20, 5],
      users: [
        "(500 user)",
        "(1K user)",
        "(2.5K user)",
        "(3.5K user)",
        "(2K user)",
        "(500 user)",
      ],
    },
    subscribers: {
      name: "Subscribers",
      count: "10K",
      values: [6, 12, 24, 38, 15, 5],
      users: [
        "(600 user)",
        "(1.2K user)",
        "(2.4K user)",
        "(3.8K user)",
        "(1.5K user)",
        "(500 user)",
      ],
    },
  };

  const [activeKey, setActiveKey] =
    useState<keyof typeof analyticsData>("views");

  const yaxisLabels = ["56+", "46-55", "36-45", "26-35", "19-25", "14-18"];
  const current = analyticsData[activeKey];
  const maxVisualAge = 80;
  const scaledPercentagesAge = current.values.map((val) =>
    val > maxVisualAge ? maxVisualAge : val
  );

  return (
    <div className="container-fluid">
      <div className="row wlt_cutoff_dash_card">
        <div className="col-3 card">
          <h3 className="wlt_cutoff_dash_card-title">
            Profile Visitors <span> (Last 30 Days)</span>
          </h3>
          <div className="wlt_cutoff_dash_card_body">
            <svg
              className="wlt_cutoff_dash_icon"
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="2" fill="#ECF5EA" />
              <path
                d="M25 29V22H29V29H25ZM19 29V13H23V29H19ZM13 29V18H17V29H13Z"
                fill="#3E9728"
              />
            </svg>
            <span className="wlt_cutoff_dash_card_amount">
              <h1>26K</h1>
            </span>
          </div>
        </div>
        <div className="col-3 card">
          <h3 className="wlt_cutoff_dash_card-title">
            Sales Execution <span> (Last 7 Days)</span>
          </h3>
          <div className="wlt_cutoff_dash_card_body">
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="2" fill="#FFF3DD" />
              <path
                d="M15 11L12 15V29C12 29.5304 12.2107 30.0391 12.5858 30.4142C12.9609 30.7893 13.4696 31 14 31H28C28.5304 31 29.0391 30.7893 29.4142 30.4142C29.7893 30.0391 30 29.5304 30 29V15L27 11H15Z"
                stroke="#EBA928"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12 15H30"
                stroke="#EBA928"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M25 19C25 20.0609 24.5786 21.0783 23.8284 21.8284C23.0783 22.5786 22.0609 23 21 23C19.9391 23 18.9217 22.5786 18.1716 21.8284C17.4214 21.0783 17 20.0609 17 19"
                stroke="#EBA928"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <span className="wlt_cutoff_dash_card_amount">
              <h1>54</h1>
            </span>
          </div>
        </div>
        <div className="col-3 card">
          <h3 className="wlt_cutoff_dash_card-title">
            New Subscribers<span> (Today)</span>
          </h3>
          <div className="wlt_cutoff_dash_card_body">
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="2" fill="#EBF3FF" />
              <path
                d="M12.5 27.5L11 26L18.5 18.5L22.5 22.5L29.6 14.5L31 15.9L22.5 25.5L18.5 21.5L12.5 27.5Z"
                fill="#3381F5"
              />
            </svg>

            <span className="wlt_cutoff_dash_card_amount">
              <h1>100</h1>
            </span>
          </div>
        </div>
        <div className="col-3 card">
          <h3 className="wlt_cutoff_dash_card-title">
            Total Subscribers<span></span>
          </h3>
          <div className="wlt_cutoff_dash_card_body">
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="2" fill="#FBE9E9" />
              <path
                d="M13 31C12.45 31 11.9792 30.8042 11.5875 30.4125C11.1958 30.0208 11 29.55 11 29V19C11 18.45 11.1958 17.9792 11.5875 17.5875C11.9792 17.1958 12.45 17 13 17H29C29.55 17 30.0208 17.1958 30.4125 17.5875C30.8042 17.9792 31 18.45 31 19V29C31 29.55 30.8042 30.0208 30.4125 30.4125C30.0208 30.8042 29.55 31 29 31H13ZM13 29H29V19H13V29ZM19 28L25 24L19 20V28ZM13 16V14H29V16H13ZM16 13V11H26V13H16Z"
                fill="#E54949"
              />
            </svg>

            <span className="wlt_cutoff_dash_card_amount">
              <h1>26K</h1>
            </span>
          </div>
        </div>
        <div className="col-3 card">
          <h3 className="wlt_cutoff_dash_card-title">
            Active Coupons<span></span>
          </h3>
          <div className="wlt_cutoff_dash_card_body">
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="2" fill="#ECF5EA" />
              <path
                d="M20.9995 26C21.2828 26 21.5203 25.9042 21.712 25.7125C21.9037 25.5208 21.9995 25.2833 21.9995 25C21.9995 24.7167 21.9037 24.4792 21.712 24.2875C21.5203 24.0958 21.2828 24 20.9995 24C20.7162 24 20.4787 24.0958 20.287 24.2875C20.0953 24.4792 19.9995 24.7167 19.9995 25C19.9995 25.2833 20.0953 25.5208 20.287 25.7125C20.4787 25.9042 20.7162 26 20.9995 26ZM20.9995 22C21.2828 22 21.5203 21.9042 21.712 21.7125C21.9037 21.5208 21.9995 21.2833 21.9995 21C21.9995 20.7167 21.9037 20.4792 21.712 20.2875C21.5203 20.0958 21.2828 20 20.9995 20C20.7162 20 20.4787 20.0958 20.287 20.2875C20.0953 20.4792 19.9995 20.7167 19.9995 21C19.9995 21.2833 20.0953 21.5208 20.287 21.7125C20.4787 21.9042 20.7162 22 20.9995 22ZM20.9995 18C21.2828 18 21.5203 17.9042 21.712 17.7125C21.9037 17.5208 21.9995 17.2833 21.9995 17C21.9995 16.7167 21.9037 16.4792 21.712 16.2875C21.5203 16.0958 21.2828 16 20.9995 16C20.7162 16 20.4787 16.0958 20.287 16.2875C20.0953 16.4792 19.9995 16.7167 19.9995 17C19.9995 17.2833 20.0953 17.5208 20.287 17.7125C20.4787 17.9042 20.7162 18 20.9995 18ZM28.9995 29H12.9995C12.4495 29 11.9787 28.8042 11.587 28.4125C11.1953 28.0208 10.9995 27.55 10.9995 27V23C11.5495 23 12.0203 22.8042 12.412 22.4125C12.8037 22.0208 12.9995 21.55 12.9995 21C12.9995 20.45 12.8037 19.9792 12.412 19.5875C12.0203 19.1958 11.5495 19 10.9995 19V15C10.9995 14.45 11.1953 13.9792 11.587 13.5875C11.9787 13.1958 12.4495 13 12.9995 13H28.9995C29.5495 13 30.0203 13.1958 30.412 13.5875C30.8037 13.9792 30.9995 14.45 30.9995 15V19C30.4495 19 29.9787 19.1958 29.587 19.5875C29.1953 19.9792 28.9995 20.45 28.9995 21C28.9995 21.55 29.1953 22.0208 29.587 22.4125C29.9787 22.8042 30.4495 23 30.9995 23V27C30.9995 27.55 30.8037 28.0208 30.412 28.4125C30.0203 28.8042 29.5495 29 28.9995 29ZM28.9995 27V24.45C28.3828 24.0833 27.8953 23.5958 27.537 22.9875C27.1787 22.3792 26.9995 21.7167 26.9995 21C26.9995 20.2833 27.1787 19.6208 27.537 19.0125C27.8953 18.4042 28.3828 17.9167 28.9995 17.55V15H12.9995V17.55C13.6162 17.9167 14.1037 18.4042 14.462 19.0125C14.8203 19.6208 14.9995 20.2833 14.9995 21C14.9995 21.7167 14.8203 22.3792 14.462 22.9875C14.1037 23.5958 13.6162 24.0833 12.9995 24.45V27H28.9995Z"
                fill="#35B167"
              />
            </svg>

            <span className="wlt_cutoff_dash_card_amount">
              <h1>03</h1>
            </span>
          </div>
        </div>
      </div>

      <div className="wlt_cutoff_charts mt-4">
        <div className="row gy-3">
          <div className="col-lg-5 col-md-12 wlt_cutoff_charts_card">
            <div id="chart" className="wlt_cutoff_bar_charts">
              <h5 className="text-start wlt_cutoff_bar_chart_title ps-4">
                Peaked Offers
              </h5>
              <div className="wlt_cutoff_bar_chart_ReactApexChart">
                <ReactApexChart
                  className="wlt_cutoff_bar_ReactApexChart"
                  options={chartOptions}
                  series={chartSeries}
                  type="bar"
                  height={400}
                />
              </div>
            </div>
          </div>
          <div className="col-lg-7 col-md-12 wlt_cutoff_charts_card">
            <SalesChart />
          </div>
          <div className="col-lg-5 col-md-12 wlt_cutoff_charts_card">
            <div id="chart" className="wlt_cutoff_bar_charts">
              <h5 className="text-start wlt_cutoff_bar_chart_title ps-4">
                Offers Sales Insights
              </h5>
              <div className="Wlt_cutoff_donut_chart">
                <ReactApexChart
                  className="Wlt_cutoff_donut_chart_ReactApexChart"
                  options={donutData.options}
                  series={donutData.series}
                  type="donut"
                  height={300}
                  width={300}
                />

                <div className="Wlt_cutoff_donut_chart_center_content">
                  <h2>06</h2>
                  <p>Active Offers</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-7 col-md-12 wlt_cutoff_charts_card">
            <div className="wlt_cutoff_age_charts">
              <div className="wlt_cutoff_bar_chart_Nav_link">
                <div className="col-4 wlt_cutoff_age_chart_title">
                  <h5 className="text-start wlt_cutoff_bar_chart_title ps-4">
                    Age Analytics
                  </h5>
                  <span>Last 30 days</span>
                </div>
                <div className="col-9 wlt_cutoff_tab_nav pe-4">
                  {Object.entries(analyticsData).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() =>
                        setActiveKey(key as keyof typeof analyticsData)
                      }
                      className={`btn btn-link tab-btn ${
                        key === activeKey ? "active" : ""
                      }`}
                    >
                      <span className="tab-name">{item.name}</span>{" "}
                      <span className="tab-count">({item.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="wlt_cutoff_age_analyics_chart px-4">
                <ApexHorizontalOfferChart
                  percentages={scaledPercentagesAge}
                  offers={current.users}
                  yaxisAgeLabel={yaxisLabels}
                />
              </div>
            </div>
          </div>
          <div className="wlt-cutoff-dash-table ps-0">
            <Wlttable data={userData} />
          </div>
          <div className="wlt-cutoff-dash-tabel ">
            <WltComponentTesting />
          </div>
          <div className="wlt_cutoff_sale_card">
            <div className="row">
              <div className="col-3">
                <WltCard
                  title="Profile Visitors"
                  description="(Last 30 Days)"
                  value="26k"
                  icon={<ICON.barchart />}
                  iconBg="#ECF5EA"
                />
              </div>
              <div className="col-3">
                <WltCard
                  title="Sales Execution"
                  description="(Last 7 Days)"
                  value="54"
                  icon={<ICON.shoppingBag />}
                  iconBg="#FFF3DD"
                />
              </div>
              <div className="col-3">
                <WltCard
                  title="New Subscribers "
                  description="(Today)"
                  value="100"
                  icon={<ICON.newSubscriptions />}
                  iconBg="#EBF3FF"
                />
              </div>
              <div className="col-3">
                <WltCard
                  title="Total Subscribers"
                  value="10k"
                  icon={<ICON.totalSubscriptions />}
                  iconBg="#FBE9E9"
                />
              </div>
              <div className="col-3">
                <WltCard
                  title="Active Coupons"
                  value="03"
                  icon={<ICON.active />}
                  iconBg="#ECF5EA"
                />
              </div>
            </div>
          </div>

          <WltCard
            title="Profile"
            icon={<ICON.newSubscriptions />}
            value="20k"
          />
          
        </div>
      </div>
    </div>
  );
};

export default WltCutoffDashborad;
