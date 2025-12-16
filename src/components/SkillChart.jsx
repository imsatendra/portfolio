import React from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const data = {
    labels: ['React.js', 'Redux Toolkit', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST APIs', 'TypeScript'],
    datasets: [
        {
            label: 'Skill Level',
            data: [9.5, 9, 9, 8.5, 9, 7.5],
            backgroundColor: 'rgba(56, 189, 248, 0.2)', // Accent color low opacity
            borderColor: '#38bdf8', // Accent color
            borderWidth: 2,
            pointBackgroundColor: '#fff',
            pointBorderColor: '#38bdf8',
        },
    ],
};

const options = {
    scales: {
        r: {
            angleLines: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
            grid: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
            pointLabels: {
                color: '#94a3b8', // dark-muted
                font: {
                    size: 11
                }
            },
            ticks: {
                backdropColor: 'transparent',
                color: 'transparent' // Hide numbers for cleaner look
            },
            suggestedMin: 0,
            suggestedMax: 10,
        },
    },
    plugins: {
        legend: {
            display: false,
        }
    }
};

const SkillChart = () => {
    return (
        <div className="bg-secondary/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 shadow-lg w-full max-w-md mx-auto">
            <h3 className="text-xl font-bold text-center mb-6 text-dark-text tracking-wide">Technical Skills</h3>
            <Radar data={data} options={options} />
        </div>
    );
};

export default SkillChart;
