import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  CardHeader,
  Text,
  Switch,
  Button,
} from '@fluentui/react-components';

const useStyles = makeStyles({
  container: {
    maxWidth: '800px',
  },
  card: {
    ...shorthands.padding('24px'),
    marginBottom: '16px',
  },
  section: {
    ...shorthands.padding('16px', '0'),
    ...shorthands.borderBottom('1px', 'solid', tokens.colorNeutralStroke1),
    '&:last-child': {
      ...shorthands.borderBottom('none'),
    },
  },
  setting: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '12px',
  },
  settingInfo: {
    flex: 1,
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('12px'),
    marginTop: '16px',
  },
});

export default function Settings() {
  const styles = useStyles();

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <CardHeader header={<Text size={500} weight="semibold">Application Settings</Text>} />

        <div className={styles.section}>
          <Text weight="semibold">Prediction Settings</Text>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <Text>Auto-predict on case creation</Text>
              <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                Automatically run AI prediction when creating a new case
              </Text>
            </div>
            <Switch />
          </div>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <Text>Show confidence intervals</Text>
              <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                Display confidence intervals in prediction results
              </Text>
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        <div className={styles.section}>
          <Text weight="semibold">Data Management</Text>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <Text>Auto-save drafts</Text>
              <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                Automatically save case drafts while editing
              </Text>
            </div>
            <Switch defaultChecked />
          </div>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <Text>Enable case history</Text>
              <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                Track changes and maintain version history
              </Text>
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        <div className={styles.section}>
          <Text weight="semibold">Notifications</Text>
          <div className={styles.setting}>
            <div className={styles.settingInfo}>
              <Text>Prediction complete notifications</Text>
              <Text size={200} style={{ display: 'block', marginTop: '4px' }}>
                Show notification when prediction analysis is complete
              </Text>
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        <div className={styles.actions}>
          <Button appearance="primary">Save Settings</Button>
          <Button appearance="secondary">Reset to Defaults</Button>
        </div>
      </Card>

      <Card className={styles.card}>
        <CardHeader header={<Text size={500} weight="semibold">About</Text>} />
        <div className={styles.section}>
          <Text>AI Legal Case Predictor</Text>
          <Text size={200} style={{ display: 'block', marginTop: '8px' }}>
            Version 1.0.0
          </Text>
          <Text size={200} style={{ display: 'block', marginTop: '8px' }}>
            Advanced AI-powered legal case outcome prediction system for legal professionals.
          </Text>
        </div>
      </Card>
    </div>
  );
}
