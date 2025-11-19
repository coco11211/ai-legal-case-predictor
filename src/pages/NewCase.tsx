import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  makeStyles,
  shorthands,
  tokens,
  Card,
  Input,
  Textarea,
  Button,
  Field,
  Dropdown,
  Option,
  Spinner,
} from '@fluentui/react-components';
import { useCaseStore } from '../store/caseStore';
import { LegalCase } from '../types/case';

const useStyles = makeStyles({
  container: {
    maxWidth: '900px',
    ...shorthands.margin('0', 'auto'),
  },
  card: {
    ...shorthands.padding('32px'),
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('20px'),
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    ...shorthands.gap('16px'),
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('12px'),
    justifyContent: 'flex-end',
    marginTop: '24px',
  },
});

const CASE_TYPES = [
  'Civil',
  'Criminal',
  'Corporate',
  'Family',
  'Immigration',
  'Intellectual Property',
  'Labor',
  'Tax',
  'Constitutional',
  'Contract',
];

const JURISDICTIONS = [
  'Federal',
  'State',
  'District',
  'Appellate',
  'Supreme Court',
];

export default function NewCase() {
  const styles = useStyles();
  const navigate = useNavigate();
  const { createCase, isLoading } = useCaseStore();

  const [formData, setFormData] = useState({
    caseNumber: '',
    title: '',
    caseType: '',
    jurisdiction: '',
    court: '',
    filingDate: new Date().toISOString().split('T')[0],
    description: '',
    plaintiff: '',
    defendant: '',
    judge: '',
    lawyer: '',
    facts: '',
    legalIssues: '',
    precedents: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const caseData: Omit<LegalCase, 'id'> = {
      ...formData,
      legalIssues: formData.legalIssues.split(',').map((s) => s.trim()).filter(Boolean),
      precedents: formData.precedents.split(',').map((s) => s.trim()).filter(Boolean),
    };

    try {
      await createCase(caseData);
      navigate('/cases');
    } catch (error) {
      console.error('Failed to create case:', error);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <Field label="Case Number" required>
              <Input
                value={formData.caseNumber}
                onChange={(e) => handleChange('caseNumber', e.target.value)}
                placeholder="e.g., 2024-CV-001"
                required
              />
            </Field>
            <Field label="Filing Date" required>
              <Input
                type="date"
                value={formData.filingDate}
                onChange={(e) => handleChange('filingDate', e.target.value)}
                required
              />
            </Field>
          </div>

          <Field label="Case Title" required>
            <Input
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Smith vs. Johnson"
              required
            />
          </Field>

          <div className={styles.row}>
            <Field label="Case Type" required>
              <Dropdown
                placeholder="Select case type"
                value={formData.caseType}
                onOptionSelect={(_, data) => handleChange('caseType', data.optionValue || '')}
                required
              >
                {CASE_TYPES.map((type) => (
                  <Option key={type} value={type}>
                    {type}
                  </Option>
                ))}
              </Dropdown>
            </Field>
            <Field label="Jurisdiction" required>
              <Dropdown
                placeholder="Select jurisdiction"
                value={formData.jurisdiction}
                onOptionSelect={(_, data) => handleChange('jurisdiction', data.optionValue || '')}
                required
              >
                {JURISDICTIONS.map((jurisdiction) => (
                  <Option key={jurisdiction} value={jurisdiction}>
                    {jurisdiction}
                  </Option>
                ))}
              </Dropdown>
            </Field>
          </div>

          <Field label="Court" required>
            <Input
              value={formData.court}
              onChange={(e) => handleChange('court', e.target.value)}
              placeholder="e.g., District Court of New York"
              required
            />
          </Field>

          <div className={styles.row}>
            <Field label="Plaintiff" required>
              <Input
                value={formData.plaintiff}
                onChange={(e) => handleChange('plaintiff', e.target.value)}
                required
              />
            </Field>
            <Field label="Defendant" required>
              <Input
                value={formData.defendant}
                onChange={(e) => handleChange('defendant', e.target.value)}
                required
              />
            </Field>
          </div>

          <div className={styles.row}>
            <Field label="Judge">
              <Input
                value={formData.judge}
                onChange={(e) => handleChange('judge', e.target.value)}
              />
            </Field>
            <Field label="Lawyer">
              <Input
                value={formData.lawyer}
                onChange={(e) => handleChange('lawyer', e.target.value)}
              />
            </Field>
          </div>

          <Field label="Case Description" required>
            <Textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Brief description of the case"
              rows={3}
              required
            />
          </Field>

          <Field label="Facts" required>
            <Textarea
              value={formData.facts}
              onChange={(e) => handleChange('facts', e.target.value)}
              placeholder="Key facts of the case"
              rows={4}
              required
            />
          </Field>

          <Field label="Legal Issues (comma-separated)" required>
            <Textarea
              value={formData.legalIssues}
              onChange={(e) => handleChange('legalIssues', e.target.value)}
              placeholder="e.g., Breach of contract, Negligence"
              rows={2}
              required
            />
          </Field>

          <Field label="Precedents (comma-separated)">
            <Textarea
              value={formData.precedents}
              onChange={(e) => handleChange('precedents', e.target.value)}
              placeholder="e.g., Brown v. Board of Education, Roe v. Wade"
              rows={2}
            />
          </Field>

          <div className={styles.actions}>
            <Button appearance="secondary" onClick={() => navigate('/cases')}>
              Cancel
            </Button>
            <Button appearance="primary" type="submit" disabled={isLoading}>
              {isLoading ? <Spinner size="tiny" /> : 'Create Case'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
