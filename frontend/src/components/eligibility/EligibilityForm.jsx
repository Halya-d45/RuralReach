import { useState } from 'react';
import { CheckSquare, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { INDIAN_STATES } from '../../data/mockData';

const OCCUPATIONS = [
  'Student',
  'Farmer',
  'Self-Employed',
  'Daily Wage Worker',
  'Private Employee',
  'Homemaker',
  'Unemployed',
];

const EDUCATION_LEVELS = [
  'Primary',
  'Secondary',
  'Higher Secondary',
  'Undergraduate',
  'Postgraduate',
  'Other',
];

const SOCIAL_CATEGORIES = ['General', 'SC', 'ST', 'OBC', 'Minority', 'EWS'];
const GENDERS = ['Any', 'Female', 'Male', 'Other'];

const INITIAL_VALUES = {
  age: '',
  state: 'Andhra Pradesh',
  district: '',
  occupation: '',
  annualIncome: '',
  educationLevel: '',
  socialCategory: 'General',
  gender: 'Any',
};

export default function EligibilityForm({ initialValues, onSubmit, isSubmitting = false }) {
  const { t } = useLanguage();
  const [values, setValues] = useState(initialValues || INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    const ageNum = Number(values.age);
    if (!values.age || Number.isNaN(ageNum) || ageNum < 5 || ageNum > 100) {
      next.age = t('eligibility.validation.age');
    }
    if (!values.state) {
      next.state = t('eligibility.validation.state');
    }
    if (!values.district.trim()) {
      next.district = t('eligibility.validation.district');
    }
    if (!values.occupation) {
      next.occupation = t('eligibility.validation.occupation');
    }
    const incomeNum = Number(values.annualIncome);
    if (values.annualIncome === '' || Number.isNaN(incomeNum) || incomeNum < 0) {
      next.annualIncome = t('eligibility.validation.income');
    }
    if (!values.educationLevel) {
      next.educationLevel = t('eligibility.validation.education');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...values,
      age: Number(values.age),
      annualIncome: Number(values.annualIncome),
      district: values.district.trim(),
    });
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <form className="card stack" onSubmit={handleSubmit} noValidate>
      <h2 style={{ marginBottom: '0.25rem' }}>{t('eligibility.formTitle')}</h2>

      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="elig-age" className="form-label">
            {t('eligibility.age')}
            <span className="form-required">*</span>
          </label>
          <input
            id="elig-age"
            type="number"
            min="5"
            max="100"
            className={`form-input${errors.age ? ' has-error' : ''}`}
            value={values.age}
            onChange={(e) => handleChange('age', e.target.value)}
            placeholder={t('eligibility.agePlaceholder')}
          />
          {errors.age ? <span className="form-error">{errors.age}</span> : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-income" className="form-label">
            {t('eligibility.annualIncome')}
            <span className="form-required">*</span>
          </label>
          <input
            id="elig-income"
            type="number"
            min="0"
            step="1000"
            className={`form-input${errors.annualIncome ? ' has-error' : ''}`}
            value={values.annualIncome}
            onChange={(e) => handleChange('annualIncome', e.target.value)}
            placeholder={t('eligibility.annualIncomePlaceholder')}
          />
          {errors.annualIncome ? <span className="form-error">{errors.annualIncome}</span> : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-state" className="form-label">
            {t('eligibility.state')}
            <span className="form-required">*</span>
          </label>
          <select
            id="elig-state"
            className={`form-select${errors.state ? ' has-error' : ''}`}
            value={values.state}
            onChange={(e) => handleChange('state', e.target.value)}
          >
            <option value="">{t('eligibility.statePlaceholder')}</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {errors.state ? <span className="form-error">{errors.state}</span> : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-district" className="form-label">
            {t('eligibility.district')}
            <span className="form-required">*</span>
          </label>
          <input
            id="elig-district"
            type="text"
            className={`form-input${errors.district ? ' has-error' : ''}`}
            value={values.district}
            onChange={(e) => handleChange('district', e.target.value)}
            placeholder={t('eligibility.districtPlaceholder')}
          />
          {errors.district ? <span className="form-error">{errors.district}</span> : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-occupation" className="form-label">
            {t('eligibility.occupation')}
            <span className="form-required">*</span>
          </label>
          <select
            id="elig-occupation"
            className={`form-select${errors.occupation ? ' has-error' : ''}`}
            value={values.occupation}
            onChange={(e) => handleChange('occupation', e.target.value)}
          >
            <option value="">{t('eligibility.occupationPlaceholder')}</option>
            {OCCUPATIONS.map((occ) => (
              <option key={occ} value={occ}>
                {t(`eligibility.occupations.${occ}`)}
              </option>
            ))}
          </select>
          {errors.occupation ? <span className="form-error">{errors.occupation}</span> : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-education" className="form-label">
            {t('eligibility.educationLevel')}
            <span className="form-required">*</span>
          </label>
          <select
            id="elig-education"
            className={`form-select${errors.educationLevel ? ' has-error' : ''}`}
            value={values.educationLevel}
            onChange={(e) => handleChange('educationLevel', e.target.value)}
          >
            <option value="">{t('eligibility.educationLevelPlaceholder')}</option>
            {EDUCATION_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {t(`eligibility.educationLevels.${lvl}`)}
              </option>
            ))}
          </select>
          {errors.educationLevel ? (
            <span className="form-error">{errors.educationLevel}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="elig-category" className="form-label">
            {t('eligibility.socialCategory')}
          </label>
          <select
            id="elig-category"
            className="form-select"
            value={values.socialCategory}
            onChange={(e) => handleChange('socialCategory', e.target.value)}
          >
            {SOCIAL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`eligibility.categories.${cat}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="elig-gender" className="form-label">
            {t('eligibility.gender')}
          </label>
          <select
            id="elig-gender"
            className="form-select"
            value={values.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
          >
            {GENDERS.map((g) => (
              <option key={g} value={g}>
                {t(`eligibility.genders.${g}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row-wrap" style={{ marginTop: '0.5rem' }}>
        <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
          <CheckSquare size={18} aria-hidden="true" />
          {isSubmitting ? t('common.loading') : t('eligibility.submitBtn')}
        </button>
        <button type="button" className="btn btn-outline btn-lg" onClick={handleReset}>
          <RotateCcw size={17} aria-hidden="true" />
          {t('common.reset')}
        </button>
      </div>
    </form>
  );
}

