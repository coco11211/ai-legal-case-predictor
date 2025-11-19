import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  Input,
  Button,
  Spinner,
  Text,
  Badge,
} from '@fluentui/react-components';
import { Search24Regular, Add24Regular, Delete24Regular } from '@fluentui/react-icons';
import { useCaseStore } from '../store/caseStore';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('16px'),
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shorthands.gap('16px'),
  },
  searchBox: {
    flex: 1,
    maxWidth: '400px',
  },
  table: {
    width: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.borderRadius('8px'),
    ...shorthands.overflow('hidden'),
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '150px 2fr 1fr 1fr 150px 120px 80px',
    ...shorthands.padding('16px'),
    backgroundColor: tokens.colorNeutralBackground2,
    fontWeight: '600',
    ...shorthands.borderBottom('1px', 'solid', tokens.colorNeutralStroke1),
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '150px 2fr 1fr 1fr 150px 120px 80px',
    ...shorthands.padding('16px'),
    ...shorthands.borderBottom('1px', 'solid', tokens.colorNeutralStroke1),
    cursor: 'pointer',
    alignItems: 'center',
    '&:hover': {
      backgroundColor: tokens.colorNeutralBackground2,
    },
  },
  badge: {
    width: 'fit-content',
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('8px'),
  },
});

export default function CaseList() {
  const styles = useStyles();
  const navigate = useNavigate();
  const { cases, fetchCases, deleteCase, isLoading } = useCaseStore();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCases();
  }, []);

  const filteredCases = cases.filter((caseItem) =>
    caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseItem.caseType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this case?')) {
      await deleteCase(id);
    }
  };

  const getOutcomeAppearance = (outcome: string) => {
    switch (outcome) {
      case 'plaintiff_wins':
        return 'success' as const;
      case 'defendant_wins':
        return 'danger' as const;
      case 'settlement':
        return 'warning' as const;
      default:
        return 'informative' as const;
    }
  };

  if (isLoading && cases.length === 0) {
    return <Spinner label="Loading cases..." />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Input
          className={styles.searchBox}
          placeholder="Search cases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          contentBefore={<Search24Regular />}
        />
        <Button
          appearance="primary"
          icon={<Add24Regular />}
          onClick={() => navigate('/new-case')}
        >
          New Case
        </Button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <div>Case Number</div>
          <div>Title</div>
          <div>Type</div>
          <div>Jurisdiction</div>
          <div>Filing Date</div>
          <div>Prediction</div>
          <div>Actions</div>
        </div>
        {filteredCases.length === 0 ? (
          <div style={{ padding: '32px', textAlign: 'center' }}>
            <Text>No cases found</Text>
          </div>
        ) : (
          filteredCases.map((caseItem) => (
            <div
              key={caseItem.id}
              className={styles.tableRow}
              onClick={() => navigate(`/cases/${caseItem.id}`)}
            >
              <Text weight="semibold">{caseItem.caseNumber}</Text>
              <Text>{caseItem.title}</Text>
              <Text>{caseItem.caseType}</Text>
              <Text>{caseItem.jurisdiction}</Text>
              <Text>{new Date(caseItem.filingDate).toLocaleDateString()}</Text>
              <div>
                {caseItem.prediction && (
                  <Badge
                    appearance="filled"
                    color={getOutcomeAppearance(caseItem.prediction.outcome)}
                    className={styles.badge}
                  >
                    {Math.round(caseItem.prediction.confidence * 100)}%
                  </Badge>
                )}
              </div>
              <div className={styles.actions}>
                <Button
                  appearance="subtle"
                  icon={<Delete24Regular />}
                  onClick={(e) => handleDelete(e, caseItem.id!)}
                  size="small"
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
