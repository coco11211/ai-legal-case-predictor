import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  CardHeader,
  Button,
  Spinner,
  Text,
  Badge,
  ProgressBar,
} from '@fluentui/react-components';
import {
  ArrowLeft24Regular,
  DocumentPdf24Regular,
  DocumentCsv24Regular,
  Sparkle24Regular,
} from '@fluentui/react-icons';
import { useCaseStore } from '../store/caseStore';
import { PredictionResult } from '../types/case';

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
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('8px'),
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    ...shorthands.gap('16px'),
  },
  card: {
    ...shorthands.padding('24px'),
  },
  section: {
    marginTop: '16px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    ...shorthands.gap('12px'),
    marginTop: '12px',
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('4px'),
  },
  label: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground2,
    fontWeight: '600',
  },
  value: {
    fontSize: '14px',
  },
  predictionCard: {
    ...shorthands.padding('24px'),
    backgroundColor: tokens.colorBrandBackground2,
  },
  outcomeBox: {
    ...shorthands.padding('16px'),
    ...shorthands.borderRadius('8px'),
    backgroundColor: tokens.colorNeutralBackground1,
    marginTop: '16px',
    textAlign: 'center',
  },
  outcomeText: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: tokens.colorBrandForeground1,
  },
  confidenceText: {
    fontSize: '14px',
    color: tokens.colorNeutralForeground2,
    marginTop: '8px',
  },
  factors: {
    marginTop: '16px',
  },
  factor: {
    ...shorthands.padding('12px'),
    ...shorthands.borderRadius('8px'),
    backgroundColor: tokens.colorNeutralBackground1,
    marginTop: '8px',
  },
  recommendations: {
    marginTop: '16px',
  },
  recommendation: {
    ...shorthands.padding('8px', '12px'),
    ...shorthands.borderRadius('4px'),
    backgroundColor: tokens.colorNeutralBackground1,
    marginTop: '8px',
  },
});

