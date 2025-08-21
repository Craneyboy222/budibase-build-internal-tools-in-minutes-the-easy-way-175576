import React from 'react';
import { ResponsivePie } from '@nivo/pie';
import { useTheme } from 'tailwindcss-theming';
import { ChartProps, PieData } from '../../types';

const PieChart: React.FC<ChartProps<PieData>> = ({ data, loading, error }) => {
  const theme = useTheme();

  if (loading) {
    return <div role="status" aria-live="polite">Loading...</div>;
  }

  if (error) {
    return <div role="alert">Error loading chart: {error.message}</div>;
  }

  return (
    <div className="h-full w-full">
      <ResponsivePie
        data={data}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        colors={{ scheme: theme.isDark ? 'dark2' : 'nivo' }}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        radialLabelsSkipAngle={10}
        radialLabelsTextColor="#333333"
        radialLabelsLinkColor={{ from: 'color' }}
        sliceLabelsSkipAngle={10}
        sliceLabelsTextColor="#333333"
        ariaLabel="Pie chart representation of data"
        role="img"
      />
    </div>
  );
};

export default PieChart;
