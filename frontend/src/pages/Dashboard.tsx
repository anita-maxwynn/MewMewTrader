import React, { useEffect, useState, useContext } from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
} from "chart.js";
import { ThemeContext } from "../theme/ThemeContext";
import CatTrader from "../components/CatTrader";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
  BarElement,
  ArcElement
);

type Tick = { data: { s: string; p: number; t: number; v?: number }[] };
type PricePoint = { time: number; price: number };
type SymbolData = Record<string, PricePoint[]>;

export default function Dashboard() {
  const { theme } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [symbolData, setSymbolData] = useState<SymbolData>({});
  const [selectedSymbol, setSelectedSymbol] = useState<string>("BINANCE:BTCUSDT");
  const [stats, setStats] = useState<{
    current: number;
    high: number;
    low: number;
    avg: number;
    median: number;
    change: number;
    changePercent: number;
  }>({
    current: 0,
    high: 0,
    low: 0,
    avg: 0,
    median: 0,
    change: 0,
    changePercent: 0,
  });
  const [volumeData, setVolumeData] = useState<Record<string, number>>({});

  // Calculate statistics from price data
  useEffect(() => {
    if (symbolData[selectedSymbol]?.length > 0) {
      const prices = symbolData[selectedSymbol].map(p => p.price);
      const sortedPrices = [...prices].sort((a, b) => a - b);
      
      const current = prices[prices.length - 1];
      const high = Math.max(...prices);
      const low = Math.min(...prices);
      const avg = prices.reduce((sum, price) => sum + price, 0) / prices.length;
      const midIndex = Math.floor(sortedPrices.length / 2);
      const median = sortedPrices.length % 2 === 0
        ? (sortedPrices[midIndex - 1] + sortedPrices[midIndex]) / 2
        : sortedPrices[midIndex];
      
      // Calculate change over the period
      const first = prices[0];
      const last = current;
      const change = last - first;
      const changePercent = (change / first) * 100;
      
      setStats({
        current,
        high,
        low,
        avg,
        median,
        change,
        changePercent,
      });
    }
  }, [symbolData, selectedSymbol]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws/stocks/");
    
    ws.onopen = () => {
      console.log("WebSocket connection established");
    };
    
    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onmessage = (event) => {
      const msg: Tick = JSON.parse(event.data);
      
      if (msg.data && msg.data.length > 0) {
        // Group ticks by symbol
        const newTicks: Record<string, PricePoint[]> = {};
        const newVolumes: Record<string, number> = { ...volumeData };
        
        msg.data.forEach((tick) => {
          const symbol = tick.s;
          if (!newTicks[symbol]) {
            newTicks[symbol] = [];
          }
          
          newTicks[symbol].push({
            time: tick.t,
            price: tick.p
          });
          
          // Track trading volume by symbol
          if (!newVolumes[symbol]) {
            newVolumes[symbol] = 0;
          }
          // If volume data is available in the tick
          if (tick.v) {
            newVolumes[symbol] += tick.v;
          } else {
            // Increment by 1 as a count of trades
            newVolumes[symbol] += 1;
          }
        });
        
        // Update symbol data with new ticks
        setSymbolData(prev => {
          const updated = { ...prev };
          Object.entries(newTicks).forEach(([symbol, ticks]) => {
            if (!updated[symbol]) {
              updated[symbol] = [];
            }
            updated[symbol] = [...updated[symbol], ...ticks].slice(-50); // Keep last 50 data points
          });
          return updated;
        });
        
        // Update volume data
        setVolumeData(newVolumes);
      }
    };

    return () => {
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    };
  }, []);

  // Styles based on the current theme
  const styles = {
    container: {
      padding: "1.5rem",
      backgroundColor: theme === "dark" ? "#1a202c" : "#ffffff",
      color: theme === "dark" ? "#e2e8f0" : "#2d3748",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1.5rem",
      flexWrap: "wrap" as const
    },
    title: {
      fontSize: "1.8rem",
      margin: "0.5rem 0"
    },
    statsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "1rem",
      marginBottom: "2rem"
    },
    statCard: {
      backgroundColor: theme === "dark" ? "#2d3748" : "#f7fafc",
      borderRadius: "0.5rem",
      padding: "1rem",
      boxShadow: theme === "dark" 
        ? "0 1px 3px rgba(0,0,0,0.3)" 
        : "0 1px 3px rgba(0,0,0,0.1)",
      transition: "transform 0.2s ease",
      cursor: "pointer"
    },
    tabContainer: {
      display: "flex",
      borderBottom: theme === "dark" ? "1px solid #4a5568" : "1px solid #e2e8f0",
      marginBottom: "1.5rem"
    },
    tab: {
      padding: "0.75rem 1.5rem",
      cursor: "pointer",
      borderBottom: "2px solid transparent"
    },
    activeTab: {
      borderBottom: theme === "dark" ? "2px solid #63b3ed" : "2px solid #4299e1",
      fontWeight: "bold" as const
    },
    chartContainer: {
      backgroundColor: theme === "dark" ? "#2d3748" : "#ffffff",
      borderRadius: "0.5rem",
      padding: "1rem",
      boxShadow: theme === "dark" 
        ? "0 2px 4px rgba(0,0,0,0.3)" 
        : "0 2px 4px rgba(0,0,0,0.1)",
      marginBottom: "2rem",
      maxWidth: "800px",
      margin: "0 auto",
      height: "400px"
    },
    symbolSelect: {
      padding: "0.5rem",
      backgroundColor: theme === "dark" ? "#2d3748" : "#ffffff",
      color: theme === "dark" ? "#e2e8f0" : "#2d3748",
      border: theme === "dark" ? "1px solid #4a5568" : "1px solid #e2e8f0",
      borderRadius: "0.375rem",
      marginLeft: "1rem"
    },
    statLabel: {
      fontSize: "0.875rem",
      color: theme === "dark" ? "#a0aec0" : "#718096",
      marginBottom: "0.25rem"
    },
    statValue: {
      fontSize: "1.25rem",
      fontWeight: "bold" as const
    },
    twoColumnGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "1.5rem"
    },
    noData: {
      textAlign: "center" as const,
      padding: "3rem",
      color: theme === "dark" ? "#a0aec0" : "#718096"
    }
  };

  // Format price with commas and fixed decimal places
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  // Get available symbols from the data
  const availableSymbols = Object.keys(symbolData);

  // Render different content based on the active tab
  const renderTabContent = () => {
    const prices = symbolData[selectedSymbol] || [];
    
    if (prices.length === 0) {
      return (
        <div style={styles.noData}>
          <p>No data available for {selectedSymbol}. Waiting for market data...</p>
        </div>
      );
    }
    
    switch (activeTab) {
      case "overview":
        return (
          <>
            <div style={styles.statsContainer}>
              <div style={styles.statCard}>
                <div style={styles.statLabel}>Current Price</div>
                <div style={styles.statValue}>${formatPrice(stats.current)}</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statLabel}>24h Change</div>
                <div style={{
                  ...styles.statValue, 
                  color: stats.change >= 0 ? "#48bb78" : "#e53e3e"
                }}>
                  {stats.change >= 0 ? "+" : ""}{formatPrice(stats.change)} ({stats.changePercent.toFixed(2)}%)
                </div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statLabel}>24h High</div>
                <div style={styles.statValue}>${formatPrice(stats.high)}</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statLabel}>24h Low</div>
                <div style={styles.statValue}>${formatPrice(stats.low)}</div>
              </div>
            </div>
            
            <div style={styles.chartContainer}>
              <h3>Price Chart</h3>
              <Line
                data={{
                  labels: prices.map((d) => new Date(d.time).toLocaleTimeString()),
                  datasets: [
                    {
                      label: selectedSymbol,
                      data: prices.map((d) => d.price),
                      borderColor: theme === "dark" ? "#63b3ed" : "#4299e1",
                      backgroundColor: theme === "dark" 
                        ? "rgba(99, 179, 237, 0.2)" 
                        : "rgba(66, 153, 225, 0.2)",
                      fill: true,
                      tension: 0.3,
                      pointRadius: 2,
                      borderWidth: 2
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { 
                      display: true,
                      position: 'top' as const,
                      labels: {
                        boxWidth: 20,
                        padding: 10
                      }
                    },
                    tooltip: { enabled: true },
                  },
                  scales: {
                    x: { 
                      display: true, 
                      title: { display: true, text: "Time" },
                      grid: {
                        color: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
                      },
                      ticks: {
                        maxRotation: 0,
                        maxTicksLimit: 8
                      }
                    },
                    y: { 
                      display: true, 
                      title: { display: true, text: "Price (USD)" },
                      grid: {
                        color: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
                      }
                    },
                  },
                }}
              />
            </div>
          </>
        );
      case "cats":
        return (
          <div style={{...styles.twoColumnGrid, gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))"}}>
            <CatTrader width="100%" height="250px" interval={8000} />
            <CatTrader width="100%" height="250px" interval={12000} />
            <CatTrader width="100%" height="250px" interval={10000} />
            <CatTrader width="100%" height="250px" interval={15000} />
          </div>
        );
      case "analysis":
        return (
          <div style={styles.twoColumnGrid}>
            <div style={styles.chartContainer}>
              <h3>Price Distribution</h3>
              <Bar
                data={{
                  labels: ["Lowest", "Median", "Average", "Highest"],
                  datasets: [
                    {
                      label: "Price Distribution",
                      data: [stats.low, stats.median, stats.avg, stats.high],
                      backgroundColor: [
                        theme === "dark" ? "rgba(245, 101, 101, 0.7)" : "rgba(245, 101, 101, 0.5)",
                        theme === "dark" ? "rgba(246, 173, 85, 0.7)" : "rgba(246, 173, 85, 0.5)",
                        theme === "dark" ? "rgba(144, 205, 244, 0.7)" : "rgba(144, 205, 244, 0.5)",
                        theme === "dark" ? "rgba(72, 187, 120, 0.7)" : "rgba(72, 187, 120, 0.5)",
                      ],
                      borderWidth: 1,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  scales: {
                    x: {
                      grid: {
                        color: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
                      }
                    },
                    y: {
                      grid: {
                        color: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
                      },
                      beginAtZero: false
                    },
                  },
                }}
              />
            </div>
            
            <div style={styles.chartContainer}>
              <h3>Trading Volume</h3>
              <Pie
                data={{
                  labels: Object.keys(volumeData).slice(0, 5),
                  datasets: [
                    {
                      data: Object.values(volumeData).slice(0, 5),
                      backgroundColor: [
                        "rgba(66, 153, 225, 0.7)",
                        "rgba(72, 187, 120, 0.7)",
                        "rgba(246, 173, 85, 0.7)",
                        "rgba(237, 100, 166, 0.7)",
                        "rgba(159, 122, 234, 0.7)",
                      ],
                      borderWidth: 1,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                }}
              />
            </div>
            
            <div style={styles.chartContainer}>
              <h3>Key Statistics</h3>
              <div style={styles.statsContainer}>
                <div style={styles.statCard}>
                  <div style={styles.statLabel}>Average Price</div>
                  <div style={styles.statValue}>${formatPrice(stats.avg)}</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statLabel}>Median Price</div>
                  <div style={styles.statValue}>${formatPrice(stats.median)}</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statLabel}>Price Range</div>
                  <div style={styles.statValue}>${formatPrice(stats.high - stats.low)}</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statLabel}>Trade Volume</div>
                  <div style={styles.statValue}>{volumeData[selectedSymbol] || 0}</div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Trading Dashboard</h1>
        <div>
          <label htmlFor="symbol-select">Symbol:</label>
          <select 
            id="symbol-select"
            style={styles.symbolSelect}
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
          >
            {availableSymbols.map(symbol => (
              <option key={symbol} value={symbol}>{symbol}</option>
            ))}
            {availableSymbols.length === 0 && (
              <option value="BINANCE:BTCUSDT">BINANCE:BTCUSDT</option>
            )}
          </select>
        </div>
      </div>
      
      <div style={styles.tabContainer}>
        <div 
          style={{
            ...styles.tab,
            ...(activeTab === "overview" ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </div>
        <div 
          style={{
            ...styles.tab,
            ...(activeTab === "analysis" ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab("analysis")}
        >
          Analysis
        </div>
        <div 
          style={{
            ...styles.tab,
            ...(activeTab === "cats" ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab("cats")}
        >
          Cat Traders
        </div>
      </div>
      
      {renderTabContent()}
    </div>
  );
}
