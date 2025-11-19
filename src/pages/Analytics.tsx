import { useEffect, useState } from 'react';
import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  CardHeader,
  Spinner,
  Text,
} from '@fluentui/react-components';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { useCaseStore } from '../store/caseStore';
import { CaseStats } from '../types/case';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('24px'),
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    ...shorthands.gap('24px'),
  },
  card: {
    ...shorthands.padding('24px'),
  },
  chartContainer: {
    marginTop: '16px',
    height: '300px',
    position: 'relative',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    ...shorthands.gap('16px'),
    marginTop: '16px',
  },
  statItem: {
    ...shorthands.padding('16px'),
    ...shorthands.borderRadius('8px'),
    backgroundColor: tokens.colorNeutralBackground2,
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: tokens.colorBrandForeground1,
  },
  statLabel: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground2,
    marginTop: '4px',
  },
});

export default function Analytics() {
  const styles = useStyles();
  const { getStats } = useCaseStore();
  const [stats, setStats] = useState<CaseStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Spinner label="Loading analytics..." />;
  }

  if (!stats) {
    return <Text>No data available</Text>;
  }

  const outcomeData = {
    labels: ['Plaintiff Wins', 'Defendant Wins', 'Settlement', 'Dismissed'],
    datasets: [
      {
        label: 'Case Outcomes',
        data: [
          stats.byOutcome.plaintiff_wins,
          stats.byOutcome.defendant_wins,
          stats.byOutcome.settlement,
          stats.byOutcome.dismissed,
        ],
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const caseTypeData = {
    labels: Object.keys(stats.byType),
    datasets: [
      {
        label: 'Cases by Type',
        data: Object.values(stats.byType),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
      },
    ],
  };

  const jurisdictionData = {
    labels: Object.keys(stats.byJurisdiction),
    datasets: [
      {
        label: 'Cases by Jurisdiction',
        data: Object.values(stats.byJurisdiction),
        backgroundColor: 'rgba(255, 159, 64, 0.6)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <CardHeader header={<Text size={500} weight="semibold">Overview Statistics</Text>} />
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{stats.totalCases}</div>
            <div className={styles.statLabel}>Total Cases</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>
              {Math.round(stats.averageConfidence * 100)}%
            </div>
            <div className={styles.statLabel}>Average Confidence</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>
              {Math.round(stats.accuracyRate * 100)}%
            </div>
            <div className={styles.statLabel}>Prediction Accuracy</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>
              {Math.round(
                (stats.byOutcome.plaintiff_wins / stats.totalCases) * 100
              )}%
            </div>
            <div className={styles.statLabel}>Plaintiff Win Rate</div>
          </div>
        </div>
      </Card>

      <div className={styles.grid}>
        <Card className={styles.card}>
          <CardHeader header={<Text weight="semibold">Case Outcomes Distribution</Text>} />
          <div className={styles.chartContainer}>
            <Pie data={outcomeData} options={{ maintainAspectRatio: false }} />
          </div>
        </Card>

        <Card className={styles.card}>
          <CardHeader header={<Text weight="semibold">Cases by Type</Text>} />
          <div className={styles.chartContainer}>
            <Bar data={caseTypeData} options={{ maintainAspectRatio: false }} />
          </div>
        </Card>

        <Card className={styles.card}>
          <CardHeader header={<Text weight="semibold">Cases by Jurisdiction</Text>} />
          <div className={styles.chartContainer}>
            <Bar data={jurisdictionData} options={{ maintainAspectRatio: false }} />
          </div>
        </Card>
      </div>
    </div>
  );
}