export default function CaseDetail() {
  const styles = useStyles();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentCase, getCase, predictCase, isLoading } = useCaseStore();
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  useEffect(() => {
    if (id) {
      getCase(Number(id));
    }
  }, [id]);

  useEffect(() => {
    if (currentCase?.prediction) {
      setPrediction(currentCase.prediction);
    }
  }, [currentCase]);

  const handlePredict = async () => {
    if (!currentCase) return;

    setPredicting(true);
    try {
      const result = await predictCase(currentCase);
      setPrediction(result);
    } catch (error) {
      console.error('Prediction failed:', error);
    } finally {
      setPredicting(false);
    }
  };

  const handleExport = async (format: 'pdf' | 'csv' | 'json') => {
    if (!currentCase) return;

    const data = format === 'json'
      ? JSON.stringify(currentCase, null, 2)
      : `Case Number,${currentCase.caseNumber}\nTitle,${currentCase.title}\nType,${currentCase.caseType}`;

    const fileName = `case-${currentCase.caseNumber}.${format}`;
    const filePath = await window.electron.saveFile(fileName);

    if (filePath) {
      await window.electron.writeFile(filePath, data);
    }
  };

  if (isLoading || !currentCase) {
    return <Spinner label="Loading case details..." />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Button
          appearance="subtle"
          icon={<ArrowLeft24Regular />}
          onClick={() => navigate('/cases')}
        >
          Back to Cases
        </Button>
        <div className={styles.actions}>
          <Button
            appearance="primary"
            icon={<Sparkle24Regular />}
            onClick={handlePredict}
            disabled={predicting}
          >
            {predicting ? 'Predicting...' : 'Run AI Prediction'}
          </Button>
          <Button icon={<DocumentPdf24Regular />} onClick={() => handleExport('pdf')}>
            Export PDF
          </Button>
          <Button icon={<DocumentCsv24Regular />} onClick={() => handleExport('csv')}>
            Export CSV
          </Button>
        </div>
      </div>

      <div className={styles.grid}>
        <div>
          <Card className={styles.card}>
            <CardHeader
              header={<Text size={500} weight="semibold">{currentCase.title}</Text>}
              description={<Text size={300}>Case #{currentCase.caseNumber}</Text>}
            />

            <div className={styles.section}>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Case Type</div>
                  <div className={styles.value}>{currentCase.caseType}</div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Jurisdiction</div>
                  <div className={styles.value}>{currentCase.jurisdiction}</div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Court</div>
                  <div className={styles.value}>{currentCase.court}</div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Filing Date</div>
                  <div className={styles.value}>
                    {new Date(currentCase.filingDate).toLocaleDateString()}
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Plaintiff</div>
                  <div className={styles.value}>{currentCase.plaintiff}</div>
                </div>
                <div className={styles.infoItem}>
                  <div className={styles.label}>Defendant</div>
                  <div className={styles.value}>{currentCase.defendant}</div>
                </div>
                {currentCase.judge && (
                  <div className={styles.infoItem}>
                    <div className={styles.label}>Judge</div>
                    <div className={styles.value}>{currentCase.judge}</div>
                  </div>
                )}
                {currentCase.lawyer && (
                  <div className={styles.infoItem}>
                    <div className={styles.label}>Lawyer</div>
                    <div className={styles.value}>{currentCase.lawyer}</div>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.section}>
              <div className={styles.label}>Description</div>
              <Text className={styles.value}>{currentCase.description}</Text>
            </div>

            <div className={styles.section}>
              <div className={styles.label}>Facts</div>
              <Text className={styles.value}>{currentCase.facts}</Text>
            </div>

            <div className={styles.section}>
              <div className={styles.label}>Legal Issues</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                {currentCase.legalIssues.map((issue, index) => (
                  <Badge key={index} appearance="outline">
                    {issue}
                  </Badge>
                ))}
              </div>
            </div>

            {currentCase.precedents.length > 0 && (
              <div className={styles.section}>
                <div className={styles.label}>Precedents</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                  {currentCase.precedents.map((precedent, index) => (
                    <Badge key={index} appearance="outline" color="informative">
                      {precedent}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        <div>
          {prediction ? (
            <>
              <Card className={styles.predictionCard}>
                <CardHeader header={<Text weight="semibold">AI Prediction</Text>} />
                <div className={styles.outcomeBox}>
                  <div className={styles.outcomeText}>
                    {prediction.outcome.replace('_', ' ').toUpperCase()}
                  </div>
                  <div className={styles.confidenceText}>
                    Confidence: {Math.round(prediction.confidence * 100)}%
                  </div>
                  <Badge
                    appearance="filled"
                    color={
                      prediction.riskLevel === 'low'
                        ? 'success'
                        : prediction.riskLevel === 'medium'
                        ? 'warning'
                        : 'danger'
                    }
                    style={{ marginTop: '12px' }}
                  >
                    {prediction.riskLevel.toUpperCase()} RISK
                  </Badge>
                </div>

                <div className={styles.factors}>
                  <Text weight="semibold" size={300}>
                    Key Factors
                  </Text>
                  {prediction.factors.slice(0, 3).map((factor, index) => (
                    <div key={index} className={styles.factor}>
                      <Text weight="semibold" size={200}>
                        {factor.name}
                      </Text>
                      <ProgressBar
                        value={Math.abs(factor.impact)}
                        max={1}
                        style={{ marginTop: '8px' }}
                      />
                      <Text size={100} style={{ marginTop: '4px' }}>
                        {factor.description}
                      </Text>
                    </div>
                  ))}
                </div>

                <div className={styles.recommendations}>
                  <Text weight="semibold" size={300}>
                    Recommendations
                  </Text>
                  {prediction.recommendations.map((rec, index) => (
                    <div key={index} className={styles.recommendation}>
                      <Text size={200}>{rec}</Text>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          ) : (
            <Card className={styles.card}>
              <CardHeader header={<Text weight="semibold">AI Prediction</Text>} />
              <Text>Click "Run AI Prediction" to analyze this case</Text>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
