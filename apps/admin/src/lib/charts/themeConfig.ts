/**
 * Chart Theme Configuration
 * Provides theme-aware color palettes for ApexCharts and other chart libraries
 */

export type ThemeMode = 'light' | 'dark';

/**
 * Get CSS variable value from the document
 */
function getCSSVariable(variable: string): string {
  if (typeof window === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

/**
 * Convert RGB string to hex color
 */
function rgbToHex(rgb: string): string {
  const values = rgb.split(' ').map(v => parseInt(v, 10));
  if (values.length !== 3) return '#000000';
  return '#' + values.map(v => v.toString(16).padStart(2, '0')).join('');
}

/**
 * Get semantic color from CSS variable
 */
export function getSemanticColor(colorVar: string): string {
  const rgb = getCSSVariable(colorVar);
  return rgbToHex(rgb);
}

/**
 * Chart color palette based on theme
 */
export const chartColors = {
  light: {
    // Primary colors
    brand: '#7414FF',
    brandLight: '#C91FB5',
    
    // Semantic colors
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    // Neutral colors
    text: '#111827',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    
    // Surface colors
    surface: '#FFFFFF',
    surfaceAlt: '#F9FAFB',
    border: '#E5E7EB',
    
    // Chart-specific
    grid: '#F3F4F6',
    tooltip: '#1F2937',
  },
  dark: {
    // Primary colors
    brand: '#7414FF',
    brandLight: '#C91FB5',
    
    // Semantic colors
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    // Neutral colors
    text: '#FFFFFF',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',
    
    // Surface colors
    surface: '#0D1117',
    surfaceAlt: '#161B22',
    border: '#374151',
    
    // Chart-specific
    grid: '#1F2937',
    tooltip: '#374151',
  },
};

/**
 * Get chart colors for current theme
 */
export function getChartColors(theme: ThemeMode) {
  return chartColors[theme];
}

/**
 * ApexCharts theme configuration
 */
export function getApexChartsTheme(theme: ThemeMode) {
  const colors = getChartColors(theme);
  
  return {
    theme: {
      mode: theme,
      palette: 'palette1',
    },
    chart: {
      background: colors.surface,
      foreColor: colors.textSecondary,
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
    },
    colors: [
      colors.brand,
      colors.brandLight,
      colors.success,
      colors.info,
      colors.warning,
      colors.error,
    ],
    grid: {
      borderColor: colors.grid,
      strokeDashArray: 4,
    },
    xaxis: {
      labels: {
        style: {
          colors: colors.textSecondary,
        },
      },
      axisBorder: {
        color: colors.border,
      },
      axisTicks: {
        color: colors.border,
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: colors.textSecondary,
        },
      },
    },
    tooltip: {
      theme: theme,
      style: {
        fontSize: '12px',
      },
      x: {
        show: true,
      },
    },
    legend: {
      labels: {
        colors: colors.text,
      },
    },
    dataLabels: {
      style: {
        colors: [colors.text],
      },
    },
  };
}

/**
 * FullCalendar theme configuration
 */
export function getFullCalendarTheme(theme: ThemeMode) {
  const colors = getChartColors(theme);
  
  return {
    // Custom CSS variables for FullCalendar
    '--fc-border-color': colors.border,
    '--fc-button-bg-color': colors.brand,
    '--fc-button-border-color': colors.brand,
    '--fc-button-hover-bg-color': colors.brandLight,
    '--fc-button-hover-border-color': colors.brandLight,
    '--fc-button-active-bg-color': colors.brandLight,
    '--fc-button-active-border-color': colors.brandLight,
    '--fc-event-bg-color': colors.brand,
    '--fc-event-border-color': colors.brand,
    '--fc-today-bg-color': theme === 'light' ? '#F3F4F6' : '#1F2937',
    '--fc-neutral-bg-color': colors.surface,
    '--fc-page-bg-color': colors.surface,
    '--fc-list-event-hover-bg-color': colors.surfaceAlt,
  };
}

/**
 * Chart.js theme configuration
 */
export function getChartJsTheme(theme: ThemeMode) {
  const colors = getChartColors(theme);
  
  return {
    plugins: {
      legend: {
        labels: {
          color: colors.text,
        },
      },
      tooltip: {
        backgroundColor: colors.tooltip,
        titleColor: colors.text,
        bodyColor: colors.textSecondary,
        borderColor: colors.border,
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.textSecondary,
        },
      },
      y: {
        grid: {
          color: colors.grid,
        },
        ticks: {
          color: colors.textSecondary,
        },
      },
    },
  };
}

/**
 * Get series colors for multi-series charts
 */
export function getSeriesColors(theme: ThemeMode, count: number = 6): string[] {
  const colors = getChartColors(theme);
  const baseColors = [
    colors.brand,
    colors.brandLight,
    colors.success,
    colors.info,
    colors.warning,
    colors.error,
  ];
  
  // Repeat colors if more series than available colors
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(baseColors[i % baseColors.length]);
  }
  
  return result;
}