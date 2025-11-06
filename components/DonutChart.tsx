import React from 'react';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: ChartData[];
}

const DonutChart: React.FC<DonutChartProps> = ({ data }) => {
  const size = 180;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
                <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="#E5E7EB"
                className="stroke-gray-200 dark:stroke-gray-700 transition-colors duration-300"
                strokeWidth={strokeWidth}
                />
                {data.map((item, index) => {
                    const dashoffset = circumference - (circumference * item.value) / 100;
                    const rotation = (accumulatedPercent / 100) * 360;
                    accumulatedPercent += item.value;
                    return (
                        <circle
                        key={index}
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="transparent"
                        stroke={item.color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference} // Start empty
                        strokeLinecap="round"
                        transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
                        style={{
                          transition: 'stroke-dashoffset 1s ease-out',
                        }}
                        // This is a trick to trigger the animation on render
                        ref={node => {
                            if (node) {
                                setTimeout(() => {
                                    node.style.strokeDashoffset = dashoffset.toString();
                                }, 100);
                            }
                        }}
                        />
                    );
                })}
            </svg>
        </div>
        <div className="flex flex-col gap-2">
            {data.map((item, index) => (
                <div key={index} className="flex items-center text-sm">
                <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
                <span className="font-semibold text-gray-700 dark:text-gray-300 mr-2">{item.label}:</span>
                <span className="text-gray-600 dark:text-gray-400">{item.value.toFixed(1)}%</span>
                </div>
            ))}
        </div>
    </div>
  );
};

export default DonutChart;
