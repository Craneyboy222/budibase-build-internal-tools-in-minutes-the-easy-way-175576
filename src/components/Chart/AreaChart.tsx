import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import { useTheme } from 'tailwindcss-theming';
import { ChartProps, AreaData } from '../../types';

const AreaChart: React.FC<ChartProps<AreaData>> = ({ data, loading, error }) => {
  const theme = useTheme();

  if (loading) {
    return <div role="status" aria-live="polite">Loading...</div>;
  }

  if (error) {
    return <div role="alert">Error loading chart: {error.message}</div>;
  }

  return (
    <div className="h-full w-full">
      <ResponsiveAreaBump
        data={data}
        margin={{ top: 40, right: 100, bottom: 40, left: 60 }}
        colors={{ scheme: theme.isDark ? 'dark2' : 'nivo' }}
        borderColor={{ from: 'color', modifiers: [['darker', 0.6, 'opacity', 0.5]] }}
        startLabel="id"
        endLabel="id"
        axisTop={null}
        axisRight={null}
        axisBottom={null}
        axisLeft={null}
        ariaLabel="Area chart representation of data"
        role="img"
      />
    </div>
  );
};

export default AreaChart;
