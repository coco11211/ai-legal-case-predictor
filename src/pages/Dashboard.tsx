import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  CardHeader,
  Button,
  Spinner,
  Text,
} from '@fluentui/react-components';
import {
  DocumentAdd24Regular,
  FolderList24Regular,
  CheckmarkCircle24Regular,
  DismissCircle24Regular,
} from '@fluentui/react-icons';
import { useCaseStore } from '../store/caseStore';
import { CaseStats } from '../types/case';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('24px'),
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    ...shorthands.gap('16px'),
  },
  statCard: {
    ...shorthands.padding('24px'),
    backgroundColor: tokens.colorNeutralBackground1,
  },
  statValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: tokens.colorBrandForeground1,
    marginTop: '8px',
  },
  statLabel: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
  },
  actionsCard: {
    ...shorthands.padding('24px'),
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('12px'),
    marginTop: '16px',
  },
  recentCases: {
    ...shorthands.padding('24px'),
  },
  caseItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shorthands.padding('12px'),
    ...shorthands.borderBottom('1px', 'solid', tokens.colorNeutralStroke1),
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: tokens.colorNeutralBackground2,
    },
  },
  outcomeChip: {
    ...shorthands.padding('4px', '12px'),
    ...shorthands.borderRadius('12px'),
    fontSize: '12px',
    fontWeight: '600',
  },
  success: {
    backgroundColor: tokens.colorPaletteGreenBackground2,
    color: tokens.colorPaletteGreenForeground2,
  },
  error: {
    backgroundColor: tokens.colorPaletteRedBackground2,
    color: tokens.colorPaletteRedForeground2,
  },
  warning: {
    backgroundColor: tokens.colorPaletteYellowBackground2,
    color: tokens.colorPaletteYellowForeground2,
  },
});

export default function Dashboard() {
  const styles = useStyles();
  const navigate = useNavigate();
  const { cases, fetchCases, getStats, isLoading } = useCaseStore();
  const [stats, setStats] = useState<CaseStats | null>(null);

  useEffect(() => {
    fetchCases();
    getStats().then(setStats).catch(console.error);
  }, []);

  const recentCases = cases.slice(0, 5);

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case 'plaintiff_wins':
        return styles.success;
      case 'defendant_wins':
        return styles.error;
      case 'settlement':
        return styles.warning;
      default:
        return styles.warning;
    }
  };

  if (isLoading && !stats) {
    return <Spinner label="Loading dashboard..." />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <CardHeader header={<Text className={styles.statLabel}>Total Cases</Text>} />
          <div className={styles.statValue}>{stats?.totalCases || cases.length}</div>
        </Card>
        <Card className={styles.statCard}>
          <CardHeader header={<Text className={styles.statLabel}>Plaintiff Wins</Text>} />
          <div className={styles.statValue}>{stats?.byOutcome.plaintiff_wins || 0}</div>
        </Card>
        <Card className={styles.statCard}>
          <CardHeader header={<Text className={styles.statLabel}>Defendant Wins</Text>} />
          <div className={styles.statValue}>{stats?.byOutcome.defendant_wins || 0}</div>
        </Card>
        <Card className={styles.statCard}>
          <CardHeader header={<Text className={styles.statLabel}>Settlements</Text>} />
          <div className={styles.statValue}>{stats?.byOutcome.settlement || 0}</div>
        </Card>
      </div>

      <Card className={styles.actionsCard}>
        <CardHeader header={<Text weight="semibold">Quick Actions</Text>} />
        <div className={styles.actions}>
          <Button
            appearance="primary"
            icon={<DocumentAdd24Regular />}
            onClick={() => navigate('/new-case')}
          >
            Create New Case
          </Button>
          <Button
            appearance="outline"
            icon={<FolderList24Regular />}
            onClick={() => navigate('/cases')}
          >
            View All Cases
          </Button>
        </div>
      </Card>

      <Card className={styles.recentCases}>
        <CardHeader header={<Text weight="semibold">Recent Cases</Text>} />
        {recentCases.length === 0 ? (
          <Text>No cases yet. Create your first case to get started!</Text>
        ) : (
          recentCases.map((caseItem) => (
            <div
              key={caseItem.id}
              className={styles.caseItem}
              onClick={() => navigate(`/cases/${caseItem.id}`)}
            >
              <div>
                <Text weight="semibold">{caseItem.caseNumber}</Text>
                <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                  {caseItem.title}
                </Text>
              </div>
              {caseItem.prediction && (
                <span
                  className={`${styles.outcomeChip} ${getOutcomeColor(
                    caseItem.prediction.outcome
                  )}`}
                >
                  {caseItem.prediction.outcome.replace('_', ' ').toUpperCase()}
                </span>
              )}
            </div>
          ))
        )}
      </Card>
    </div>
  );
}
